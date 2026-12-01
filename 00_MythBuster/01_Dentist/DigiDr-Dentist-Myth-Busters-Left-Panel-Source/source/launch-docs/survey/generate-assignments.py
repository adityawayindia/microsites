"""Create planned survey slots, never fabricated respondents or responses."""
from pathlib import Path
from collections import Counter
from itertools import combinations, permutations
import csv, json, random

BASE=Path(__file__).resolve().parent
AGE_COUNTS={'18-29':250,'30-44':350,'45-59':250,'60+':150}
CELLS={
    'en':{'18-29':100,'30-44':140,'45-59':100,'60+':60},
    'hi':{'18-29':100,'30-44':140,'45-59':100,'60+':60},
    'bn':{'18-29':50,'30-44':70,'45-59':50,'60+':30}
}

def generate(v, seed):
    rng=random.Random(seed)
    items=[f'M{i:02d}' for i in range(1,v+1)]
    extra=set(rng.sample(items,6000%v))
    targets={item:6000//v+(item in extra) for item in items}
    remaining=dict(targets)
    pairs=Counter()
    rows=[]
    for _ in range(1000):
        chosen=[]
        for _ in range(6):
            possible=[x for x in items if x not in chosen and remaining[x]>0]
            # Highest remaining target preserves a realizable 6-distinct-item row;
            # pairing cost breaks ties to improve co-occurrence balance.
            ranking=[(-remaining[x],sum(pairs[tuple(sorted((x,y)))] for y in chosen),rng.random(),x) for x in possible]
            if not ranking: raise RuntimeError('Unfilled assignment')
            x=min(ranking)[-1]
            chosen.append(x)
            remaining[x]-=1
        for pair in combinations(sorted(chosen),2):pairs[pair]+=1
        rows.append(chosen)
    assert not any(remaining.values())
    rng.shuffle(rows)
    position_counts={item:[0]*6 for item in items}
    for i,row in enumerate(rows):
        # Balance positions after selecting blocks, while randomly breaking ties.
        choices=list(permutations(row))
        rng.shuffle(choices)
        order=min(choices,key=lambda order:sum(position_counts[item][pos] for pos,item in enumerate(order)))
        rows[i]=order
        for pos,item in enumerate(order):position_counts[item][pos]+=1
    quotas=[(lang,age) for lang,ages in CELLS.items() for age,count in ages.items() for _ in range(count)]
    rng.shuffle(quotas)
    path=BASE/f'assignments-{v}.csv'
    with path.open('w',newline='',encoding='utf-8') as f:
        writer=csv.writer(f)
        writer.writerow(['slot_id','age_band','language']+[f'item_{i}' for i in range(1,7)])
        for i,(row,(lang,age)) in enumerate(zip(rows,quotas),1):writer.writerow([f'S{i:04d}',age,lang,*row])
    exposures=Counter(x for row in rows for x in row)
    assert exposures==targets and len(rows)==1000 and all(len(set(row))==6 for row in rows)
    return {'design':'planned allocations only; no human responses', 'candidates':v,'seed':seed,'slots':1000,'candidate_evaluations':6000,'actual_respondents':0,'per_candidate_exposures':dict(sorted(exposures.items())),'per_candidate_positions':position_counts,'pair_count_range':[min(pairs.values()),max(pairs.values())],'language_age_quotas':CELLS,'file':path.name}

if __name__=='__main__':
    metadata={'generated_date':'2026-11-28','notice':'Slots are a plan, not respondents or survey results. Pairing is near-balanced; marginal exposures are exactly balanced to within one.', 'designs':[generate(18,20261128),generate(11,20261129)]}
    (BASE/'assignment-metadata.json').write_text(json.dumps(metadata,indent=2)+'\n')
    for d in metadata['designs']:print(json.dumps({k:d[k] for k in ['candidates','slots','candidate_evaluations','per_candidate_exposures','pair_count_range']}))
