"""Validate fielded, quality-reviewed human survey records and report actual bases.

This script does not authenticate humanity; the fieldwork team must verify the
record_origin and quality_status fields. It does not generate respondent data.
"""
from pathlib import Path
from collections import defaultdict, Counter
import argparse,csv,json

BASE=Path(__file__).resolve().parent
FIELDS=['response_id','slot_id','item_id','displayed_position','heard_before','belief','interest','priority_selected','surprise_selected','complete','quality_status','record_origin','consent','age_band','language','recruitment_source','started_at','completed_at']
HEARD={'yes','no','not_sure','prefer_not'}
BELIEF={'definitely_true','probably_true','not_sure','probably_false','definitely_false','prefer_not'}
INTEREST={'very','somewhat','not_very','not_at_all','prefer_not'}

def analyze(response_path,assignment_path,candidate_path):
    with assignment_path.open(newline='',encoding='utf-8-sig') as f:assignments={r['slot_id']:r for r in csv.DictReader(f)}
    candidate_payload=json.loads(candidate_path.read_text())
    candidates=candidate_payload if isinstance(candidate_payload,list) else candidate_payload['survey_candidates']
    included_items={r[f'item_{i}'] for r in assignments.values() for i in range(1,7)}
    candidates=[c for c in candidates if c['id'] in included_items]
    with response_path.open(newline='',encoding='utf-8-sig') as f:
        reader=csv.DictReader(f)
        missing=set(FIELDS)-set(reader.fieldnames or [])
        if missing:raise ValueError('Missing columns: '+', '.join(sorted(missing)))
        records=list(reader)
    groups=defaultdict(list)
    excluded=Counter()
    for r in records:
        if not r['response_id']:raise ValueError('Every record needs a response_id')
        groups[r['response_id']].append(r)
    accepted=[]
    used_slots=set()
    for rid,rows in groups.items():
        origins={r['record_origin'] for r in rows}
        statuses={r['quality_status'] for r in rows}
        if origins!={'human'}:excluded['nonhuman_or_unverified_origin']+=1;continue
        if statuses!={'accepted'}:excluded['not_quality_accepted']+=1;continue
        if any(r['complete']!='1' or r['consent']!='yes' for r in rows):excluded['incomplete_or_no_consent']+=1;continue
        if len(rows)!=6:raise ValueError(f'{rid}: an accepted completion needs exactly six candidate rows')
        slots={r['slot_id'] for r in rows}
        if len(slots)!=1:raise ValueError(f'{rid}: conflicting slot IDs')
        slot_id=next(iter(slots))
        if slot_id not in assignments:raise ValueError(f'{rid}: unknown allocation slot')
        if slot_id in used_slots:raise ValueError(f'{rid}: accepted slot was reused')
        slot=assignments[slot_id]
        expected={slot[f'item_{i}'] for i in range(1,7)}
        if len({r['item_id'] for r in rows})!=6 or {r['item_id'] for r in rows}!=expected:raise ValueError(f'{rid}: candidate set does not match allocated slot')
        if len({r['displayed_position'] for r in rows})!=6:raise ValueError(f'{rid}: duplicated displayed position')
        if len({r['recruitment_source'] for r in rows})!=1 or not rows[0]['recruitment_source']:raise ValueError(f'{rid}: recruitment source missing or inconsistent')
        for r in rows:
            if r['age_band']!=slot['age_band'] or r['language']!=slot['language']:raise ValueError(f'{rid}: allocation quota mismatch')
            if r['heard_before'] not in HEARD or r['belief'] not in BELIEF or r['interest'] not in INTEREST:raise ValueError(f'{rid}: unrecognized answer code')
            if r['priority_selected'] not in {'0','1'} or r['surprise_selected'] not in {'0','1'}:raise ValueError(f'{rid}: selection must be 0 or 1')
            try:pos=int(r['displayed_position'])
            except ValueError:raise ValueError(f'{rid}: invalid position')
            if pos not in range(1,7) or slot[f'item_{pos}']!=r['item_id']:raise ValueError(f'{rid}: actual order differs from allocation; document a revised assignment file')
        if sum(int(r['priority_selected']) for r in rows)>2:raise ValueError(f'{rid}: more than two priority choices')
        if sum(int(r['surprise_selected']) for r in rows)>1:raise ValueError(f'{rid}: more than one most-surprising choice')
        used_slots.add(slot_id);accepted.append(rows)
    by_item=defaultdict(list)
    for rows in accepted:
        for r in rows:by_item[r['item_id']].append(r)
    summaries=[]
    pct=lambda numerator,denominator:None if not denominator else round(100*numerator/denominator,2)
    for c in sorted(candidates,key=lambda c:c['id']):
        rows=by_item[c['id']];n=len(rows)
        vi=[r for r in rows if r['interest']!='prefer_not']
        vb=[r for r in rows if r['belief']!='prefer_not']
        interested=sum(r['interest'] in {'very','somewhat'} for r in vi)
        demand=sum(int(r['priority_selected']) for r in rows)
        surprise=sum(int(r['surprise_selected']) for r in rows)
        interest_pct=pct(interested,len(vi));demand_pct=pct(demand,n);surprise_pct=pct(surprise,n)
        score=None if not vi or not n else round(.5*interest_pct+.3*demand_pct+.2*surprise_pct,2)
        summaries.append({'id':c['id'],'statement':c['statement'],'n_shown':n,'n_valid_interest':len(vi),'n_valid_belief':len(vb),'n_interested':interested,'interest_pct':interest_pct,'n_requested_explanation':demand,'requested_explanation_pct':demand_pct,'n_surprised':surprise,'surprise_pct':surprise_pct,'belief_counts':dict(Counter(r['belief'] for r in rows)),'heard_counts':dict(Counter(r['heard_before'] for r in rows)),'selection_score':score})
    ranked=sorted((s for s in summaries if s['selection_score'] is not None),key=lambda s:(-s['selection_score'],s['id']))
    n=len(accepted)
    return {'status':'NO_DATA' if n==0 else 'INCOMPLETE' if n<1000 else 'TARGET_REACHED','actual_accepted_human_completions':n,'target':1000,'actual_candidate_evaluations':sum(len(r) for r in accepted),'excluded_response_groups':dict(excluded),'all_submitted_response_groups':len(groups),'quota_counts':dict(Counter(rows[0]['language']+'|'+rows[0]['age_band'] for rows in accepted)),'recruitment_source_counts':dict(Counter(rows[0]['recruitment_source'] for rows in accepted)),'ranking_label':'No survey ranking available' if not ranked else 'Interim descriptive ranking of this recruited sample' if n<1000 else 'Descriptive survey ranking; subject to evidence and editorial review','ranking':[r['id'] for r in ranked],'candidate_summaries':summaries,'sampling_note':'Nonprobability product-research sample. No conventional margin of sampling error is claimed. Per-item bases differ from the full study base.','public_upvotes_seeded':False,'human_verification_note':'Origin/quality labels must be established by real fieldwork checks; this script cannot authenticate humanity.'}

if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('responses',type=Path)
    parser.add_argument('--assignments',type=Path,default=BASE/'assignments-18.csv')
    parser.add_argument('--candidates',type=Path,default=BASE/'candidates-18.json')
    parser.add_argument('--output',type=Path,default=BASE/'survey-analysis.json')
    args=parser.parse_args()
    report=analyze(args.responses,args.assignments,args.candidates)
    args.output.write_text(json.dumps(report,indent=2,ensure_ascii=False)+'\n')
    print(json.dumps({k:report[k] for k in ['status','actual_accepted_human_completions','actual_candidate_evaluations','ranking_label']}))
