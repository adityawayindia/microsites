/* DigiDr Neurology Myth Busters. Original inline SVG and local interactions. */
(() => {


const CATALOGUE=[{"id": "stroke_age", "category": "Stroke & age", "myth": "Stroke only happens to older people.", "hook": "Age changes risk. It does not make anyone immune.", "factTitle": "Stroke can happen at any age.", "factExplanation": "Stroke risk increases with age, but strokes also occur in younger adults and children. A stroke interrupts blood flow to the brain or involves bleeding, and prompt assessment matters at every age. Do not dismiss sudden weakness, speech difficulty, vision changes or loss of balance because someone seems too young. Their symptoms need emergency attention.", "takeaway": "Learn the warning signs and act immediately when stroke is suspected. Note when symptoms started and call local emergency services.", "sources": [{"label": "CDC · Stroke and age", "url": "https://www.cdc.gov/stroke/data-research/facts-stats/"}, {"label": "CDC · Stroke warning signs", "url": "https://www.cdc.gov/stroke/signs-symptoms/"}], "source": {"label": "CDC · Stroke and age", "url": "https://www.cdc.gov/stroke/data-research/facts-stats/"}, "sceneTitle": "Stroke awareness belongs at every age.", "sceneDescription": "An outlined brain, a calendar and three neutral age markers.", "careLevel": "urgent", "careNote": "Sudden face drooping, arm weakness or speech difficulty: seek emergency help now, even if the symptoms improve or disappear."}, {"id": "tia", "category": "Symptoms that pass", "myth": "Stroke symptoms that disappear are nothing to worry about.", "hook": "A brief episode can carry an important warning.", "factTitle": "Disappearing stroke symptoms still need urgent assessment.", "factExplanation": "Stroke symptoms that resolve may have been a transient ischaemic attack, or TIA. This can warn of a future stroke. At the start, you cannot reliably tell a TIA from a stroke yourself. Symptoms improving does not make waiting safe; emergency assessment helps identify the cause and the treatment needed to reduce further risk.", "takeaway": "Seek emergency help for new stroke symptoms even if they pass. Do not wait for them to return or try to diagnose the episode yourself.", "sources": [{"label": "NHS · TIA symptoms and urgent care", "url": "https://www.nhs.uk/conditions/transient-ischaemic-attack-tia/symptoms/"}, {"label": "CDC · Stroke warning signs", "url": "https://www.cdc.gov/stroke/signs-symptoms/"}], "source": {"label": "NHS · TIA symptoms and urgent care", "url": "https://www.nhs.uk/conditions/transient-ischaemic-attack-tia/symptoms/"}, "sceneTitle": "Symptoms can fade. Urgency remains.", "sceneDescription": "A brain sits beside a static clock and a clinical review sheet.", "careLevel": "urgent", "careNote": "Sudden face drooping, arm weakness or speech difficulty: seek emergency help now, even if the symptoms improve or disappear."}, {"id": "seizure_first_aid", "category": "Seizure first aid", "myth": "Putting a spoon in the mouth protects someone during a seizure.", "hook": "The safest help starts by avoiding a harmful myth.", "factTitle": "Keep objects out of the mouth during a seizure.", "factExplanation": "A spoon, fingers or other objects can damage teeth or the jaw. Do not hold the person down. Clear nearby hazards, cushion the head and time the seizure. If they are lying down, gently turn them onto their side when it is safe. Stay with them and follow any individual seizure care plan.", "takeaway": "Learn seizure first aid from a recognised provider. Do not offer food or drink until the person is fully alert.", "sources": [{"label": "CDC · Seizure first aid", "url": "https://www.cdc.gov/epilepsy/first-aid-for-seizures/"}, {"label": "NINDS · Epilepsy and seizures", "url": "https://www.ninds.nih.gov/health-information/disorders/epilepsy-and-seizures"}], "source": {"label": "CDC · Seizure first aid", "url": "https://www.cdc.gov/epilepsy/first-aid-for-seizures/"}, "sceneTitle": "Keep the mouth clear. Keep the person safe.", "sceneDescription": "A clearly crossed out spoon, soft cushion, static clock and first aid review sheet.", "careLevel": "urgent", "careNote": "Never put anything in the mouth or hold the person down. Seek emergency help for a first seizure, one lasting more than 5 minutes, repeated seizures without recovery, or trouble breathing."}, {"id": "seizure_types", "category": "Recognising seizures", "myth": "Every seizure makes the whole body shake.", "hook": "Some seizures are easy to miss.", "factTitle": "Seizures can affect awareness, sensation or movement.", "factExplanation": "Some seizures cause convulsions, but others may involve brief staring, a lapse in awareness, unusual sensations or movements limited to one part of the body. The pattern depends on the seizure type. These symptoms can also have other causes, so an episode needs proper assessment rather than a diagnosis from its appearance or a short checklist.", "takeaway": "Describe what happened, how long it lasted and how recovery looked to a clinician. A first suspected seizure needs urgent medical care.", "sources": [{"label": "CDC · Types of seizures", "url": "https://www.cdc.gov/epilepsy/about/types-of-seizures.html"}, {"label": "NINDS · Epilepsy and seizures", "url": "https://www.ninds.nih.gov/health-information/disorders/epilepsy-and-seizures"}], "source": {"label": "CDC · Types of seizures", "url": "https://www.cdc.gov/epilepsy/about/types-of-seizures.html"}, "sceneTitle": "Seizures do not all look alike.", "sceneDescription": "A brain connects to quiet symbols for attention, a pause and conversation."}, {"id": "epilepsy_medicines", "category": "Epilepsy medicines", "myth": "I can stop epilepsy medicines once my seizures stop.", "hook": "No seizures may mean the treatment is doing its job.", "factTitle": "Medicine changes need a specialist plan.", "factExplanation": "Being seizure free can mean that treatment is working; it does not automatically mean epilepsy has gone away. Stopping antiseizure medicine suddenly can trigger seizures, sometimes serious ones. Some people can reduce treatment after an individual specialist assessment, but others need it for longer. The decision depends on their condition, history and risk of seizures returning.", "takeaway": "Ask your specialist about treatment reviews, side effects and any future stopping plan. Do not change the dose or stop independently.", "sources": [{"label": "CDC · Epilepsy treatment and medicines", "url": "https://www.cdc.gov/epilepsy/treatment/index.html"}, {"label": "NHS · Epilepsy treatment", "url": "https://www.nhs.uk/conditions/epilepsy/"}], "source": {"label": "CDC · Epilepsy treatment and medicines", "url": "https://www.cdc.gov/epilepsy/treatment/index.html"}, "sceneTitle": "Seizure control still needs a plan.", "sceneDescription": "A gently tilting capsule sits beside a calendar and medication review sheet.", "careLevel": "important", "careNote": "Do not stop or change epilepsy medicine on your own. Discuss any reduction, side effects or concerns with your treating specialist."}, {"id": "migraine", "category": "Understanding migraine", "myth": "Migraine is just a bad headache.", "hook": "The head pain can be only one part of the experience.", "factTitle": "Migraine can affect much more than the head.", "factExplanation": "Migraine is a neurological condition that can involve nausea, sensitivity to light or sound, fatigue and difficulty concentrating, as well as head pain. Some people experience aura, and some attacks occur without a headache. Symptoms and treatment needs vary. Recognising the full pattern helps clinicians assess the condition and discuss ways to manage its impact.", "takeaway": "Keep a record of attacks, associated symptoms and medicines used, and discuss how they affect daily life with your clinician.", "sources": [{"label": "NIH · Migraine symptoms", "url": "https://health.nih.gov/health-topics-a-z/migraine"}, {"label": "NHS · Migraine", "url": "https://www.nhs.uk/conditions/migraine/"}], "source": {"label": "NIH · Migraine symptoms", "url": "https://health.nih.gov/health-topics-a-z/migraine"}, "sceneTitle": "There is more to migraine than pain.", "sceneDescription": "A brain sits beside static light and sound symbols and a symptom diary."}, {"id": "scans", "category": "Migraine & scans", "myth": "A normal brain scan means migraine is imaginary.", "hook": "A scan is one tool. Your symptoms still matter.", "factTitle": "Migraine can be real with a normal brain scan.", "factExplanation": "Migraine is usually assessed through symptoms, medical history and a neurological examination. Routine brain imaging may be normal and cannot reliably show the cause of a primary headache disorder such as migraine. A normal scan does not make the symptoms imaginary. Clinicians decide whether imaging or further assessment is needed from the overall picture, including warning signs.", "takeaway": "Discuss persistent or changing headaches with your clinician. A previous normal scan should not be used to dismiss new or concerning symptoms.", "sources": [{"label": "American Migraine Foundation · Migraine and MRI", "url": "https://americanmigrainefoundation.org/resource-library/do-i-need-an-mri-for-my-migraine/"}, {"label": "NHS · Headache warning signs", "url": "https://www.nhs.uk/symptoms/headaches/"}], "source": {"label": "American Migraine Foundation · Migraine and MRI", "url": "https://americanmigrainefoundation.org/resource-library/do-i-need-an-mri-for-my-migraine/"}, "sceneTitle": "The scan is one part of the story.", "sceneDescription": "A simplified scanner ring, a small brain symbol and a clinical report.", "careLevel": "urgent", "careNote": "A sudden, extremely painful headache, or headache with new weakness, speech difficulty, confusion or loss of vision, needs emergency help now, even after a previous normal scan."}, {"id": "dementia", "category": "Memory & ageing", "myth": "Dementia is a normal part of getting older.", "hook": "Ageing and dementia are not the same process.", "factTitle": "Dementia is not an inevitable part of ageing.", "factExplanation": "Occasional forgetfulness can happen with age, but dementia involves problems with thinking, memory or other abilities that interfere with daily life. It is caused by disease, not simply getting older. Memory changes can also have other causes, including medicines, sleep problems or depression. Assessment helps identify the cause and the support or treatment that may help.", "takeaway": "Discuss persistent changes that affect everyday tasks, navigation, communication or safety. Bring examples and, if helpful, someone who has noticed the changes.", "sources": [{"label": "National Institute on Aging · Memory and ageing", "url": "https://www.nia.nih.gov/health/memory-loss-and-forgetfulness/memory-problems-forgetfulness-and-aging"}], "source": {"label": "National Institute on Aging · Memory and ageing", "url": "https://www.nia.nih.gov/health/memory-loss-and-forgetfulness/memory-problems-forgetfulness-and-aging"}, "sceneTitle": "Ageing is not the whole explanation.", "sceneDescription": "A brain sits beside a memory notebook and calendar."}, {"id": "parkinsons", "category": "Parkinson’s disease", "myth": "Parkinson’s disease is only a hand tremor.", "hook": "The visible shake is only one possible clue.", "factTitle": "Parkinson’s can affect movement and other body functions.", "factExplanation": "Parkinson’s disease can cause slowness, stiffness and balance problems as well as tremor. It may also affect sleep, smell, bowel function, mood or thinking. The combination and severity differ between people. A tremor alone does not establish the diagnosis, and care considers the whole person, including symptoms that other people may not easily notice.", "takeaway": "Tell your clinician about movement changes and less visible symptoms such as sleep, constipation or mood problems. They can be part of the care discussion.", "sources": [{"label": "NHS · Parkinson’s symptoms", "url": "https://www.nhs.uk/conditions/parkinsons-disease/symptoms/"}, {"label": "NINDS · Parkinson’s disease", "url": "https://www.ninds.nih.gov/health-information/disorders/parkinsons-disease"}], "source": {"label": "NHS · Parkinson’s symptoms", "url": "https://www.nhs.uk/conditions/parkinsons-disease/symptoms/"}, "sceneTitle": "Look beyond the tremor.", "sceneDescription": "A brain, shoe, button and floating moon represent movement, daily tasks and sleep."}, {"id": "ms", "category": "Multiple sclerosis", "myth": "Multiple sclerosis always leads to a wheelchair.", "hook": "One diagnosis does not predict one fixed future.", "factTitle": "MS affects people in different ways.", "factExplanation": "Multiple sclerosis has a variable course. Some people have a smaller impact on daily life, while others develop significant symptoms or disability. Treatment can help manage symptoms and reduce disease activity in appropriate cases, and rehabilitation supports function. Mobility aids can help participation when needed; using one is not a personal failure or a universal outcome.", "takeaway": "Discuss your individual outlook, treatment options and goals with your MS team. Support should reflect your needs rather than a stereotype about the diagnosis.", "sources": [{"label": "NHS · Living with multiple sclerosis", "url": "https://www.nhs.uk/conditions/multiple-sclerosis/"}, {"label": "MedlinePlus · Multiple sclerosis", "url": "https://medlineplus.gov/multiplesclerosis.html"}], "source": {"label": "NHS · Living with multiple sclerosis", "url": "https://www.nhs.uk/conditions/multiple-sclerosis/"}, "sceneTitle": "Different journeys. Individual care.", "sceneDescription": "A stylised nerve pathway connects to several care paths and a review sheet."}, {"id": "neuropathy", "category": "Tingling & nerves", "myth": "Tingling hands and feet always mean a vitamin deficiency.", "hook": "The same sensation can have several causes.", "factTitle": "Tingling can have several different causes.", "factExplanation": "Vitamin deficiency is one possible cause of nerve symptoms, but diabetes, pressure on nerves, some medicines, thyroid problems and other conditions can also contribute. The pattern, duration and associated symptoms guide assessment. Taking supplements without understanding the cause may delay useful care, and excess amounts of some vitamins can themselves damage nerves. Treatment depends on the underlying problem.", "takeaway": "Discuss persistent or recurring tingling with a clinician, including your medicines and supplements. Sudden weakness or numbness on one side needs emergency assessment.", "sources": [{"label": "NINDS · Peripheral neuropathy", "url": "https://www.ninds.nih.gov/health-information/disorders/peripheral-neuropathy"}, {"label": "CDC · Stroke warning signs", "url": "https://www.cdc.gov/stroke/signs-symptoms/"}], "source": {"label": "NINDS · Peripheral neuropathy", "url": "https://www.ninds.nih.gov/health-information/disorders/peripheral-neuropathy"}, "sceneTitle": "Tingling has more than one possible cause.", "sceneDescription": "Hand and foot outlines with simplified nerve paths sit beside a magnifier and review sheet."}];

function selectMyths(catalogue, count) {
  const pool = catalogue.slice();
  const selected = new Set();
  while (selected.size < count && pool.length) {
    const index = Math.floor(Math.random() * pool.length);
    selected.add(pool.splice(index, 1)[0]);
  }
  return catalogue.filter(myth => selected.has(myth));
}
const MYTHS = selectMyths(CATALOGUE, 4);

const STYLE=":host{\n  display:block;container-type:inline-size;container-name:myth-widget;\n  --blue:var(--brand);--navy:var(--text);--yellow:var(--brand-light);--muted:var(--brand);--line:var(--border);--pale:var(--bg-2);\n  background:#fff;color:var(--navy);color-scheme:light;font:16px/1.5 system-ui,-apple-system,BlinkMacSystemFont,\"Segoe UI\",sans-serif\n}\n*{box-sizing:border-box}button,input,textarea{font:inherit}button,a,input,textarea,summary{touch-action:manipulation}\nbutton{color:inherit;cursor:pointer;border:0;background:none;font-weight:650}button:disabled{cursor:default;opacity:.45}\nbutton:focus-visible,a:focus-visible,textarea:focus-visible,input:focus-visible,summary:focus-visible,.myth-card:focus-visible{outline:3px solid var(--brand);outline-offset:5px}\nbutton:focus:not(:focus-visible){outline:none}a{color:var(--brand);text-underline-offset:4px}svg{display:block}h1,h2,h3,p{margin:0}figure{margin:0}\nh1,h2,h3,.wordmark,.big-number{font-family:var(--font-heading,system-ui),sans-serif}\n[hidden]{display:none!important}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}\n.widget{max-width:1560px;margin:auto;padding:44px 38px 24px;isolation:isolate}\n.main-layout{display:grid;grid-template-columns:minmax(0,.7fr) minmax(0,1.3fr);gap:46px;align-items:start}\n.intro{container-type:inline-size;padding-top:10px;min-width:0}\n.eyebrow{font-size:12px;letter-spacing:.14em;font-weight:750;text-transform:uppercase;color:var(--brand)}\n.intro>.eyebrow{margin-bottom:32px;line-height:1.7}\n.identity{display:flex;align-items:center;gap:17px;margin-bottom:40px;position:relative}\n.logo-tile{display:grid;place-items:center;background:var(--yellow);border-radius:28px;width:96px;height:109px;flex-shrink:0;box-shadow:0 5px 0 #e8bd2c;position:relative;overflow:hidden}\n.logo-tile svg{width:92%;height:92%;overflow:hidden}\n.wordmark{font-size:clamp(40px,14.9cqi,83px);font-weight:900;font-variation-settings:\"opsz\" 32;letter-spacing:-.035em;line-height:.94;position:relative;text-align:left;padding:0;flex-shrink:0;overflow:visible}\n.myth-word{color:var(--blue);display:block;line-height:.94}\n.busters{display:inline-flex;position:relative;z-index:0;line-height:1.15}\n.busters:after{content:\"\";position:absolute;bottom:0;left:-3px;right:-7px;height:13px;border-radius:50px;background:var(--yellow);z-index:-1;transform:rotate(-1deg)}\n.busters>span{display:inline-block;transform-origin:50% 70%}\n.wordmark-check{position:absolute;right:9px;top:2px;display:grid;place-items:center;border:2.5px solid var(--blue);background:var(--bg-2);border-radius:11px;width:40px;height:32px;transform:rotate(-6deg)}\n.wordmark-check svg{width:23px;height:23px;stroke-width:3}\n.intro h1{font-size:clamp(42px,12.8cqi,68px);font-weight:850;line-height:1.08;letter-spacing:-.045em;margin-bottom:24px;font-variation-settings:\"opsz\" 32}\n.intro h1 span{display:block;color:var(--blue)}\n.intro-description{font-size:clamp(18px,4.6cqi,22px);line-height:1.65;color:var(--muted);letter-spacing:-.025em}\n.how-to{display:flex;gap:9px;align-items:center;font-size:16px;color:var(--brand);line-height:1.6;margin-top:19px}\n.how-to>span{width:28px;height:28px;border-radius:8px;background:var(--bg-2);display:grid;place-items:center;flex-shrink:0}\n.how-to svg{width:18px;height:18px;stroke:var(--blue)}\n.add-section{background:var(--bg-2);border:1px solid #f0dc91;border-radius:24px;padding:23px;margin-top:46px}\n.add-heading{display:flex;gap:15px;align-items:center}\n.question-tile{display:grid;place-items:center;flex-shrink:0;width:53px;height:57px;border-radius:18px;background:var(--yellow);color:var(--brand-dark);font-family:var(--font-heading,system-ui),sans-serif;font-size:37px;transform:rotate(-7deg)}\n.add-copy{min-width:0}.add-copy .eyebrow{color:#684c09;font-size:11px;letter-spacing:.11em;margin-bottom:6px;line-height:1.5}\n.add-copy h2{font-size:clamp(23px,6.4cqi,29px);font-weight:760;line-height:1.2;letter-spacing:-.035em}\n.add-description{font-size:16px;line-height:1.65;color:#746342;margin:17px 0 21px}\n.add-section>.primary{width:100%}\n.primary{display:inline-flex;align-items:center;justify-content:center;gap:11px;min-height:53px;border-radius:15px;padding:13px 18px;background:var(--blue);color:white;font-size:16px;box-shadow:0 4px 0 var(--brand);transition:transform .15s,background .15s,box-shadow .15s}\n.primary:hover{background:var(--brand);transform:translateY(-1px);box-shadow:0 5px 0 var(--brand)}\n.primary:active{transform:translateY(3px);box-shadow:0 1px 0 var(--brand)}.primary svg{width:21px;height:21px;flex-shrink:0}\n.text-button{padding:9px 0;font-size:14px;display:inline-flex;gap:8px;align-items:center;color:var(--brand);min-height:44px}\n.text-button svg{width:18px;height:18px}.text-button:hover{color:var(--blue)}.motion-control{margin-top:15px}\n.deck{min-width:0;container-type:inline-size}\n.deck-heading{display:flex;justify-content:space-between;align-items:center;gap:14px;padding:0 3px 15px;margin-bottom:20px;border-bottom:1px solid var(--bg-2)}\n.deck-tabs{display:flex;align-items:center;gap:5px}\n.deck-tabs [role=tab]{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:9px 15px;min-height:46px;border-radius:14px;color:var(--brand);font-size:15px;border:2px solid transparent}\n.deck-tabs [role=tab][aria-selected=true]{color:var(--blue);border-color:var(--bg-2);box-shadow:0 2px 0 var(--bg-2);background:white}\n.tab-count,.mine-count{min-width:24px;height:24px;padding:1px 6px;display:inline-grid;place-items:center;border-radius:7px;background:var(--bg-2);color:var(--brand);font-size:13px;line-height:1}\n[aria-selected=true] .tab-count,[aria-selected=true] .mine-count{background:var(--blue);color:white}\n.browse{display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:9px 10px;color:var(--blue);font-size:14px;min-height:44px;border:1px solid var(--brand-light);border-radius:12px;white-space:nowrap}\n.browse:hover{background:var(--bg-2)}.browse svg{width:17px;height:17px}\n.stack{position:relative;padding-bottom:15px;isolation:isolate}\n.stack:before,.stack:after{content:\"\";position:absolute;border:1px solid var(--bg-2);background:var(--bg-2);border-radius:29px;z-index:-1;pointer-events:none}\n.stack:before{inset:18px 12px 0;transform:rotate(1deg)}.stack:after{inset:9px 5px 7px;background:var(--bg-2);transform:rotate(-.5deg)}\n.myth-card{background:white;border:1.4px solid var(--bg-2);border-radius:28px;padding:25px;position:relative;box-shadow:0 8px 30px #264d9d08;touch-action:pan-y;overflow:hidden;min-width:0}\n.card-top{display:flex;gap:16px;align-items:center;margin-bottom:26px;min-height:51px}\n.position-box{display:grid;align-content:center;line-height:1.2;min-width:38px}\n.position-box>span{font-size:11px;letter-spacing:.09em;color:var(--brand);font-weight:750}\n.big-number{font-size:28px;color:var(--brand);letter-spacing:-.04em;margin-top:4px;font-variant-numeric:tabular-nums}\n.topic-info{border-left:1px solid var(--line);padding-left:16px;min-width:0;flex:1}\n.topic{color:var(--brand);text-transform:uppercase;font-size:12px;letter-spacing:.07em;font-weight:750;line-height:1.45}\n.read-status,.vote-rank{font-size:12px;color:var(--brand);margin-top:5px}\n.vote{display:inline-flex;align-items:center;gap:7px;padding:10px 12px;border:1.4px solid var(--bg-2);border-radius:14px;color:var(--blue);font-size:14px;white-space:nowrap;background:#fff;min-height:45px;transition:background .2s,transform .2s}\n.vote svg{width:21px;height:21px}.vote:hover{background:var(--bg-2);transform:translateY(-1px)}.vote[aria-pressed=true]{background:var(--bg-2);border-color:#dfc569;color:#705913}.vote[aria-pressed=true] svg{fill:var(--yellow);stroke:#705913}.vote-count{font-variant-numeric:tabular-nums}\n.myth-heading{margin-bottom:25px}.claim-label{font-size:12px;color:var(--blue);font-weight:800;letter-spacing:.15em;margin-bottom:11px}\n.question{font-family:var(--font-heading,system-ui),sans-serif;font-size:clamp(27px,4.2cqi,37px);line-height:1.2;font-weight:760;letter-spacing:-.035em;max-width:100%;text-wrap:pretty;font-variation-settings:\"opsz\" 32;overflow-wrap:break-word}\n.discovery-stage{display:grid;grid-template-columns:minmax(150px,.74fr) minmax(0,1.26fr);gap:16px;align-items:stretch}\n.visual-side{display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:0;border:1px solid var(--bg-2);border-radius:21px;background:var(--bg-2);padding:16px 10px 22px;position:relative;align-self:stretch}\n.illustration{position:relative;display:block;width:100%;max-width:300px;aspect-ratio:360/340;margin:0;flex:0 0 auto}\n.illustration>svg{display:block;width:100%;height:100%;object-fit:contain}\n.visual-side figcaption{padding:0 10px;margin-top:13px;text-align:center}\n.visual-side figcaption strong{display:block;font-size:16px;color:var(--brand-dark);line-height:1.45;font-weight:750;letter-spacing:-.02em}\n.visual-side figcaption span{display:block;font-size:14px;line-height:1.6;color:var(--brand);margin-top:7px}\n.answer-panel{min-width:0;border:1px solid var(--border);border-radius:21px;background:var(--bg-2);position:relative;padding:24px 23px;display:flex;flex-direction:column;justify-content:center;overflow:visible}\n.answer-inner{width:100%;min-width:0}.answer-prompt{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;min-height:318px}\n.reveal-emblem{display:grid;place-items:center;width:43px;height:43px;background:#fff0a7;color:var(--blue);border-radius:14px;margin-bottom:18px;transform:rotate(-6deg)}\n.reveal-emblem svg{width:25px;height:25px}.answer-eyebrow{font-size:11px;letter-spacing:.12em;font-weight:750;color:var(--brand);margin-bottom:10px}\n.teaser-title{font-family:var(--font-heading,system-ui),sans-serif;font-weight:750;font-size:clamp(24px,3.5cqi,30px);line-height:1.23;letter-spacing:-.035em;color:var(--brand-dark);margin-bottom:16px}\n.reveal-description{font-size:16px;line-height:1.65;color:var(--brand);margin-bottom:23px}\n.answer-prompt .primary{min-height:52px;font-size:15px;padding:12px 15px;gap:9px;max-width:100%}\n.sparkle-disc{display:grid;place-items:center;border-radius:50%;background:#ffffff29;width:25px;height:25px;flex-shrink:0}\n.sparkle-disc svg{width:19px;height:19px;color:var(--yellow)}\n.answer-note{font-size:12px;color:var(--brand);line-height:1.6;margin-top:17px}\n.card-is-fact .myth-card{border-color:var(--brand-light)}.card-is-fact .question{color:var(--brand)}\n.answer-panel.is-revealed{background:var(--bg-2);border-color:var(--brand-light);justify-content:flex-start}\n.fact-stamp{display:inline-flex;align-items:center;gap:6px;font-size:11px;letter-spacing:.075em;font-weight:800;background:var(--bg-2);color:var(--brand);border-radius:8px;padding:6px 9px;margin:0 0 14px;transform:rotate(-2deg)}\n.fact-stamp svg{width:17px;height:17px}\n.fact-title{font-size:clamp(24px,3.5cqi,30px);font-weight:770;line-height:1.22;letter-spacing:-.03em;color:var(--brand-dark);margin-bottom:14px;font-variation-settings:\"opsz\" 32}\n.fact-explanation{font-size:16px;line-height:1.7;color:var(--brand);margin-bottom:18px}\n.answer-details{border-top:1px solid var(--bg-2);border-bottom:1px solid var(--bg-2);padding:10px 0;margin-bottom:16px;color:var(--brand)}\n.answer-details summary{display:flex;gap:8px;align-items:center;cursor:pointer;font-size:14px;font-weight:650;list-style:none;line-height:1.5;min-height:24px}\n.answer-details summary::-webkit-details-marker{display:none}.answer-details summary>svg{width:18px;height:18px;flex-shrink:0;color:var(--blue)}\n.answer-details summary>span{font-size:21px;margin-left:auto;font-weight:400;line-height:1}.answer-details[open] summary>span{transform:rotate(45deg)}\n.answer-details>p{font-size:16px;line-height:1.65;margin:13px 0 4px}\n.source-row{display:flex;gap:8px;font-size:12px;color:var(--brand);line-height:1.6;margin-bottom:20px;align-items:flex-start}\n.source-row>svg{width:16px;height:16px;flex-shrink:0;margin-top:2px}\n.source-row>div{min-width:0}.source-row span{display:block;margin-bottom:4px}.source-row a{display:block;font-size:13px;font-weight:600;overflow-wrap:anywhere;margin-bottom:5px}\n.card-actions{display:flex;align-items:center;justify-content:flex-start;flex-wrap:wrap;gap:10px 15px}\n.card-actions .primary{font-size:14px;min-height:47px;padding:10px 14px;gap:8px;border-radius:13px}\n.card-actions .primary svg{width:19px;height:19px}.back-button{font-size:14px;color:var(--brand);padding:9px 0;min-height:44px}\n.care-note{display:flex;gap:10px;align-items:flex-start;border:1px solid #eedb9d;border-radius:14px;background:var(--bg-2);color:#67521a;font-size:14px;line-height:1.6;padding:13px 15px;margin-bottom:20px}\n.care-note>svg{width:20px;height:20px;flex-shrink:0;margin-top:2px}.care-note strong{display:block;font-weight:750;margin-bottom:3px}.care-urgent{background:var(--bg-2);border-color:#ecc7b8;color:#863b27}\n.deck-controls{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:16px 4px 0}\n.nav-control{border:1px solid var(--bg-2);background:white;border-radius:12px;padding:9px 14px;min-height:44px;color:var(--brand);font-size:14px}\n.nav-control:hover:not(:disabled){border-color:var(--brand-light);color:var(--blue);background:var(--bg-2)}\n.deck-position{font-size:13px;color:var(--brand);font-variant-numeric:tabular-nums;white-space:nowrap}.deck-position b{font-size:15px;color:var(--navy)}\n.rail{display:flex;gap:4px;align-items:center;justify-content:center;padding:10px 2px 0}\n.rail button{flex:1;min-width:0;max-width:48px;height:38px;position:relative;display:grid;place-items:center;font-size:14px;font-weight:650;color:var(--brand);border-radius:8px;padding:4px 0 0}\n.rail button:before{content:\"\";position:absolute;top:0;left:2px;right:2px;height:3px;background:var(--bg-2);border-radius:5px}\n.rail button[aria-current=true]{color:var(--blue);background:var(--bg-2)}.rail button[aria-current=true]:before,.rail button.discovered:before{background:var(--blue)}\n.rail button:hover{background:var(--bg-2)}.swipe-hint{font-size:12px;color:var(--brand);text-align:center;margin-top:7px}\n.mine-intro{padding:26px 23px 24px;border:1px solid var(--border);background:var(--bg-2);border-radius:22px;margin-bottom:17px}\n.mine-emblem{display:grid;place-items:center;width:42px;height:42px;border-radius:13px;background:#fff0a7;color:var(--blue);margin-bottom:18px;transform:rotate(-5deg)}\n.mine-emblem svg{width:24px;height:24px}.mine-intro h2{font-size:29px;font-weight:760;letter-spacing:-.035em;line-height:1.2;margin-bottom:10px}\n.mine-intro p{color:var(--brand);font-size:16px;line-height:1.65}.saved-list{display:grid;gap:13px}\n.saved-item{padding:20px;border:1px solid var(--bg-2);border-radius:18px;background:#fff}\n.saved-label{display:inline-block;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.07em;color:var(--brand);margin-bottom:12px}\n.saved-item p{font-size:19px;line-height:1.5;font-weight:650;letter-spacing:-.02em;overflow-wrap:anywhere}\n.saved-item small{display:block;font-size:12px;line-height:1.6;color:var(--brand);margin-top:11px}\n.saved-tools{display:flex;gap:8px 20px;flex-wrap:wrap;margin-top:13px}\n.saved-tools button{display:inline-flex;align-items:center;gap:7px;color:var(--blue);font-size:14px;min-height:44px;padding:7px 0}\n.saved-tools svg{width:17px;height:17px}.mine-add{margin-top:22px}\n.widget-footer{display:flex;justify-content:space-between;gap:15px;align-items:center;margin-top:32px;padding-top:19px;border-top:1px solid var(--bg-2);font-size:12px;line-height:1.7;color:var(--brand)}\n.widget-footer button{font-size:13px;color:var(--brand);min-height:44px;white-space:nowrap;padding:8px 0}\n.footer-education{display:flex;gap:8px;align-items:center}.footer-education svg{width:17px;height:17px;flex-shrink:0}\n.preview-label{font-size:12px;line-height:1.7;color:var(--brand);margin-top:8px;text-align:center}\n.burst-particle{position:absolute;pointer-events:none;z-index:12;width:7px;height:11px;border-radius:2px;background:var(--particle-color,var(--brand))}\n.party-star{width:16px;height:16px;border-radius:0;clip-path:polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 94%,50% 72%,21% 94%,32% 57%,2% 35%,39% 35%)}\n.toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:var(--text);color:white;border-radius:14px;padding:13px 19px;font-size:14px;line-height:1.6;z-index:100;max-width:min(90vw,520px);box-shadow:0 8px 30px #14203925;text-align:center}\n.modal{color:var(--navy);background:#fff;border:1px solid var(--line);border-radius:25px;padding:0;width:min(680px,calc(100vw - 30px));max-height:86vh;max-height:86dvh;box-shadow:0 30px 100px #13203930;overflow:auto}\n.modal::backdrop{background:#13254766;backdrop-filter:blur(5px)}.modal-inner{padding:29px}\n.modal-head{display:flex;gap:20px;justify-content:space-between;align-items:flex-start;margin-bottom:24px}\n.modal h2{font-size:31px;font-weight:760;letter-spacing:-.04em;line-height:1.18}\n.modal-head p{font-size:16px;line-height:1.6;color:var(--muted);margin-top:10px}\n.close{background:var(--bg-2);min-width:44px;min-height:44px;display:grid;place-items:center;border-radius:50%;color:var(--brand);font-size:25px;line-height:1}\n.myth-menu{display:grid;gap:10px}\n.myth-menu button{text-align:left;display:flex;align-items:center;gap:14px;padding:16px;border:1px solid var(--bg-2);border-radius:15px;line-height:1.45;background:#fff}\n.myth-menu button:hover{background:var(--bg-2);border-color:var(--brand-light)}.menu-number{color:var(--blue);font-size:16px;min-width:27px;align-self:flex-start;margin-top:2px}\n.menu-topic{font-size:11px;text-transform:uppercase;color:var(--brand);letter-spacing:.08em;display:block;margin-bottom:5px}\n.menu-myth{font-size:16px;font-weight:650;display:block}.menu-check{margin-left:auto;color:var(--blue);flex-shrink:0}.menu-check svg{width:18px;height:18px}\n.field-label{display:block;font-size:16px;font-weight:650;margin-bottom:10px}\ntextarea{width:100%;resize:vertical;min-height:135px;padding:15px;border:1.5px solid var(--brand-light);border-radius:15px;font-size:16px;color:var(--navy);background:var(--bg-2);line-height:1.65}\ntextarea::placeholder{color:var(--brand)}.field-meta{display:flex;justify-content:space-between;gap:16px;margin:8px 1px 22px;font-size:12px;line-height:1.6;color:var(--brand)}.char-count{white-space:nowrap}\nfieldset{border:0;padding:0;margin:0}.choices{display:grid;grid-template-columns:1fr 1fr;gap:11px;margin-bottom:21px}\n.choice{position:relative;border:1px solid var(--bg-2);border-radius:15px;padding:14px 13px 14px 38px;cursor:pointer;font-size:15px}\n.choice input{position:absolute;left:13px;top:19px;accent-color:var(--blue)}\n.choice:has(input:checked){background:var(--bg-2);border-color:var(--brand-light)}.choice small{font-size:12px;display:block;color:var(--brand);margin-top:6px;line-height:1.6}\n.form-note{font-size:14px;line-height:1.65;padding:14px 16px;background:var(--bg-2);border-radius:14px;color:var(--brand);margin-bottom:22px}\n.form-actions{display:flex;align-items:center;justify-content:space-between;gap:12px}.form-error{font-size:14px;color:#8e3434;margin-bottom:15px;line-height:1.6}\n.success{padding:3px 0 4px;text-align:center}.success-icon{margin:0 auto 22px;width:69px;height:69px;border-radius:23px;background:#fff1aa;display:grid;place-items:center;color:var(--blue);transform:rotate(-5deg)}\n.success-icon svg{width:34px;height:34px}.success p{color:var(--brand);line-height:1.7;font-size:16px}.success .primary{margin-top:24px}\n.about-copy p{font-size:16px;line-height:1.75;color:var(--brand);margin-bottom:18px}.about-copy strong{color:var(--navy)}.about-copy p:last-child{margin-bottom:0}\n.motion-paused *,.motion-paused *:before,.motion-paused *:after{animation-play-state:paused!important;transition:none!important}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}\n\n/* Responsive refinements. Container queries follow the microsite slot, not the viewport. */\n@container myth-widget (max-width:1200px){\n  .widget{padding:33px 27px 22px}.main-layout{grid-template-columns:minmax(0,.67fr) minmax(0,1.33fr);gap:30px}\n  .identity{gap:12px;margin-bottom:32px}.logo-tile{width:73px;height:86px;border-radius:23px}.wordmark{font-size:clamp(39px,14.9cqi,74px)}\n  .wordmark-check{width:32px;height:27px;border-radius:9px;right:6px;top:1px}.wordmark-check svg{width:20px;height:20px}\n  .intro>.eyebrow{font-size:11px;letter-spacing:.11em;margin-bottom:26px}.intro h1{font-size:clamp(38px,12.6cqi,62px)}\n  .intro-description{font-size:18px}.add-section{padding:20px;margin-top:36px}.add-heading{gap:12px}\n  .question-tile{width:46px;height:51px;border-radius:16px;font-size:34px}.add-copy h2{font-size:24px}.add-copy .eyebrow{font-size:10px}\n  .myth-card{padding:22px 20px}.discovery-stage{grid-template-columns:minmax(140px,.72fr) minmax(0,1.28fr);gap:14px}\n  .answer-panel{padding:22px 18px}.answer-prompt{min-height:305px}.visual-side{padding:12px 6px 20px}\n  .visual-side figcaption{padding:0 6px}.question{font-size:30px}.teaser-title{font-size:26px}.fact-title{font-size:27px}\n  .answer-prompt .primary{font-size:14px;padding:12px;gap:7px}.card-top{gap:13px}.topic-info{padding-left:13px}\n}\n@container myth-widget (max-width:940px){\n  .widget{padding:29px 25px 22px}.main-layout{display:flex;flex-direction:column;gap:0}.intro{display:contents}\n  .intro>.eyebrow{order:0;margin-bottom:22px;font-size:12px}.identity{order:1;gap:16px;margin-bottom:28px;align-self:flex-start}\n  .logo-tile{width:82px;height:94px;border-radius:25px}.wordmark{font-size:clamp(45px,8.7cqi,68px)}.wordmark-check{width:38px;height:31px}\n  .intro h1{order:2;font-size:clamp(41px,7cqi,58px);margin-bottom:17px}.intro h1 span{display:block}.desktop-break{display:none}\n  .intro-description{order:3;font-size:18px;line-height:1.65}.intro-description br{display:none}\n  .how-to{order:4;margin-top:17px;margin-bottom:28px}\n  .deck{order:5;width:100%;container-type:inline-size}.deck-heading{margin-bottom:18px}.myth-card{padding:26px}\n  .discovery-stage{grid-template-columns:minmax(185px,.76fr) minmax(0,1.24fr);gap:17px}.question{font-size:34px}\n  .visual-side{padding:20px 10px}.answer-panel{padding:25px}.answer-prompt{min-height:315px}\n  .answer-prompt .primary{font-size:16px;padding:13px 17px;gap:10px}.fact-title{font-size:29px}.teaser-title{font-size:29px}\n  .add-section{order:6;margin-top:32px;width:100%;padding:24px;display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:25px;align-items:center}\n  .add-heading{grid-column:1;grid-row:1}.add-description{grid-column:1;grid-row:2;margin:13px 0 0}\n  .add-section>.primary{grid-column:2;grid-row:1/3;width:auto;min-width:180px}\n  .add-copy h2{font-size:27px}.add-copy .eyebrow{font-size:11px}.question-tile{width:52px;height:57px;font-size:37px}\n  .motion-control{order:7;margin-top:13px;align-self:flex-start}\n}\n@container myth-widget (max-width:600px){\n  .widget{padding:24px 18px 19px}.identity{gap:12px;margin-bottom:25px}.logo-tile{width:68px;height:78px;border-radius:22px}\n  .wordmark{font-size:clamp(40px,10.7cqi,58px)}.wordmark-check{width:31px;height:26px;border-radius:9px;border-width:2px;right:5px}\n  .wordmark-check svg{width:19px;height:19px}.busters:after{height:10px;bottom:-1px}.intro>.eyebrow{font-size:11px;letter-spacing:.1em;line-height:1.7;margin-bottom:21px}\n  .intro h1{font-size:clamp(38px,8.8cqi,48px);margin-bottom:15px}.intro-description{font-size:16px}.how-to{font-size:16px;margin-bottom:25px}\n  .deck-heading{gap:8px;padding-bottom:13px;margin-bottom:17px}.deck-tabs{gap:1px}.deck-tabs [role=tab]{font-size:14px;padding:8px 10px;gap:6px}\n  .browse{font-size:14px;gap:6px;padding:8px}.browse svg{width:16px;height:16px}.tab-count,.mine-count{min-width:21px;height:22px;font-size:12px;padding:1px 5px}\n  .myth-card{padding:21px 18px;border-radius:24px}.card-top{gap:11px;margin-bottom:23px}.position-box{min-width:31px}.position-box>span{font-size:10px}\n  .topic-info{padding-left:11px}.topic{font-size:11px;letter-spacing:.04em}.read-status{font-size:12px}.vote{padding:9px 10px;gap:6px;min-height:44px}.vote-word{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}\n  .question{font-size:28px;letter-spacing:-.035em;line-height:1.22}.myth-heading{margin-bottom:20px}\n  .discovery-stage{grid-template-columns:1fr;gap:15px}.visual-side{flex-direction:row;justify-content:flex-start;gap:11px;padding:13px 14px;border-radius:18px;min-height:140px}\n  .illustration{width:122px;max-width:122px;flex:0 0 122px}.visual-side figcaption{text-align:left;margin:0;padding:0;min-width:0}\n  .visual-side figcaption strong{font-size:15px}.visual-side figcaption span{font-size:13px;line-height:1.6;margin-top:6px}\n  .answer-panel{padding:24px 21px;border-radius:18px}.answer-prompt{min-height:0}.reveal-emblem{width:37px;height:37px;border-radius:12px;margin-bottom:17px}\n  .reveal-emblem svg{width:23px;height:23px}.teaser-title{font-size:26px;line-height:1.23}.fact-title{font-size:27px;line-height:1.23}\n  .reveal-description{font-size:16px;margin-bottom:21px}.answer-prompt .primary{width:100%;font-size:16px;min-height:53px;padding:13px 15px}\n  .answer-note{font-size:12px}.fact-explanation{font-size:16px;line-height:1.7}.source-row a{font-size:13px}\n  .card-actions{gap:9px 15px}.card-actions .primary{font-size:14px}.back-button{font-size:14px}\n  .care-note{font-size:14px;padding:13px;margin-bottom:18px;gap:9px}\n  .deck-controls{padding:16px 2px 0;gap:8px}.nav-control{font-size:14px;padding:9px 11px}.deck-position{font-size:12px}.deck-position b{font-size:14px}\n  .rail{gap:2px;padding-top:10px}.rail button{font-size:14px;height:36px}.swipe-hint{font-size:12px}\n  .add-section{display:block;padding:22px 20px;margin-top:29px}.add-description{margin:16px 0 20px}.add-section>.primary{width:100%}\n  .add-copy h2{font-size:26px}.motion-control{font-size:14px;margin-top:13px}\n  .widget-footer{flex-direction:column;align-items:flex-start;gap:0;margin-top:18px;font-size:12px;padding-top:17px}\n  .preview-label{text-align:left;margin-top:5px;font-size:12px}\n  .modal-inner{padding:24px 20px}.modal h2{font-size:28px}.modal-head{gap:13px}.modal-head p{font-size:16px}.close{min-width:42px;min-height:42px}\n  .choices{grid-template-columns:1fr}.field-meta{gap:10px}.myth-menu button{padding:14px 12px;gap:11px}.menu-myth{font-size:16px}\n  .mine-intro{padding:23px 20px}.mine-intro h2{font-size:28px}.saved-item{padding:18px}.saved-item p{font-size:18px}\n}\n@container myth-widget (max-width:370px){\n  .widget{padding:22px 13px 18px}.intro>.eyebrow{font-size:10px}.logo-tile{width:59px;height:69px;border-radius:20px}\n  .identity{gap:10px}.wordmark{font-size:38px}.intro h1{font-size:36px}.deck-tabs [role=tab]{padding:8px;font-size:14px}.browse{font-size:14px;padding:8px 7px}\n  .myth-card{padding:20px 15px}.question{font-size:26px}.visual-side{gap:8px;padding:11px}\n  .illustration{width:100px;max-width:100px;flex-basis:100px}.visual-side figcaption strong{font-size:14px}.visual-side figcaption span{font-size:12px}\n  .answer-panel{padding:22px 18px}.teaser-title,.fact-title{font-size:25px}.answer-prompt .primary{font-size:15px}\n  .card-top{gap:9px}.topic-info{padding-left:9px}.topic{font-size:10px}.read-status{font-size:11px}.vote{padding:9px}\n  .rail button{font-size:14px}.add-copy h2{font-size:24px}.question-tile{width:47px;height:52px}\n}\n";
/** DigiDr Neurology — original, gently animated educational SVG.
 * These are illustrative concepts, not diagnostic images or treatment demonstrations.
 * No external resources, flashing, flicker, rapid patterns, seizure simulation or audio.
 */
const NERVE=Object.freeze({ink:'#142039',blue:'#2454ff',yellow:'#ffda49',ice:'#eef3ff',powder:'#cedbff',white:'#ffffff',line:'#dce5f5',mint:'#d8ece7',soft:'#e8edf6'});
let nerveSerial=0;
const nx=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const np=(d,fill='none',stroke=NERVE.ink,extra='')=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" '+extra+'/>';
const nc=(x,y,r,fill=NERVE.white,stroke=NERVE.ink,extra='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="4" '+extra+'/>';
const ne=(x,y,rx,ry,fill=NERVE.white,stroke=NERVE.ink,extra='')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="4" '+extra+'/>';
const nr=(x,y,w,h,rx,fill=NERVE.white,extra='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+fill+'" stroke="'+NERVE.ink+'" stroke-width="4" '+extra+'/>';
const ng=(x,y,s,body,angle=0)=>'<g transform="translate('+x+' '+y+') rotate('+angle+') scale('+s+')">'+body+'</g>';
const nm=(cls,body)=>'<g class="'+cls+'">'+body+'</g>';
const nd=(x,y,r,color=NERVE.yellow)=>nc(x,y,r,color,'none');
const nstar=(x,y,s=1,color=NERVE.blue)=>ng(x,y,s,np('M0-9L3-3L9 0L3 3L0 9L-3 3L-9 0L-3-3Z',NERVE.white,color));
const ncheck=(x,y,s=1)=>ng(x,y,s,nc(0,0,20,NERVE.yellow,'none')+np('M-9 0L-2 7L12-9','none',NERVE.blue));
function nerveBackdrop(answer){
  return nc(180,171,129,NERVE.ice,'none')+np('M48 302H313','none',NERVE.line)+nd(46,108,7)+nd(304,77,4.5)+nd(311,268,3.5)+nstar(51,268,.65,NERVE.powder)+(answer?nstar(299,123,.7):'');
}
function brain(x,y,s=1,animated=true){
  const shape=np('M77 9C61-3 43 4 39 20C18 17 7 33 12 51C-3 64-2 87 13 99C5 117 18 136 36 137C40 158 64 168 80 157C99 168 121 154 123 136C146 130 154 111 146 94C162 76 153 53 139 48C143 27 125 15 108 18C101 1 86 0 77 9Z',NERVE.white)+
    np('M39 20C36 35 44 47 57 48M13 51C28 44 39 50 43 63M13 99C25 93 39 99 43 112M36 137C35 121 50 112 64 119M108 18C110 34 99 44 87 44M139 48C124 48 116 58 120 70M146 94C129 91 116 101 119 115M123 136C108 131 97 140 95 151','none',NERVE.blue)+
    np('M76 21C63 36 65 56 79 63C96 71 93 91 79 98C65 105 69 124 80 133M41 75C53 68 62 77 58 88M108 81C100 85 101 97 110 101','none',NERVE.powder);
  return ng(x,y,s,animated?nm('nerve-float',shape):shape);
}
function clipboard(x,y,s=.8,answer=false){
  return ng(x,y,s,nr(0,0,87,117,12)+nr(24,-8,39,18,5,NERVE.blue)+np('M17 70H68M17 85H59M17 100H66','none',NERVE.powder)+(answer?ncheck(43,39,.85):nc(43,39,18,NERVE.ice,'none')+np('M43 28V50M32 39H54','none',NERVE.blue)));
}
function calendar(x,y,s=1,answer=false){
  return ng(x,y,s,nr(0,0,114,116,15)+np('M0 33H114','none',NERVE.blue)+np('M30-8V13M83-8V13','none',NERVE.blue)+[23,48,74].map(cx=>[54,79].map(cy=>nd(cx,cy,4,NERVE.powder)).join('')).join('')+(answer?ncheck(87,91,.75):np('M20 100H91','none',NERVE.powder)));
}
function capsule(x,y,s=1,angle=-24){
  return ng(x,y,s,nm('nerve-sway',nr(0,0,37,77,18)+np('M1 38H36V59Q35 76 18 76Q1 76 1 59Z',NERVE.blue)+np('M10 13V26','none',NERVE.powder)),angle);
}
function clock(x,y,s=1){
  return ng(x,y,s,nc(0,0,31,NERVE.white)+np('M0-17V1L13 9','none',NERVE.blue)+nd(0,1,3));
}
function notebook(x,y,s=1,answer=false){
  return ng(x,y,s,nr(0,0,108,132,12)+np('M19 0V132','none',NERVE.powder)+np('M-7 23H6M-7 48H6M-7 73H6M-7 98H6','none',NERVE.blue)+[37,66,95].map((cy,i)=>nr(33,cy-9,14,14,3,answer?NERVE.yellow:NERVE.ice)+np('M57 '+(cy-2)+'H88','none',NERVE.powder)+(answer&&i<2?np('M36 '+(cy-2)+'L40 '+(cy+2)+'L47 '+(cy-6),'none',NERVE.blue):'')).join(''));
}
function magnifier(x,y,s=1){
  return ng(x,y,s,nm('nerve-float',nc(0,0,32,NERVE.white,NERVE.blue)+np('M23 24L51 53','none',NERVE.ink)+np('M29 31L47 50','none',NERVE.blue)+np('M-17-12Q-8-22 6-19','none',NERVE.powder)));
}
function bubbles(x,y,s=1){
  return ng(x,y,s,nm('nerve-drift',nc(0,0,4,'none',NERVE.blue)+nc(15,-21,3,'none',NERVE.powder)));
}
function thought(x,y,s=1,kind='dots'){
  return ng(x,y,s,nm('nerve-float',nc(0,0,30,NERVE.white,NERVE.blue)+nc(-20,31,5,NERVE.white,NERVE.blue)+(kind==='focus'?np('M-13-3V-13H-3M3-13H13V-3M13 3V13H3M-3 13H-13V3','none',NERVE.blue):kind==='pause'?np('M-6-12V12M6-12V12','none',NERVE.blue):nd(-12,0,3,NERVE.blue)+nd(0,0,3,NERVE.blue)+nd(12,0,3,NERVE.blue))));
}
function moon(x,y,s=1){
  return ng(x,y,s,nm('nerve-float',np('M22-31C-12-29-29-4-20 20C-9 46 25 49 42 25C8 35-9 0 22-31Z',NERVE.yellow)));
}
function hand(x,y,s=1){
  return ng(x,y,s,np('M28 161V132C13 117 7 100 2 87C-4 72 7 65 17 77L29 91V30C29 14 45 14 45 30V71V13C45-3 62-3 62 13V70V21C62 5 79 5 79 21V75V39C79 24 95 24 95 39V105C95 120 87 132 81 140V161Z',NERVE.white)+np('M47 145V104M47 112L32 96M47 104L61 85M47 123L73 109','none',NERVE.blue)+np('M36 152H72','none',NERVE.powder));
}
function foot(x,y,s=1){
  return ng(x,y,s,np('M46 4C67-6 88 12 87 38C88 66 71 79 64 102C58 124 64 148 47 160C27 172 7 158 7 138C5 119 18 96 22 75C26 56 22 37 27 21C30 12 36 7 46 4Z',NERVE.white)+ne(53,27,13,18,NERVE.ice,NERVE.blue)+np('M42 63Q55 77 44 98Q31 119 35 143','none',NERVE.blue)+np('M20 136Q18 149 30 153','none',NERVE.powder));
}
function shoe(x,y,s=1){
  return ng(x,y,s,np('M5 8L39 0L60 34Q69 45 97 47Q113 48 119 64V77H0V40Q5 22 5 8Z',NERVE.white)+np('M0 64H119M39 16L58 11M47 28L68 22M57 39L78 33','none',NERVE.blue)+np('M14 41Q23 47 31 40','none',NERVE.powder));
}

const NERVE_SCENES={
  stroke_age:{
    title:'Stroke can affect people at different ages',
    description:'A brain sits beside a calendar and three neutral age markers without numerical age limits. The answer adds a clinical awareness marker. No age is shown as immune to stroke.',
    draw:answer=>brain(67,90,1.06)+calendar(232,78,.73,answer)+np('M101 270H234','none',NERVE.powder)+[105,167,229].map((x,i)=>nc(x,270,13+i*2,NERVE.white,NERVE.blue)+nd(x,270,4,NERVE.yellow)).join('')+clipboard(263,215,.5,answer)
  },
  tia:{
    title:'Stroke symptoms still need emergency assessment if they disappear',
    description:'A brain is shown beside a static clock and a clinical review sheet. The clock is not a countdown and the scene never suggests waiting for symptoms to pass.',
    draw:answer=>brain(66,89,1.06)+clock(280,104,1.0)+clipboard(251,190,.72,answer)+np('M219 174Q244 163 263 157','none',NERVE.powder)+(answer?ncheck(91,270,.62):nstar(91,270,.75))
  },
  seizure_first_aid:{
    title:'Keep objects out of the mouth during a seizure',
    description:'A clearly crossed-out spoon sits above a soft cushion beside a static clock and first-aid review sheet. No object enters a mouth, no person is restrained and no seizure is simulated.',
    draw:answer=>ng(73,170,1,np('M12 0Q45 10 77 4Q108-1 139 6Q161 9 178 0Q193 42 178 84Q148 74 116 81Q79 88 47 80Q28 75 12 84Q-3 45 12 0Z',NERVE.white)+np('M28 19Q54 25 83 20M28 65Q53 60 82 66','none',NERVE.powder))+
      ng(105,99,1,nc(0,0,39,NERVE.white,NERVE.blue)+ne(0,-15,10,15,NERVE.white,NERVE.ink)+np('M0 0V27','none',NERVE.ink)+np('M-27-27L27 27','none',NERVE.blue))+clock(270,92,.8)+clipboard(269,210,.55,answer)+(answer?ncheck(71,267,.6):nstar(71,267,.7))
  },
  seizure_types:{
    title:'Seizures can look different from one another',
    description:'A brain connects to quiet thought bubbles showing attention, a pause and conversation. These symbols represent different experiences, not a diagnostic test or a simulation of seizure activity.',
    draw:answer=>brain(105,114,.94)+np('M110 144L83 116M243 143L267 116M243 228L276 247','none',NERVE.powder)+thought(73,88,.9,'pause')+thought(278,84,.8,'focus')+thought(282,253,.75,'dots')+clipboard(48,217,.54,answer)
  },
  epilepsy_medicines:{
    title:'Seizure control and medication changes need a shared plan',
    description:'A capsule sits beside a calendar and medication review sheet. The answer marks a discussion with the clinician, without showing a dose schedule or suggesting that treatment should stop automatically.',
    draw:answer=>calendar(54,99,1.06,answer)+clipboard(232,89,.84,answer)+capsule(100,238,.58,67)+np('M179 220Q209 238 238 232','none',NERVE.powder)+bubbles(199,87,.8)
  },
  migraine:{
    title:'Migraine can involve more than head pain',
    description:'A brain sits beside static light and sound symbols and a symptom diary. No light flashes, moving aura pattern or simulated migraine is used. The answer highlights recording experiences for assessment.',
    draw:answer=>brain(104,110,.96)+ng(73,88,.8,nc(0,0,19,NERVE.yellow,NERVE.blue)+np('M0-31V-26M0 26V31M-31 0H-26M26 0H31M-22-22L-18-18M18 18L22 22M-22 22L-18 18M18-18L22-22','none',NERVE.powder))+
      ng(275,91,.85,np('M-25-10H-12L4-25V25L-12 10H-25Z',NERVE.white)+np('M16-13Q28 0 16 13M25-23Q45 0 25 23','none',NERVE.blue))+notebook(256,205,.55,answer)+(answer?ncheck(69,251,.61):nstar(69,251,.72))
  },
  scans:{
    title:'Migraine is assessed through symptoms and clinical history',
    description:'A simplified scanner ring sits beside a brain symbol and clinical report. The image includes no scan findings, diagnosis or all-clear result. The answer adds a review marker to the report.',
    draw:answer=>ng(48,63,1,nr(0,0,211,211,49,NERVE.white)+nc(105,93,67,NERVE.powder,NERVE.ink)+nc(105,93,43,NERVE.ice,NERVE.blue)+np('M25 181H185','none',NERVE.powder)+nr(61,146,89,22,8,NERVE.white)+np('M79 168V222M133 168V222','none',NERVE.ink)+nr(42,216,131,12,5,NERVE.powder))+
      brain(260,78,.35,false)+clipboard(267,197,.59,answer)
  },
  dementia:{
    title:'Ageing and dementia are not the same thing',
    description:'A brain sits beside a memory notebook and calendar. The answer marks assessment and support, without depicting ordinary ageing as inevitable dementia or promising that a memory exercise cures it.',
    draw:answer=>brain(54,91,1.01)+notebook(211,116,.9,answer)+calendar(247,64,.52,false)+ng(89,267,.7,nr(-23,-14,46,30,6,NERVE.white)+np('M-14 0H14','none',NERVE.blue))
  },
  parkinsons:{
    title:'Parkinson’s disease can affect more than a hand tremor',
    description:'A brain is accompanied by a shoe, a button, a moon and a review sheet, representing movement, everyday tasks and sleep. The illustration does not imitate a tremor or diagnose Parkinson’s disease.',
    draw:answer=>brain(57,83,1.02)+shoe(196,213,.88)+moon(273,89,.61)+ng(273,162,1,nc(0,0,23,NERVE.white,NERVE.blue)+[-7,7].map(x=>[-7,7].map(y=>nc(x,y,2.5,NERVE.blue,'none')).join('')).join(''))+clipboard(56,234,.49,answer)
  },
  ms:{
    title:'Multiple sclerosis follows different courses for different people',
    description:'A stylised nerve pathway with myelin-inspired sleeves connects to several possible care paths and a review sheet. It is not a scan or a prediction of disability, and the answer does not show an instant nerve repair.',
    draw:answer=>ng(58,118,1,np('M0 12L22 27M4 66L23 52M22-7L33 20M41 84L39 59','none',NERVE.blue)+nc(39,39,25,NERVE.white,NERVE.ink)+nc(39,39,8,NERVE.yellow,'none')+np('M64 39H242M239 39L264 22M239 39L264 56','none',NERVE.blue)+[80,128,176].map(x=>nr(x,24,32,30,12,NERVE.white)).join(''))+
      np('M123 204Q153 220 171 238M123 204Q176 201 218 211M123 204Q130 245 102 265','none',NERVE.powder)+[ [171,238],[218,211],[102,265] ].map(([x,y])=>nc(x,y,8,NERVE.white,NERVE.blue)).join('')+clipboard(257,213,.54,answer)+bubbles(194,87,.8)
  },
  neuropathy:{
    title:'Tingling has more than one possible cause',
    description:'A hand and foot with simplified nerve paths sit beside a clinical review sheet. The answer highlights assessment without diagnosing a vitamin deficiency or recommending a supplement.',
    draw:answer=>hand(51,87,.99)+foot(175,111,.95)+np('M132 272Q166 291 198 277','none',NERVE.powder)+clipboard(266,208,.55,answer)+magnifier(280,106,.68)
  }
};
function sceneFor(id,revealed=false){
  const scene=NERVE_SCENES[id]||NERVE_SCENES.stroke_age;
  const uid='nerve-scene-'+(++nerveSerial);
  return '<svg xmlns="http://www.w3.org/2000/svg" class="neurology-art" viewBox="0 0 360 340" role="img" aria-labelledby="'+uid+'-title '+uid+'-desc" focusable="false" data-scene="'+nx(id)+'" data-state="'+(revealed?'answer':'myth')+'"><title id="'+uid+'-title">'+nx(scene.title)+'</title><desc id="'+uid+'-desc">'+nx(scene.description)+'</desc>'+nerveBackdrop(revealed)+scene.draw(!!revealed)+'</svg>';
}
function logoBrain({decorative=true}={}){
  const uid='nerve-logo-'+(++nerveSerial);
  const attrs=decorative?'aria-hidden="true"':'role="img" aria-labelledby="'+uid+'"';
  return '<svg xmlns="http://www.w3.org/2000/svg" class="neurology-art neurology-logo" viewBox="0 0 100 108" '+attrs+' focusable="false">'+(decorative?'':'<title id="'+uid+'">A brain, ready for discovery</title>')+'<ellipse class="nerve-logo-shadow" cx="50" cy="97" rx="28" ry="4" fill="'+NERVE.ink+'" opacity=".13"/><g class="nerve-logo-float">'+brain(17,13,.44,false)+nstar(83,20,.33)+nc(14,28,3,'none',NERVE.blue)+'</g></svg>';
}
const sceneCSS=[
'.neurology-art{display:block;overflow:visible;isolation:isolate;width:100%;height:auto}',
'.neurology-art .nerve-float,.neurology-art .nerve-sway,.neurology-art .nerve-drift,.neurology-art .nerve-logo-float,.neurology-art .nerve-logo-shadow{transform-box:fill-box;transform-origin:center}',
'[data-motion="on"] .neurology-art .nerve-float{animation:nerve-soft-float 9.4s ease-in-out -1.1s infinite}',
'[data-motion="on"] .neurology-art .nerve-sway{animation:nerve-soft-sway 10.2s ease-in-out -1.6s infinite;transform-origin:50% 90%}',
'[data-motion="on"] .neurology-art .nerve-drift{animation:nerve-soft-drift 11.5s ease-in-out -2.2s infinite}',
'[data-motion="on"] .neurology-art .nerve-logo-float{animation:nerve-logo-float 8.8s ease-in-out infinite}',
'[data-motion="on"] .neurology-art .nerve-logo-shadow{animation:nerve-logo-shadow 8.8s ease-in-out infinite}',
'[data-motion="off"] .neurology-art *,.neurology-art[data-motion="off"] *{animation:none!important;transition:none!important}',
'@keyframes nerve-soft-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}',
'@keyframes nerve-soft-sway{0%,100%{transform:rotate(-1deg)}50%{transform:rotate(1deg)}}',
'@keyframes nerve-soft-drift{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}',
'@keyframes nerve-logo-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}',
'@keyframes nerve-logo-shadow{0%,100%{transform:scaleX(1)}50%{transform:scaleX(.9)}}',
'@media(prefers-reduced-motion:reduce){.neurology-art *{animation:none!important;transition:none!important}}'
].join('\n');

const SCENE_CSS=sceneCSS;
/* Build-time constants: MYTHS, STYLE, SCENE_CSS, sceneFor(), logoBrain(), FONT_URL, DISPLAY_FONT_URL. */
(() => {
  'use strict';
  const TAG = 'digidr-neurology-myths';
  if (customElements.get(TAG)) return;
  const esc = value => String(value == null ? '' : value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const ids = new Set(CATALOGUE.map(m => m.id));
  const iconPaths = {
    heart:'<path d="M20.8 4.7a5.5 5.5 0 0 0-7.8 0L12 5.8l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.5a5.5 5.5 0 0 0 0-7.8Z"/>',
    spark:'<path d="m12 3 2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4L12 3Z"/>',
    check:'<path d="m5 12 4 4L19 6"/>',
    book:'<path d="M12 5C8 2 4 3 3 4v15c3-2 6-1 9 1 3-2 6-3 9-1V4c-3-2-6-1-9 1Z"/><path d="M12 5v15"/>',
    grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    pause:'<path d="M8 5v14M16 5v14"/>',
    play:'<path d="m8 4 12 8-12 8V4Z"/>',
    plus:'<path d="M12 5v14M5 12h14"/>',
    eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    chat:'<path d="M21 11a9 9 0 0 1-9 9 11 11 0 0 1-4-1l-5 2 2-5a9 9 0 1 1 16-5Z"/><path d="M8 10h8M8 14h5"/>',
    replay:'<path d="M4 10a8 8 0 1 1 1 8M4 4v6h6"/>',
    alert:'<path d="m12 3 10 18H2L12 3Z"/><path d="M12 9v5M12 17h.01"/>',
    copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V3H3v13h5"/>',
    trash:'<path d="M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7"/>'
  };
  const icon = name => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (iconPaths[name] || iconPaths.spark) + '</svg>';
  class NeurologyMyths extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({mode:'open'});
      this.index = 0;
      this.face = 'myth';
      this.tab = 'top';
      this.busy = false;
      this._transport = null;
      this.remoteVotes = {};
      this.remoteVoted = [];
      this.local = {votes:[], seen:[], suggestions:[], paused:null};
      this.animations = new Set();
      this.pendingVotes = new Set();
      this.reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
      this._onMotion = () => {
        this.paused = this.reduceMotion.matches || this.local.paused === true;
        this.applyMotion();
      };
    }
    connectedCallback() {
      this.reduceMotion.addEventListener('change', this._onMotion);
      if (this.initialized) { this._onMotion(); return; }
      this.initialized = true;
      this.storeKey = 'digidr-neurology-myth-deck:v1:' + (this.getAttribute('storage-key') || 'default');
      try {
        const saved = JSON.parse(localStorage.getItem(this.storeKey));
        if (saved && typeof saved === 'object') {
          ['votes','seen'].forEach(key => { this.local[key] = [...new Set((Array.isArray(saved[key]) ? saved[key] : []).filter(id => ids.has(id)))]; });
          this.local.paused = typeof saved.paused === 'boolean' ? saved.paused : null;
          this.local.suggestions = (Array.isArray(saved.suggestions) ? saved.suggestions : [])
            .filter(s => s && typeof s.claim === 'string' && typeof s.id === 'string')
            .slice(0,100).map(s => ({
              id:s.id.slice(0,100), claim:s.claim.slice(0,240), kind:s.kind === 'community' ? 'community' : 'doctor',
              createdAt:String(s.createdAt || '').slice(0,40), delivery:s.delivery === 'submitted' ? 'submitted' : 'local',
              serverId:typeof s.serverId === 'string' ? s.serverId.slice(0,200) : null
            }));
        }
      } catch (_) {}
      this.paused = this.reduceMotion.matches || this.local.paused === true;
      this.shadowRoot.innerHTML = '<style>' + STYLE + '\n' + SCENE_CSS + '</style>' +
        '<section class="widget" aria-label="DigiDr Neurology Myth Busters">' +
          '<div class="main-layout">' +
            '<div class="intro">' +
              '<p class="eyebrow">The neurology edition <span aria-hidden="true">·</span> By DigiDr</p>' +
              '<div class="identity" aria-label="Myth Busters">' +
                '<div class="logo-tile" aria-hidden="true">' + logoBrain() + '</div>' +
                '<span hidden id="replayHelp">Replay the Myth Busters celebration</span><button type="button" class="wordmark" id="replayAction" aria-describedby="replayHelp" data-action="replay" title="Replay the celebration">' +
                  '<span class="wordmark-check" aria-hidden="true">' + icon('check') + '</span>' +
                  '<span class="myth-word" id="mythLabel">MYTH</span>' +
                  '<span class="busters" id="bustersLabel">' + 'BUSTERS'.split('').map(x => '<span>' + x + '</span>').join('') + '</span>' +
                '</button>' +
              '</div>' +
              '<h1>' + MYTHS.length + ' brain &amp; nerve myths.<span>Big surprises.</span></h1>' +
              '<p class="intro-description">Things you’ve heard.<br>Answers worth knowing.</p>' +
              '<p class="how-to"><span>' + icon('spark') + '</span>Pick a myth. Reveal the answer.</p>' +
              '<section class="add-section" aria-labelledby="add-title">' +
                '<div class="add-heading"><div class="question-tile" aria-hidden="true">?</div><div class="add-copy"><p class="eyebrow">Keep the curiosity going</p><h2 id="add-title">Heard another myth?</h2></div></div>' +
                '<p class="add-description">Save something you’ve heard for a better conversation with your neurologist.</p>' +
                '<button class="primary" type="button" data-action="add">Add your myth ' + icon('plus') + '</button>' +
              '</section>' +
              '<button type="button" class="text-button motion-control" data-action="motion"></button>' +
            '</div>' +
            '<section class="deck" aria-label="Explore brain and nerve health myths">' +
              '<div class="deck-heading"><div class="deck-tabs" role="tablist" aria-label="Myth collections">' +
                '<button type="button" role="tab" id="tab-top" aria-controls="top-panel" aria-selected="true" tabindex="0" data-action="tab" data-tab="top">Top <span class="tab-count">' + MYTHS.length + '</span></button>' +
                '<button type="button" role="tab" id="tab-mine" aria-controls="mine-panel" aria-selected="false" tabindex="-1" data-action="tab" data-tab="mine" hidden>Mine <span class="mine-count"></span></button>' +
              '</div><button class="browse" type="button" data-action="browse">' + icon('grid') + 'Show all ' + MYTHS.length + '</button></div>' +
              '<div id="top-panel" role="tabpanel" aria-labelledby="tab-top">' +
                '<div class="stack"><article class="myth-card" tabindex="0" aria-roledescription="slide" aria-label="Myth 1 of ' + MYTHS.length + '"><div class="card-top"></div><div class="card-face"></div></article></div>' +
                '<div class="deck-controls"><button type="button" class="nav-control" data-action="prev">Previous</button><span class="deck-position"></span><button type="button" class="nav-control" data-action="next">Next myth</button></div>' +
                '<nav class="rail" aria-label="Choose a myth">' + MYTHS.map((m,i) => '<button type="button" data-action="jump" data-index="' + i + '" id="mythAction' + i + '" aria-labelledby="mythNumber' + i + ' mythAction' + i + '" aria-label="Myth ' + (i+1) + ': ' + esc(m.category) + '"><span id="mythNumber' + i + '">' + String(i+1).padStart(2,'0') + '</span></button>').join('') + '</nav>' +
                '<p class="swipe-hint">Choose any card. Take your time.</p>' +
              '</div>' +
              '<div id="mine-panel" role="tabpanel" aria-labelledby="tab-mine" hidden><div class="mine-content"></div></div>' +
            '</section>' +
          '</div>' +
          '<footer class="widget-footer"><span class="footer-education">' + icon('book') + 'General brain and nerve health education. Content awaits clinician review.</span><button type="button" data-action="about">About these myths</button></footer>' +
          '<p class="preview-label">Interactive preview · Votes and saved myths stay on this device.</p>' +
          '<div class="sr-only" role="status" aria-live="polite" aria-atomic="true" data-live></div>' +
          '<div class="toast" role="status" hidden></div>' +
          '<dialog class="modal" aria-labelledby="modal-title"><div class="modal-inner"></div></dialog>' +
        '</section>';
      this.bind();
      this.renderCard();
      this.updateTabs();
      this.applyMotion();
      this.entranceTimer = setTimeout(() => this.burstLogo(), 450);
    }
    disconnectedCallback() {
      this.reduceMotion.removeEventListener('change', this._onMotion);
      this.animations.forEach(a => { try { a.finish(); } catch (_) { a.cancel(); } });
      clearTimeout(this.entranceTimer);
      clearTimeout(this.toastTimer);
    }
    $(selector) { return this.shadowRoot.querySelector(selector); }
    save() { try { localStorage.setItem(this.storeKey, JSON.stringify(this.local)); return true; } catch (_) { return false; } }
    announce(message) { this.$('[data-live]').textContent = message; }
    notify(message) {
      const el = this.$('.toast');
      el.textContent = message;
      el.hidden = false;
      clearTimeout(this.toastTimer);
      this.toastTimer = setTimeout(() => { el.hidden = true; }, 4500);
    }
    bind() {
      this.shadowRoot.addEventListener('click', e => {
        const el = e.target instanceof Element ? e.target.closest('[data-action]') : null;
        if (!el || el.disabled) return;
        const action = el.dataset.action;
        if (action === 'next') this.go(this.index + 1);
        else if (action === 'prev') this.go(this.index - 1);
        else if (action === 'jump') { this.closeModal(false); this.selectTab('top'); this.go(Number(el.dataset.index), true); }
        else if (action === 'tab') this.selectTab(el.dataset.tab);
        else if (action === 'reveal') this.reveal();
        else if (action === 'back') this.swapFace('myth');
        else if (action === 'vote') this.vote(el);
        else if (action === 'motion') { this.paused = !this.paused; this.local.paused = this.paused; this.save(); this.applyMotion(); }
        else if (action === 'replay') { if (this.paused || this.reduceMotion.matches) this.notify('Motion is paused.'); else this.burstLogo(); }
        else if (action === 'browse') this.openBrowse();
        else if (action === 'add') this.openForm();
        else if (action === 'saved') { this.closeModal(false); this.selectTab('mine', true); }
        else if (action === 'about') this.openAbout();
        else if (action === 'close') this.closeModal();
        else if (action === 'copy') this.copySuggestion(el.dataset.id);
        else if (action === 'delete') this.deleteSuggestion(el.dataset.id);
      });
      this.$('.deck-tabs').addEventListener('keydown', e => {
        if (!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return;
        const tabs = Array.from(this.shadowRoot.querySelectorAll('[role="tab"]')).filter(t => !t.hidden);
        const current = tabs.indexOf(this.shadowRoot.activeElement);
        if (current < 0) return;
        e.preventDefault();
        const next = e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length-1 : (current + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
        this.selectTab(tabs[next].dataset.tab);
        tabs[next].focus();
      });
      const card = this.$('.myth-card');
      card.addEventListener('keydown', e => {
        if (e.target !== card) return;
        if (e.key === 'ArrowRight') { e.preventDefault(); this.go(this.index+1); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); this.go(Math.max(0,this.index-1)); }
        if (e.key === 'Home') { e.preventDefault(); this.go(0); }
        if (e.key === 'End') { e.preventDefault(); this.go(MYTHS.length-1); }
      });
      let gesture = null;
      card.addEventListener('pointerdown', e => {
        if (e.pointerType === 'mouse' || e.target.closest('button,a,input,textarea,summary')) return;
        gesture = {x:e.clientX, y:e.clientY};
      });
      card.addEventListener('pointerup', e => {
        if (!gesture) return;
        const dx=e.clientX-gesture.x, dy=e.clientY-gesture.y;
        gesture=null;
        if (Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.4) this.go(dx<0 ? this.index+1 : Math.max(0,this.index-1));
      });
      card.addEventListener('pointercancel', () => { gesture=null; });
      const dialog=this.$('.modal');
      dialog.addEventListener('click', e => {
        if (e.target !== dialog) return;
        const r=dialog.getBoundingClientRect();
        if (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) this.closeModal();
      });
      dialog.addEventListener('close', () => {
        const target=this.modalOpener;
        this.modalOpener=null;
        if (target?.isConnected && !target.closest('[hidden]')) target.focus({preventScroll:true});
      });
      this.shadowRoot.addEventListener('submit', e => {
        if (e.target.matches('.myth-form')) { e.preventDefault(); this.submitForm(e.target); }
      });
      this.shadowRoot.addEventListener('input', e => {
        if (e.target.matches('textarea[name="claim"]')) this.$('.char-count').textContent=e.target.value.length+' / 240';
      });
    }
    votesFor(id) { return this._transport ? Number(this.remoteVotes[id] || 0) : Number(this.local.votes.includes(id)); }
    votedFor(id) { return (this._transport ? this.remoteVoted : this.local.votes).includes(id); }
    rankFor(id) {
      if (!this._transport || !MYTHS.some(m => this.votesFor(m.id)>0)) return '';
      return 'Vote rank ' + (1 + MYTHS.filter(m => this.votesFor(m.id)>this.votesFor(id)).length);
    }
    renderCard() {
      const m=MYTHS[this.index], voted=this.votedFor(m.id), rank=this.rankFor(m.id);
      this.$('.card-top').innerHTML='<div class="position-box"><span>CARD</span><strong class="big-number">'+String(this.index+1).padStart(2,'0')+'</strong></div>' +
        '<div class="topic-info"><div class="topic">'+esc(m.category)+'</div><div class="read-status"></div>'+'<div class="vote-rank" '+(rank?'':'hidden')+'>'+esc(rank)+'</div>'+'</div>' +
        '<span hidden id="voteHelp">'+(voted?'Remove upvote from':'Upvote')+' this topic as worth exploring</span><button type="button" class="vote" id="voteAction" aria-describedby="voteHelp" data-action="vote" '+(this.pendingVotes.has(m.id)?'disabled ':'')+'aria-pressed="'+voted+'" title="An upvote means worth exploring, not that the myth is true">'+icon('heart')+'<span class="vote-count" id="voteNumber">'+this.votesFor(m.id).toLocaleString()+'</span><span class="vote-word" id="voteWord">'+(voted?'Upvoted':'Upvote')+'</span></button>';
      this.$('.card-face').innerHTML='<div class="myth-heading"><p class="claim-label">THE MYTH</p><h2 class="question" id="active-myth">“'+esc(m.myth)+'”</h2></div>' +
        (m.careNote?'<div class="care-note '+(m.careLevel==='urgent'?'care-urgent':'')+'">'+icon('alert')+'<p><strong>'+(m.careLevel==='urgent'?'Act promptly':'Care note')+'</strong>'+esc(m.careNote)+'</p></div>':'') +
        '<div class="discovery-stage"><figure class="visual-side"><div class="illustration" aria-hidden="true"></div><figcaption><strong>'+esc(m.sceneTitle || m.category)+'</strong><span>'+esc(m.sceneDescription || 'A closer look at the facts.')+'</span></figcaption></figure><section class="answer-panel" aria-label="Discover the answer"><div class="answer-inner"></div></section></div>';
      this.renderAnswer();
      this.$('.deck-position').innerHTML='<b>'+String(this.index+1).padStart(2,'0')+'</b> <span aria-hidden="true">/</span><span class="sr-only">of</span> ' + MYTHS.length + ' myths';
      this.$('[data-action="prev"]').disabled=this.index===0;
      this.$('.deck-controls [data-action="next"]').textContent=this.index===MYTHS.length-1?'Back to first':'Next myth';
    }
    renderAnswer() {
      const m=MYTHS[this.index], inner=this.$('.answer-inner');
      this.$('.illustration').innerHTML=sceneFor(m.id,this.face==='fact');
      if (this.face==='myth') {
        inner.innerHTML='<div class="answer-prompt"><span class="reveal-emblem" aria-hidden="true">'+icon('spark')+'</span><p class="answer-eyebrow">A FRESH PERSPECTIVE</p><h3 class="teaser-title">'+esc(m.hook)+'</h3><p class="reveal-description">One tap to see what the evidence says.</p><button type="button" class="primary" data-action="reveal">Reveal the answer<span class="sparkle-disc">'+icon('spark')+'</span></button><p class="answer-note">A short explanation. Sources included.</p></div>';
      } else {
        const sources=(Array.isArray(m.sources)&&m.sources.length?m.sources:[m.source]).filter(s=>s&&/^https:\/\//.test(s.url));
        inner.innerHTML='<div class="answer-revealed"><p class="fact-stamp">'+icon('check')+'MYTH BUSTED</p><h3 class="fact-title" id="active-answer" tabindex="-1">'+esc(m.factTitle)+'</h3><p class="fact-explanation">'+esc(m.factExplanation)+'</p><details class="answer-details"><summary>'+icon('chat')+'Your next step<span aria-hidden="true">+</span></summary><p>'+esc(m.takeaway)+'</p></details><div class="source-row">'+icon('book')+'<div><span>Read the evidence</span>'+sources.map(s=>'<a href="'+esc(s.url)+'" target="_blank" rel="noopener noreferrer" aria-label="Read the source: '+esc(s.label)+'">'+esc(s.label)+'</a>').join('')+'</div></div><div class="card-actions"><button type="button" class="primary next-discovery" data-action="next">'+(this.index===MYTHS.length-1?'Explore again':'Next myth')+icon('spark')+'</button><button class="back-button" type="button" data-action="back">Hide answer</button></div></div>';
      }
      this.$('.answer-panel').classList.toggle('is-revealed',this.face==='fact');
      this.$('.stack').classList.toggle('card-is-fact',this.face==='fact');
      this.$('.read-status').textContent=this.face==='fact'?'A clearer picture':this.local.seen.includes(m.id)?'Discovered · explore again':'Tap to discover';
      this.$('.myth-card').setAttribute('aria-label',(this.face==='fact'?'Answer to myth':'Myth')+' '+(this.index+1)+' of '+MYTHS.length+': '+m.category);
      this.shadowRoot.querySelectorAll('.rail button').forEach((btn,i)=>{
        btn.setAttribute('aria-current',String(i===this.index));
        btn.classList.toggle('discovered',this.local.seen.includes(MYTHS[i].id));
      });
    }
    updateTabs() {
      const count=this.local.suggestions.length;
      this.$('#tab-mine').hidden=count===0;
      this.$('.mine-count').textContent=String(count);
      if (!count && this.tab==='mine') this.tab='top';
      this.shadowRoot.querySelectorAll('[role="tab"]').forEach(button=>{
        const selected=button.dataset.tab===this.tab;
        button.setAttribute('aria-selected',String(selected));
        button.tabIndex=selected?0:-1;
      });
      this.$('#top-panel').hidden=this.tab!=='top';
      this.$('#mine-panel').hidden=this.tab!=='mine';
      this.$('[data-action="browse"]').hidden=this.tab!=='top';
    }
    selectTab(tab,focus=false) {
      this.tab=tab==='mine'&&this.local.suggestions.length?'mine':'top';
      if (this.tab==='mine') this.renderMine();
      this.updateTabs();
      if (focus) this.$('#tab-'+this.tab).focus({preventScroll:true});
    }
    renderMine() {
      this.$('.mine-content').innerHTML='<div class="mine-intro"><span class="mine-emblem">'+icon('chat')+'</span><h2>Your myths. Your next conversation.</h2><p>Saved on this device. Copy a myth to discuss with your neurologist.</p></div><div class="saved-list">' +
        this.local.suggestions.map(s=>'<article class="saved-item"><span class="saved-label">'+(s.kind==='community'?'Future topic':'For my neurologist')+'</span><p>'+esc(s.claim)+'</p><small>'+(s.delivery==='submitted'?'Submitted for review · Local copy':'Saved locally · Not sent')+'</small><div class="saved-tools"><button type="button" data-action="copy" data-id="'+esc(s.id)+'">'+icon('copy')+'Copy myth</button><button type="button" data-action="delete" data-id="'+esc(s.id)+'">'+icon('trash')+'Delete local copy</button></div></article>').join('') +
        '</div><button class="primary mine-add" type="button" data-action="add">Add another myth '+icon('plus')+'</button>';
    }
    async go(next,forceFocus=false) {
      if (this.busy || !Number.isInteger(next)) return;
      const target=(next+MYTHS.length)%MYTHS.length;
      if (target===this.index) { if(forceFocus)this.$('.myth-card').focus({preventScroll:true}); return; }
      const focusInside=forceFocus||this.$('.myth-card').contains(this.shadowRoot.activeElement);
      const direction=next>this.index?1:-1,card=this.$('.myth-card');
      this.busy=true;
      try {
        await this.animate(card,[{opacity:1,transform:'translateX(0)'},{opacity:0,transform:'translateX('+(-22*direction)+'px)'}],150);
        this.index=target;this.face='myth';this.renderCard();
        await this.animate(card,[{opacity:0,transform:'translateX('+(22*direction)+'px)'},{opacity:1,transform:'translateX(0)'}],210);
        this.announce('Myth '+(this.index+1)+' of ' + MYTHS.length + '. '+MYTHS[this.index].myth);
        if (focusInside) card.focus({preventScroll:true});
        this.dispatchEvent(new CustomEvent('digidr:navigate',{detail:{id:MYTHS[this.index].id,index:this.index},bubbles:true,composed:true}));
      } finally { this.busy=false; }
    }
    reveal() {
      if (this.face==='fact'||this.busy) return;
      const id=MYTHS[this.index].id;
      if (!this.local.seen.includes(id)) { this.local.seen.push(id);this.save(); }
      this.swapFace('fact');
    }
    async swapFace(next) {
      if (this.busy) return;
      this.busy=true;
      const panel=this.$('.answer-panel'), inner=this.$('.answer-inner');
      const focusInside=panel.contains(this.shadowRoot.activeElement);
      try {
        await this.animate(inner,[{transform:'translateY(0)',opacity:1},{transform:'translateY(-7px)',opacity:0}],120);
        this.face=next;this.renderAnswer();
        if (focusInside) (this.$('#active-answer')||this.$('[data-action="reveal"]')).focus({preventScroll:true});
        await this.animate(inner,[{transform:'translateY(10px)',opacity:0},{transform:'translateY(0)',opacity:1}],220);
        if (next==='fact') {
          this.particles(this.$('.fact-stamp'),10);
          this.announce('Myth busted. '+MYTHS[this.index].factTitle);
          this.dispatchEvent(new CustomEvent('digidr:reveal',{detail:{id:MYTHS[this.index].id},bubbles:true,composed:true}));
        }
      } finally { this.busy=false; }
    }
    animate(el,frames,duration) {
      if (!this.isConnected||this.paused||this.reduceMotion.matches||!el.animate) return Promise.resolve();
      const a=el.animate(frames,{duration,easing:'cubic-bezier(.2,.8,.25,1)',fill:'none'});
      this.animations.add(a);
      return a.finished.catch(()=>{}).finally(()=>this.animations.delete(a));
    }
    burstLogo() {
      if (this.paused||this.reduceMotion.matches||this.logoBursting||!this.isConnected) return;
      this.logoBursting=true;
      const letters=Array.from(this.shadowRoot.querySelectorAll('.busters>span'));
      Promise.all(letters.map((letter,i)=>{
        const x=(i-3)*7,y=[-13,5,-18,-6,-16,6,-10][i];
        return this.animate(letter,[{transform:'translate(0,0)'},{transform:'translate('+x+'px,'+y+'px) rotate('+(x/2)+'deg)',offset:.4},{transform:'translate(0,0) rotate(0)'}],850);
      })).finally(()=>{this.logoBursting=false;});
      this.particles(this.$('.busters'),24,true);
    }
    particles(target,count,celebration=false) {
      if (this.paused||this.reduceMotion.matches||!target||!this.isConnected) return;
      const parent=target.closest('.answer-panel')||target.closest('.myth-card')||this.$('.identity');
      const p=parent.getBoundingClientRect(),r=target.getBoundingClientRect();
      for(let i=0;i<count;i++) {
        const dot=document.createElement('i');
        dot.className='burst-particle '+(celebration&&i%5===0?'party-star':'');
        dot.style.setProperty('--particle-color',['#2454ff','#ffda49','#8ba6ff'][i%3]);
        dot.style.left=(r.left-p.left+r.width*.5)+'px';
        dot.style.top=(r.top-p.top+r.height*.5)+'px';
        parent.append(dot);
        const angle=-Math.PI+(i/count)*Math.PI*2,dist=celebration?50+(i%5)*14:22+(i%3)*10;
        this.animate(dot,[{transform:'translate(0,0) scale(.2)',opacity:0},{opacity:1,offset:.15},{transform:'translate('+(Math.cos(angle)*dist)+'px,'+(Math.sin(angle)*dist-18)+'px) rotate('+(i*29)+'deg)',opacity:1,offset:.6},{transform:'translate('+(Math.cos(angle)*dist*1.1)+'px,'+(Math.sin(angle)*dist+22)+'px) rotate('+(i*43)+'deg)',opacity:0}],celebration?1000:600).then(()=>dot.remove());
      }
    }
    applyMotion() {
      const paused=this.paused||this.reduceMotion.matches;
      this.$('.widget').classList.toggle('motion-paused',paused);
      this.$('.widget').dataset.motion=paused?'off':'on';
      const button=this.$('[data-action="motion"]');
      button.innerHTML=icon(paused?'play':'pause')+(paused?'Resume motion':'Pause motion');
      button.setAttribute('aria-pressed',String(paused));
      button.disabled=this.reduceMotion.matches;
      if (this.reduceMotion.matches) button.textContent='Reduced motion on';
      if (paused) this.animations.forEach(a=>{try{a.finish();}catch(_){a.cancel();}});
    }
    async vote(button) {
      const m=MYTHS[this.index];
      if (this.pendingVotes.has(m.id)) return;
      const next=!this.votedFor(m.id);
      this.pendingVotes.add(m.id);button.disabled=true;
      try {
        if (this._transport) {
          const result=await this._transport.vote(m.id,next);
          if (!result || typeof result.voted!=='boolean' || !Number.isSafeInteger(result.votes) || result.votes<0) throw new Error('The vote service returned an invalid result.');
          this.remoteVotes[m.id]=result.votes;
          this.remoteVoted=this.remoteVoted.filter(x=>x!==m.id);
          if (result.voted) this.remoteVoted.push(m.id);
        } else {
          this.local.votes=this.local.votes.filter(x=>x!==m.id);
          if (next) this.local.votes.push(m.id);
          if (!this.save()) this.notify('Vote kept for this visit. Device storage is unavailable.');
        }
        if (MYTHS[this.index].id===m.id) {
          const active=this.$('.vote'),voted=this.votedFor(m.id);
          active.setAttribute('aria-pressed',String(voted));
          this.$('#voteHelp').textContent=(voted?'Remove upvote from':'Upvote')+' this topic as worth exploring';
          active.querySelector('.vote-count').textContent=this.votesFor(m.id).toLocaleString();
          active.querySelector('.vote-word').textContent=voted?'Upvoted':'Upvote';
          const rank=this.$('.vote-rank');
          if(rank){rank.textContent=this.rankFor(m.id);rank.hidden=!rank.textContent;}
          if(next)this.particles(active,6);
        }
        const accepted=this.votedFor(m.id);
        this.announce(accepted?'Upvoted as worth exploring.':'Upvote removed.');
        this.dispatchEvent(new CustomEvent('digidr:vote',{detail:{id:m.id,voted:accepted,mode:this._transport?'live':'local'},bubbles:true,composed:true}));
      } catch (error) { this.notify(error.message||'The vote could not be saved. Please try again.'); }
      finally {
        this.pendingVotes.delete(m.id);
        button.disabled=false;
        if(MYTHS[this.index].id===m.id)this.$('.vote').disabled=false;
      }
    }
    openModal(content) {
      const dialog=this.$('.modal');
      if (!dialog.open) this.modalOpener=this.shadowRoot.activeElement;
      this.$('.modal-inner').innerHTML=content;
      if (!dialog.open) dialog.showModal();
      const focusTarget=this.$('.modal-inner [autofocus]')||this.$('.modal-inner button');
      focusTarget?.focus({preventScroll:true});
    }
    closeModal(restoreFocus=true) { const dialog=this.$('.modal');if(!restoreFocus)this.modalOpener=null;if(dialog.open)dialog.close(); }
    modalHead(title,description='') {
      return '<div class="modal-head"><div><h2 id="modal-title">'+esc(title)+'</h2>'+(description?'<p>'+esc(description)+'</p>':'')+'</div><button class="close" data-action="close" type="button" aria-label="Close dialog">×</button></div>';
    }
    openBrowse() {
      this.openModal(this.modalHead('' + MYTHS.length + ' myths. Choose your discovery.','An editorial selection. Start anywhere.')+
        '<nav class="myth-menu" aria-label="All ' + MYTHS.length + ' brain and nerve health myths">'+MYTHS.map((m,i)=>'<button type="button" data-action="jump" data-index="'+i+'"><span class="menu-number">'+String(i+1).padStart(2,'0')+'</span><span><span class="menu-topic">'+esc(m.category)+'</span><span class="menu-myth">'+esc(m.myth)+'</span></span>'+(this.local.seen.includes(m.id)?'<span class="menu-check" aria-label="Discovered">'+icon('check')+'</span>':'')+'</button>').join('')+'</nav>');
    }
    openForm() {
      this.openModal(this.modalHead('Heard another myth?','Save a claim you would like to understand better.')+
        '<form class="myth-form" data-delivery="'+(this._transport?'live':'local')+'"><label class="field-label" for="myth-claim">The myth I heard</label><textarea id="myth-claim" name="claim" minlength="10" maxlength="240" required placeholder="I’ve heard that stroke only happens to older people." aria-describedby="claim-help" autofocus></textarea><div class="field-meta"><span id="claim-help">Keep it general. Leave out personal health details.</span><span class="char-count">0 / 240</span></div><fieldset><legend class="field-label">Save it for</legend><div class="choices"><label class="choice"><input type="radio" name="kind" value="doctor" checked>My neurologist<small>A conversation at my next visit.</small></label><label class="choice"><input type="radio" name="kind" value="community">A future myth card<small>A topic to consider after review.</small></label></div></fieldset><p class="form-note">'+(this._transport?'Your submission starts private. A future topic may be reviewed for publication without personal details. This is not an urgent care service.':'Saved on this device only. Anyone using this browser profile can see it. Nothing is sent to a doctor or published. You can copy it for your next visit.')+'</p><p class="form-error" role="alert" hidden></p><div class="form-actions"><button type="button" class="text-button" data-action="close">Cancel</button><button type="submit" class="primary">'+(this._transport?'Submit my myth':'Save my myth')+icon('plus')+'</button></div></form>');
    }
    async submitForm(form) {
      if(!form.reportValidity())return;
      const claim=form.elements.claim.value.trim(),kind=form.elements.kind.value==='community'?'community':'doctor';
      if(claim.length<10||claim.length>240){
        const error=form.querySelector('.form-error');
        error.textContent='Use 10 to 240 characters to describe the myth.';
        error.hidden=false;
        return;
      }
      const transport=form.dataset.delivery==='live'?this._transport:null;
      const button=form.querySelector('[type="submit"]');
      if(button.disabled)return;
      button.disabled=true;
      try{
        const result=transport?await transport.submit({claim,context:'',wantsReply:kind==='doctor',consentPublic:kind==='community'}):null;
        if(transport&&(!result?.ticket||typeof result.ticket.id!=='string'||!result.ticket.id.trim()))throw new Error('The submission service did not confirm your myth. Please try again.');
        const entry={id:globalThis.crypto?.randomUUID?.()||('myth-'+Date.now()+'-'+Math.random().toString(36).slice(2,8)),claim,kind,createdAt:new Date().toISOString(),delivery:transport?'submitted':'local',serverId:typeof result?.ticket?.id==='string'?result.ticket.id:null};
        this.local.suggestions.unshift(entry);
        this.local.suggestions=this.local.suggestions.slice(0,100);
        const persisted=this.save();
        this.updateTabs();
        const active=form.isConnected&&this.$('.modal').open&&this.$('.myth-form')===form;
        if(active){
          this.openModal(this.modalHead(transport?'Your myth is submitted.':persisted?'Your myth is saved.':'Saved for this visit.')+
            '<div class="success"><div class="success-icon">'+icon('check')+'</div><p>'+(transport?'Your myth is in the private review queue. It is not published automatically.':persisted?'You’ll find it in Mine. Copy it whenever you’re ready to discuss it with your neurologist. Nothing has been sent or published.':'Device storage is unavailable. Copy your myth before closing this page. Nothing has been sent or published.')+'</p><button class="primary" type="button" data-action="saved">View in Mine '+icon('chat')+'</button></div>');
        }else{
          if(this.tab==='mine')this.renderMine();
          this.notify(transport?'Your myth was submitted for private review.':persisted?'Your myth is saved in Mine.':'Your myth is saved for this visit only.');
        }
        this.dispatchEvent(new CustomEvent('digidr:submission',{detail:{id:entry.id,mode:transport?'live':'local'},bubbles:true,composed:true}));
      }catch(error){
        const message=error.message||'Your myth could not be saved. Please try again.';
        if(form.isConnected&&this.$('.modal').open&&this.$('.myth-form')===form){
          const el=form.querySelector('.form-error');el.textContent=message;el.hidden=false;button.disabled=false;
        }else this.notify(message);
      }
    }
    async copySuggestion(id) {
      const s=this.local.suggestions.find(x=>x.id===id);if(!s)return;
      try { await navigator.clipboard.writeText(s.claim);this.notify('Myth copied.'); }
      catch (_) {
        this.openModal(this.modalHead('Copy your myth','Select the text below and copy it.')+'<textarea class="copy-fallback" readonly aria-label="Saved myth">'+esc(s.claim)+'</textarea>');
        this.$('.copy-fallback').focus();this.$('.copy-fallback').select();
      }
    }
    deleteSuggestion(id) {
      this.local.suggestions=this.local.suggestions.filter(s=>s.id!==id);
      const persisted=this.save();
      this.renderMine();
      this.selectTab(this.local.suggestions.length?'mine':'top',true);
      this.notify(persisted?'Local copy deleted.':'Removed for this visit. Device storage is unavailable.');
    }
    openAbout() {
      this.openModal(this.modalHead('A clearer view of the facts.')+
        '<div class="about-copy"><p><strong>Selected for patient relevance.</strong> These ' + MYTHS.length + ' myths are an editorial selection, not a popularity ranking or a patient survey. Card numbers show their position in the collection.</p><p><strong>Evidence you can open.</strong> Each answer links to a brain and nerve health authority or primary source. This is a patient education draft for clinician review, not a diagnosis or personal treatment plan.</p><p><strong>A vote means worth exploring.</strong> It does not mean that the myth is true. '+(this._transport?'Counts come from the connected service.':'Preview votes begin at zero and reflect only your choices on this device. No community totals are invented.')+'</p><p><strong>Your saved myths.</strong> '+(this._transport?'The connected clinic service handles submissions according to its privacy policy. Deleting a local copy does not delete a submitted server record.':'This preview has no account, analytics or server submission. Votes and saved myths use this browser’s storage. Anyone using the same browser can see them.')+'</p></div>');
    }
    async setTransport(transport) {
      if(!this.initialized)throw new Error('Connect the widget before setting its transport.');
      if(!transport||!['state','vote','submit'].every(k=>typeof transport[k]==='function'))throw new TypeError('Transport requires state(), vote(id, voted), and submit(data).');
      const state=await transport.state();
      if(!state||!state.votes||typeof state.votes!=='object'||Array.isArray(state.votes)||!Array.isArray(state.voted))throw new Error('Invalid state response.');
      const votes={};
      MYTHS.forEach(m=>{
        const n=state.votes[m.id]===undefined?0:state.votes[m.id];
        if(!Number.isSafeInteger(n)||n<0)throw new Error('Invalid vote total.');
        votes[m.id]=n;
      });
      this._transport=transport;
      this.remoteVotes=votes;
      this.remoteVoted=[...new Set(state.voted.filter(id=>ids.has(id)))];
      this.renderCard();
      this.$('.preview-label').textContent='Connected voting · New myth submissions enter private review before publication.';
    }
  }
  customElements.define(TAG,NeurologyMyths);
})();

})();
