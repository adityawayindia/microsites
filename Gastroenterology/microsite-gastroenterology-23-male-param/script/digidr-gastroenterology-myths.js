/* DigiDr Gastroenterology Myth Busters. Original inline SVG and local interactions. */
(() => {
const MYTHS = [
  {
    "id": "ulcers",
    "category": "Stomach ulcers",
    "myth": "Spicy food is the main cause of stomach ulcers.",
    "hook": "The culprit may be a germ or a medicine, not the chilli.",
    "factTitle": "Most peptic ulcers are linked to H. pylori or certain painkillers.",
    "factExplanation": "The most common causes of peptic ulcers are H. pylori infection and nonsteroidal anti-inflammatory drugs, such as ibuprofen or aspirin. Spicy food can aggravate symptoms for some people, but avoiding chilli does not treat the usual underlying causes. A clinician can identify the cause and recommend treatment rather than relying on food restrictions alone.",
    "takeaway": "Discuss persistent upper abdominal pain and your medicines with a clinician. Do not stop prescribed aspirin or other medicines on your own.",
    "source": {
      "label": "NIDDK · Peptic ulcer symptoms and causes",
      "url": "https://www.niddk.nih.gov/health-information/digestive-diseases/peptic-ulcers-stomach-ulcers/symptoms-causes"
    },
    "sources": [
      {
        "label": "NIDDK · Peptic ulcer symptoms and causes",
        "url": "https://www.niddk.nih.gov/health-information/digestive-diseases/peptic-ulcers-stomach-ulcers/symptoms-causes"
      },
      {
        "label": "MedlinePlus · Peptic ulcer",
        "url": "https://medlineplus.gov/pepticulcer.html"
      }
    ],
    "sceneTitle": "There is more behind the burn.",
    "sceneDescription": "A stomach, a gently swaying pepper and a medicine capsule set the scene."
  },
  {
    "id": "reflux",
    "category": "Acidity & reflux",
    "myth": "Frequent acidity is harmless as long as antacids stop the burning.",
    "hook": "Feeling better for a while does not tell the whole story.",
    "factTitle": "Frequent reflux deserves a proper assessment.",
    "factExplanation": "Antacids can ease mild heartburn, but relief does not establish that repeated reflux is harmless. Gastroesophageal reflux disease can sometimes inflame or narrow the food pipe and cause other changes over time. If you need regular antacids or symptoms keep returning, discuss them with a clinician instead of repeatedly treating the burning alone.",
    "takeaway": "Discuss recurring heartburn, difficulty swallowing or frequent antacid use with your clinician. Keep prescribed treatment under review rather than changing it yourself.",
    "source": {
      "label": "NIDDK · Reflux and GERD complications",
      "url": "https://www.niddk.nih.gov/health-information/digestive-diseases/acid-reflux-ger-gerd-adults/definition-facts"
    },
    "sources": [
      {
        "label": "NIDDK · Reflux and GERD complications",
        "url": "https://www.niddk.nih.gov/health-information/digestive-diseases/acid-reflux-ger-gerd-adults/definition-facts"
      },
      {
        "label": "NIDDK · Treatment for reflux and GERD",
        "url": "https://www.niddk.nih.gov/health-information/digestive-diseases/acid-reflux-ger-gerd-adults/treatment"
      },
      {
        "label": "NHS · Chest pain",
        "url": "https://www.nhs.uk/symptoms/chest-pain/"
      }
    ],
    "sceneTitle": "Relief is one part of the picture.",
    "sceneDescription": "A stomach sits beside an antacid bottle and a gently rocking clock.",
    "careLevel": "urgent",
    "careNote": "Sudden chest pain that does not go away, or chest pain with breathlessness, sweating or pain spreading to the arm or jaw: seek emergency help now. Do not assume it is acidity."
  },
  {
    "id": "bleeding",
    "category": "Blood in stool",
    "myth": "Blood in my stool is just piles. I can ignore it.",
    "hook": "A familiar explanation is not a confirmed diagnosis.",
    "factTitle": "Rectal bleeding needs its cause checked.",
    "factExplanation": "Piles and small tears can cause bleeding, but blood in stool can also come from inflammation, ulcers, polyps or cancer. You cannot identify the cause reliably from appearance alone. Even smaller amounts that recur can lead to anaemia. Getting assessed helps distinguish a treatable local problem from something needing further investigation.",
    "takeaway": "Tell your clinician about rectal bleeding, even if you have had piles before. Mention changes in bowel habits and unexplained weight loss.",
    "source": {
      "label": "NIDDK · Gastrointestinal bleeding symptoms and causes",
      "url": "https://www.niddk.nih.gov/health-information/digestive-diseases/gastrointestinal-bleeding/symptoms-causes"
    },
    "sources": [
      {
        "label": "NIDDK · Gastrointestinal bleeding symptoms and causes",
        "url": "https://www.niddk.nih.gov/health-information/digestive-diseases/gastrointestinal-bleeding/symptoms-causes"
      },
      {
        "label": "MedlinePlus · Gastrointestinal bleeding",
        "url": "https://medlineplus.gov/ency/article/003133.htm"
      }
    ],
    "sceneTitle": "Follow the clue. Check the cause.",
    "sceneDescription": "A simplified bowel, a separate blood drop symbol and a clinical assessment sheet.",
    "careLevel": "urgent",
    "careNote": "Heavy bleeding, black tarry stool, vomiting blood, or bleeding with faintness or dizziness: seek emergency medical help now."
  },
  {
    "id": "liver",
    "category": "Fatty liver",
    "myth": "I never drink alcohol, so I cannot have fatty liver.",
    "hook": "Alcohol is only one route to liver disease.",
    "factTitle": "Fatty liver can develop without alcohol use.",
    "factExplanation": "Fat can build up in the liver even in people who drink little or no alcohol. One common form, called MASLD, is linked to factors such as insulin resistance, type 2 diabetes and abnormal blood fats. It may cause few symptoms, and some people develop inflammation or scarring. Not drinking does not rule it out.",
    "takeaway": "Ask whether your metabolic health, test results or family history warrant a liver assessment. Avoid assuming a normal appearance means a healthy liver.",
    "source": {
      "label": "NIDDK · Fatty liver disease and MASLD",
      "url": "https://www.niddk.nih.gov/health-information/liver-disease/nafld-nash/definition-facts"
    },
    "sources": [
      {
        "label": "NIDDK · Fatty liver disease and MASLD",
        "url": "https://www.niddk.nih.gov/health-information/liver-disease/nafld-nash/definition-facts"
      },
      {
        "label": "NIH · Metabolic dysfunction associated steatotic liver disease",
        "url": "https://health.nih.gov/health-topics-a-z/masld"
      }
    ],
    "sceneTitle": "The liver has a metabolic story.",
    "sceneDescription": "A stylized liver and a water glass put liver health in focus."
  },
  /* Other catalogue entries. Remove the surrounding comment to restore this group.
  {
    "id": "screening",
    "category": "Bowel cancer screening",
    "myth": "I only need bowel cancer screening when symptoms appear.",
    "hook": "The best time to find a problem may be before it makes itself known.",
    "factTitle": "Screening looks for problems before symptoms start.",
    "factExplanation": "Early colorectal cancer and precancerous polyps often cause no symptoms. Screening is designed for people who feel well, and some tests can find polyps before they become cancer. The right starting time and test depend on age, family history, other risk factors and local guidance. New symptoms need assessment even outside a screening schedule.",
    "takeaway": "Ask your clinician when screening should start for you and which options fit your situation. Mention relatives with colorectal cancer or significant polyps.",
    "source": {
      "label": "American College of Gastroenterology · Colorectal cancer",
      "url": "https://gi.org/topics/colorectal-cancer/"
    },
    "sources": [
      {
        "label": "American College of Gastroenterology · Colorectal cancer",
        "url": "https://gi.org/topics/colorectal-cancer/"
      },
      {
        "label": "NIDDK · Colonoscopy",
        "url": "https://www.niddk.nih.gov/health-information/diagnostic-tests/colonoscopy"
      }
    ],
    "sceneTitle": "A check before the warning signs.",
    "sceneDescription": "A bowel model, a checkup calendar and a curved examination scope."
  },
  {
    "id": "gluten",
    "category": "Coeliac testing",
    "myth": "Stopping gluten before coeliac tests makes no difference.",
    "hook": "Changing the diet can change the evidence.",
    "factTitle": "Going gluten free can affect coeliac test results.",
    "factExplanation": "The usual blood tests and intestinal biopsy look for changes linked to the immune response to gluten. Removing gluten before testing can reduce those changes and make diagnosis harder. Doctors therefore generally recommend discussing testing before starting a gluten free diet. If you already avoid gluten, your clinician can plan the next steps safely.",
    "takeaway": "Tell your clinician if you have reduced or stopped gluten. Do not start a gluten challenge on your own; agree a testing plan first.",
    "source": {
      "label": "NIDDK · Diagnosis of coeliac disease",
      "url": "https://www.niddk.nih.gov/health-information/digestive-diseases/celiac-disease/diagnosis"
    },
    "sources": [
      {
        "label": "NIDDK · Diagnosis of coeliac disease",
        "url": "https://www.niddk.nih.gov/health-information/digestive-diseases/celiac-disease/diagnosis"
      },
      {
        "label": "AGA GI Patient Center · Coeliac disease",
        "url": "https://patient.gastro.org/celiac-disease/"
      }
    ],
    "sceneTitle": "The diet can change the test.",
    "sceneDescription": "A swaying wheat stem, a bread slice and a laboratory tube.",
    "careLevel": "important",
    "careNote": "Before changing gluten intake for testing, discuss it with your clinician. If you already avoid gluten, tell them rather than restarting it yourself."
  },
  {
    "id": "ibs",
    "category": "IBS & gut signals",
    "myth": "IBS is all in the mind.",
    "hook": "Real symptoms can exist without visible damage on a scan.",
    "factTitle": "IBS is a real disorder of gut and brain interaction.",
    "factExplanation": "Irritable bowel syndrome involves changes in how the gut and brain work together, including bowel movement patterns and sensitivity to pain. Symptoms are real even when tests show no visible damage. Stress can influence symptoms, but that does not make them imaginary. IBS is also different from inflammatory bowel disease and needs an appropriate clinical assessment.",
    "takeaway": "Discuss a symptom pattern and treatment plan with your clinician. New bleeding, unexplained weight loss or other changing symptoms should not simply be labelled IBS.",
    "source": {
      "label": "NIDDK · Irritable bowel syndrome",
      "url": "https://www.niddk.nih.gov/health-information/digestive-diseases/irritable-bowel-syndrome/definition-facts"
    },
    "sources": [
      {
        "label": "NIDDK · Irritable bowel syndrome",
        "url": "https://www.niddk.nih.gov/health-information/digestive-diseases/irritable-bowel-syndrome/definition-facts"
      },
      {
        "label": "CDC · IBS and inflammatory bowel disease",
        "url": "https://www.cdc.gov/inflammatory-bowel-disease/about/myths.html"
      }
    ],
    "sceneTitle": "The gut and brain stay in touch.",
    "sceneDescription": "A simplified brain and bowel connect through two gently moving signal paths."
  },
  {
    "id": "probiotics",
    "category": "Probiotics",
    "myth": "One probiotic can fix every gut problem.",
    "hook": "A big promise can hide a very specific evidence base.",
    "factTitle": "Probiotic benefits depend on the strain and the condition.",
    "factExplanation": "Probiotics are not interchangeable treatments for every digestive symptom. Evidence depends on the particular strain or combination, the condition being treated and the person taking it. Some uses have support; many popular claims do not. A larger number of organisms or a general gut health label does not establish that a product will help your problem.",
    "takeaway": "Ask which specific product and strain have evidence for your condition, what benefit to expect and when to review whether it is helping.",
    "source": {
      "label": "AGA GI Patient Center · Probiotics",
      "url": "https://patient.gastro.org/probiotics/"
    },
    "sources": [
      {
        "label": "AGA GI Patient Center · Probiotics",
        "url": "https://patient.gastro.org/probiotics/"
      },
      {
        "label": "American Gastroenterological Association · Probiotic guideline",
        "url": "https://gastro.org/clinical-guidance/role-of-probiotics-in-the-management-of-gastrointestinal-disorders/"
      },
      {
        "label": "NIH Office of Dietary Supplements · Probiotics",
        "url": "https://ods.od.nih.gov/factsheets/Probiotics-HealthProfessional/"
      }
    ],
    "sceneTitle": "A specific strain. A specific purpose.",
    "sceneDescription": "A probiotic bottle sits beside a bowel model and an evidence review sheet."
  },
  {
    "id": "detox",
    "category": "Cleanses & detox",
    "myth": "A colon cleanse flushes out toxins and resets my gut.",
    "hook": "A clean sounding promise still needs evidence.",
    "factTitle": "Routine detox cleanses have no established gut reset benefit.",
    "factExplanation": "There is insufficient evidence that routine colon cleansing removes harmful toxins or improves health. Cleansing products and procedures can cause harm, including dehydration, and some complications can be serious. A cleanse is not a substitute for finding the cause of digestive symptoms. Prescribed bowel preparation before a colonoscopy is different and serves a specific medical purpose.",
    "takeaway": "Discuss ongoing digestive symptoms rather than treating them with a detox. Follow any bowel preparation specifically prescribed for an examination.",
    "source": {
      "label": "NCCIH · Detoxes and cleanses",
      "url": "https://www.nccih.nih.gov/health/detoxes-and-cleanses-what-you-need-to-know"
    },
    "sources": [
      {
        "label": "NCCIH · Detoxes and cleanses",
        "url": "https://www.nccih.nih.gov/health/detoxes-and-cleanses-what-you-need-to-know"
      },
      {
        "label": "NIDDK · Colonoscopy preparation",
        "url": "https://www.niddk.nih.gov/health-information/diagnostic-tests/colonoscopy"
      }
    ],
    "sceneTitle": "A fresh label is not a reset button.",
    "sceneDescription": "A bowel model, a product bottle with a leaf symbol and a water glass."
  },
  {
    "id": "bowels",
    "category": "Bowel habits",
    "myth": "Missing one day on the toilet means toxins are building up.",
    "hook": "Your bowel does not have to follow a daily deadline.",
    "factTitle": "Healthy bowel patterns are not identical for everyone.",
    "factExplanation": "People have different usual bowel movement patterns, and missing one day does not by itself mean constipation or toxin buildup. Constipation can involve hard or painful stools, difficult passage, a feeling of incomplete emptying or infrequent bowel movements. The pattern and symptoms matter more than hitting a daily target. Persistent changes deserve a discussion with your clinician.",
    "takeaway": "Notice what is normal for you and report persistent changes, painful stools or bleeding. Avoid taking a cleanse just to meet a daily target.",
    "source": {
      "label": "NIDDK · Definition and facts for constipation",
      "url": "https://www.niddk.nih.gov/health-information/digestive-diseases/constipation/definition-facts"
    },
    "sources": [
      {
        "label": "NIDDK · Definition and facts for constipation",
        "url": "https://www.niddk.nih.gov/health-information/digestive-diseases/constipation/definition-facts"
      },
      {
        "label": "NIDDK · Constipation symptoms and causes",
        "url": "https://www.niddk.nih.gov/health-information/digestive-diseases/constipation/symptoms-causes"
      },
      {
        "label": "NCCIH · Detoxes and cleanses",
        "url": "https://www.nccih.nih.gov/health/detoxes-and-cleanses-what-you-need-to-know"
      }
    ],
    "sceneTitle": "A rhythm, not a daily deadline.",
    "sceneDescription": "A bowel model sits beside a calendar and a gently rocking clock."
  },
  {
    "id": "antibiotics",
    "category": "Diarrhoea treatment",
    "myth": "Every bout of diarrhoea needs antibiotics.",
    "hook": "The right treatment starts with the cause.",
    "factTitle": "Antibiotics help selected infections, not every episode.",
    "factExplanation": "Diarrhoea can have several causes, including viral infections that antibiotics do not treat. Some infections may need prescribed medicines, but the decision depends on the cause and the person’s condition. Replacing lost fluids and electrolytes is important. Taking an antibiotic simply because stools are loose can mean using the wrong treatment and delaying proper assessment.",
    "takeaway": "Ask for advice if symptoms are severe or persist. Use oral rehydration as appropriate, and take antibiotics only when prescribed for the current illness.",
    "source": {
      "label": "NIDDK · Treatment of diarrhoea",
      "url": "https://www.niddk.nih.gov/health-information/digestive-diseases/diarrhea/treatment"
    },
    "sources": [
      {
        "label": "NIDDK · Treatment of diarrhoea",
        "url": "https://www.niddk.nih.gov/health-information/digestive-diseases/diarrhea/treatment"
      },
      {
        "label": "NIDDK · Treatment of viral gastroenteritis",
        "url": "https://www.niddk.nih.gov/health-information/digestive-diseases/viral-gastroenteritis/treatment"
      },
      {
        "label": "NIDDK · Viral gastroenteritis symptoms and dehydration",
        "url": "https://www.niddk.nih.gov/health-information/digestive-diseases/viral-gastroenteritis/symptoms-causes"
      }
    ],
    "sceneTitle": "Find the cause. Replace what is lost.",
    "sceneDescription": "A stomach, a tilting capsule and a hydration glass show different parts of care.",
    "careLevel": "important",
    "careNote": "Get prompt medical advice for bloody diarrhoea, severe pain or dehydration. For a baby or young child with diarrhoea, contact a clinician early."
  },
  */
];
const STYLE=":host{\n  display:block;container-type:inline-size;container-name:myth-widget;\n  --myth-wash:color-mix(in srgb, var(--brand-light) 44%, var(--surface));\n  --myth-highlight:color-mix(in srgb, var(--accent) 32%, var(--surface));\n  --myth-accent-wash:color-mix(in srgb, var(--accent) 7%, var(--surface));\n  --myth-accent-border:color-mix(in srgb, var(--accent) 40%, var(--surface));\n  background:var(--bg);color:var(--text);color-scheme:light;font:16px/1.5 system-ui,-apple-system,BlinkMacSystemFont,\"Segoe UI\",sans-serif\n}\n*{box-sizing:border-box}button,input,textarea{font:inherit}button,a,input,textarea,summary{touch-action:manipulation}\nbutton{color:inherit;cursor:pointer;border:0;background:none;font-weight:650}button:disabled{cursor:default;opacity:.45}\nbutton:focus-visible,a:focus-visible,textarea:focus-visible,input:focus-visible,summary:focus-visible,.myth-card:focus-visible{outline:3px solid var(--brand);outline-offset:5px}\nbutton:focus:not(:focus-visible){outline:none}a{color:var(--brand);text-underline-offset:4px}svg{display:block}h1,h2,h3,p{margin:0}figure{margin:0}\nh1,h2,h3,.wordmark,.big-number{font-family:\"Inter\",Arial,sans-serif}\n[hidden]{display:none!important}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}\n.widget{max-width:1560px;margin:auto;padding:44px 38px 24px;isolation:isolate}\n.main-layout{display:grid;grid-template-columns:minmax(0,.7fr) minmax(0,1.3fr);gap:46px;align-items:start}\n.intro{container-type:inline-size;padding-top:10px;min-width:0}\n.eyebrow{font-size:12px;letter-spacing:.14em;font-weight:750;text-transform:uppercase;color:var(--muted)}\n.intro>.eyebrow{margin-bottom:32px;line-height:1.7}\n.identity{display:flex;align-items:center;gap:17px;margin-bottom:40px;position:relative}\n.logo-tile{display:grid;place-items:center;background:var(--myth-highlight);border-radius:28px;width:96px;height:109px;flex-shrink:0;box-shadow:0 5px 0 var(--myth-accent-border);position:relative;overflow:hidden}\n.logo-tile svg{width:92%;height:92%;overflow:hidden}\n.wordmark{font-size:clamp(40px,14.9cqi,83px);font-weight:900;font-variation-settings:\"opsz\" 32;letter-spacing:-.035em;line-height:.94;position:relative;text-align:left;padding:0;flex-shrink:0;overflow:visible}\n.myth-word{color:var(--brand);display:block;line-height:.94}\n.busters{display:inline-flex;position:relative;z-index:0;line-height:1.15}\n.busters:after{content:\"\";position:absolute;bottom:0;left:-3px;right:-7px;height:13px;border-radius:50px;background:var(--myth-highlight);z-index:-1;transform:rotate(-1deg)}\n.busters>span{display:inline-block;transform-origin:50% 70%}\n.wordmark-check{position:absolute;right:9px;top:2px;display:grid;place-items:center;border:2.5px solid var(--brand);background:var(--brand-light);border-radius:11px;width:40px;height:32px;transform:rotate(-6deg)}\n.wordmark-check svg{width:23px;height:23px;stroke-width:3}\n.intro h1{font-size:clamp(42px,12.8cqi,68px);font-weight:850;line-height:1.08;letter-spacing:-.045em;margin-bottom:24px;font-variation-settings:\"opsz\" 32}\n.intro h1 span{display:block;color:var(--brand)}\n.intro-description{font-size:clamp(18px,4.6cqi,22px);line-height:1.65;color:var(--muted);letter-spacing:-.025em}\n.how-to{display:flex;gap:9px;align-items:center;font-size:16px;color:var(--muted);line-height:1.6;margin-top:19px}\n.how-to>span{width:28px;height:28px;border-radius:8px;background:var(--brand-light);display:grid;place-items:center;flex-shrink:0}\n.how-to svg{width:18px;height:18px;stroke:var(--brand)}\n.add-section{background:var(--myth-accent-wash);border:1px solid var(--myth-accent-border);border-radius:24px;padding:23px;margin-top:46px}\n.add-heading{display:flex;gap:15px;align-items:center}\n.question-tile{display:grid;place-items:center;flex-shrink:0;width:53px;height:57px;border-radius:18px;background:var(--myth-highlight);color:var(--brand-dark);font-family:\"Inter\",sans-serif;font-size:37px;transform:rotate(-7deg)}\n.add-copy{min-width:0}.add-copy .eyebrow{color:var(--brand-dark);font-size:11px;letter-spacing:.11em;margin-bottom:6px;line-height:1.5}\n.add-copy h2{font-size:clamp(23px,6.4cqi,29px);font-weight:760;line-height:1.2;letter-spacing:-.035em}\n.add-description{font-size:16px;line-height:1.65;color:var(--muted);margin:17px 0 21px}\n.add-section>.primary{width:100%}\n.primary{display:inline-flex;align-items:center;justify-content:center;gap:11px;min-height:53px;border-radius:15px;padding:13px 18px;background:var(--accent);color:white;font-size:16px;box-shadow:0 4px 0 var(--accent-dark);transition:transform .15s,background .15s,box-shadow .15s}\n.primary:hover{background:var(--accent-dark);transform:translateY(-1px);box-shadow:0 5px 0 var(--accent-dark)}\n.primary:active{transform:translateY(3px);box-shadow:0 1px 0 var(--accent-dark)}.primary svg{width:21px;height:21px;flex-shrink:0}\n.text-button{padding:9px 0;font-size:14px;display:inline-flex;gap:8px;align-items:center;color:var(--muted);min-height:44px}\n.text-button svg{width:18px;height:18px}.text-button:hover{color:var(--brand)}.motion-control{margin-top:15px}\n.deck{min-width:0;container-type:inline-size}\n.deck-heading{display:flex;justify-content:space-between;align-items:center;gap:14px;padding:0 3px 15px;margin-bottom:20px;border-bottom:1px solid var(--border)}\n.deck-tabs{display:flex;align-items:center;gap:5px}\n.deck-tabs [role=tab]{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:9px 15px;min-height:46px;border-radius:14px;color:var(--muted);font-size:15px;border:2px solid transparent}\n.deck-tabs [role=tab][aria-selected=true]{color:var(--brand);border-color:var(--brand-light);box-shadow:0 2px 0 var(--border);background:var(--surface)}\n.tab-count,.mine-count{min-width:24px;height:24px;padding:1px 6px;display:inline-grid;place-items:center;border-radius:7px;background:var(--brand-light);color:var(--brand);font-size:13px;line-height:1}\n[aria-selected=true] .tab-count,[aria-selected=true] .mine-count{background:var(--brand);color:white}\n.browse{display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:9px 10px;color:var(--brand);font-size:14px;min-height:44px;border:1px solid var(--border);border-radius:12px;white-space:nowrap}\n.browse:hover{background:var(--myth-wash)}.browse svg{width:17px;height:17px}\n.stack{position:relative;padding-bottom:15px;isolation:isolate}\n.stack:before,.stack:after{content:\"\";position:absolute;border:1px solid var(--border);background:var(--brand-light);border-radius:29px;z-index:-1;pointer-events:none}\n.stack:before{inset:18px 12px 0;transform:rotate(1deg)}.stack:after{inset:9px 5px 7px;background:var(--myth-wash);transform:rotate(-.5deg)}\n.myth-card{background:var(--surface);border:1.4px solid var(--border);border-radius:28px;padding:25px;position:relative;box-shadow:0 8px 30px color-mix(in srgb, var(--brand-dark) 3%, transparent);touch-action:pan-y;overflow:hidden;min-width:0}\n.card-top{display:flex;gap:16px;align-items:center;margin-bottom:26px;min-height:51px}\n.position-box{display:grid;align-content:center;line-height:1.2;min-width:38px}\n.position-box>span{font-size:11px;letter-spacing:.09em;color:var(--muted);font-weight:750}\n.big-number{font-size:28px;color:var(--muted);letter-spacing:-.04em;margin-top:4px;font-variant-numeric:tabular-nums}\n.topic-info{border-left:1px solid var(--border);padding-left:16px;min-width:0;flex:1}\n.topic{color:var(--muted);text-transform:uppercase;font-size:12px;letter-spacing:.07em;font-weight:750;line-height:1.45}\n.read-status,.vote-rank{font-size:12px;color:var(--muted);margin-top:5px}\n.vote{display:inline-flex;align-items:center;gap:7px;padding:10px 12px;border:1.4px solid var(--border);border-radius:14px;color:var(--brand);font-size:14px;white-space:nowrap;background:var(--surface);min-height:45px;transition:background .2s,transform .2s}\n.vote svg{width:21px;height:21px}.vote:hover{background:var(--myth-wash);transform:translateY(-1px)}.vote[aria-pressed=true]{background:var(--myth-accent-wash);border-color:var(--myth-accent-border);color:var(--brand-dark)}.vote[aria-pressed=true] svg{fill:var(--myth-highlight);stroke:var(--brand-dark)}.vote-count{font-variant-numeric:tabular-nums}\n.myth-heading{margin-bottom:25px}.claim-label{font-size:12px;color:var(--brand);font-weight:800;letter-spacing:.15em;margin-bottom:11px}\n.question{font-family:\"Inter\",Arial,sans-serif;font-size:clamp(27px,4.2cqi,37px);line-height:1.2;font-weight:760;letter-spacing:-.035em;max-width:100%;text-wrap:pretty;font-variation-settings:\"opsz\" 32;overflow-wrap:break-word}\n.discovery-stage{display:grid;grid-template-columns:minmax(150px,.74fr) minmax(0,1.26fr);gap:16px;align-items:stretch}\n.visual-side{display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:0;border:1px solid var(--border);border-radius:21px;background:var(--myth-wash);padding:16px 10px 22px;position:relative;align-self:stretch}\n.illustration{position:relative;display:block;width:100%;max-width:300px;aspect-ratio:360/340;margin:0;flex:0 0 auto}\n.illustration>svg{display:block;width:100%;height:100%;object-fit:contain}\n.visual-side figcaption{padding:0 10px;margin-top:13px;text-align:center}\n.visual-side figcaption strong{display:block;font-size:16px;color:var(--brand-dark);line-height:1.45;font-weight:750;letter-spacing:-.02em}\n.visual-side figcaption span{display:block;font-size:14px;line-height:1.6;color:var(--muted);margin-top:7px}\n.answer-panel{min-width:0;border:1px solid var(--border);border-radius:21px;background:var(--bg);position:relative;padding:24px 23px;display:flex;flex-direction:column;justify-content:center;overflow:visible}\n.answer-inner{width:100%;min-width:0}.answer-prompt{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;min-height:318px}\n.reveal-emblem{display:grid;place-items:center;width:43px;height:43px;background:var(--myth-highlight);color:var(--brand);border-radius:14px;margin-bottom:18px;transform:rotate(-6deg)}\n.reveal-emblem svg{width:25px;height:25px}.answer-eyebrow{font-size:11px;letter-spacing:.12em;font-weight:750;color:var(--muted);margin-bottom:10px}\n.teaser-title{font-family:\"Inter\",Arial,sans-serif;font-weight:750;font-size:clamp(24px,3.5cqi,30px);line-height:1.23;letter-spacing:-.035em;color:var(--text);margin-bottom:16px}\n.reveal-description{font-size:16px;line-height:1.65;color:var(--muted);margin-bottom:23px}\n.answer-prompt .primary{min-height:52px;font-size:15px;padding:12px 15px;gap:9px;max-width:100%}\n.sparkle-disc{display:grid;place-items:center;border-radius:50%;background:#ffffff29;width:25px;height:25px;flex-shrink:0}\n.sparkle-disc svg{width:19px;height:19px;color:var(--myth-highlight)}\n.answer-note{font-size:12px;color:var(--muted);line-height:1.6;margin-top:17px}\n.card-is-fact .myth-card{border-color:var(--border)}.card-is-fact .question{color:var(--muted)}\n.answer-panel.is-revealed{background:var(--myth-wash);border-color:var(--border);justify-content:flex-start}\n.fact-stamp{display:inline-flex;align-items:center;gap:6px;font-size:11px;letter-spacing:.075em;font-weight:800;background:var(--brand-light);color:var(--brand);border-radius:8px;padding:6px 9px;margin:0 0 14px;transform:rotate(-2deg)}\n.fact-stamp svg{width:17px;height:17px}\n.fact-title{font-size:clamp(24px,3.5cqi,30px);font-weight:770;line-height:1.22;letter-spacing:-.03em;color:var(--brand-dark);margin-bottom:14px;font-variation-settings:\"opsz\" 32}\n.fact-explanation{font-size:16px;line-height:1.7;color:var(--muted);margin-bottom:18px}\n.answer-details{border-top:1px solid var(--border);border-bottom:1px solid var(--border);padding:10px 0;margin-bottom:16px;color:var(--muted)}\n.answer-details summary{display:flex;gap:8px;align-items:center;cursor:pointer;font-size:14px;font-weight:650;list-style:none;line-height:1.5;min-height:24px}\n.answer-details summary::-webkit-details-marker{display:none}.answer-details summary>svg{width:18px;height:18px;flex-shrink:0;color:var(--brand)}\n.answer-details summary>span{font-size:21px;margin-left:auto;font-weight:400;line-height:1}.answer-details[open] summary>span{transform:rotate(45deg)}\n.answer-details>p{font-size:16px;line-height:1.65;margin:13px 0 4px}\n.source-row{display:flex;gap:8px;font-size:12px;color:var(--muted);line-height:1.6;margin-bottom:20px;align-items:flex-start}\n.source-row>svg{width:16px;height:16px;flex-shrink:0;margin-top:2px}\n.source-row>div{min-width:0}.source-row span{display:block;margin-bottom:4px}.source-row a{display:block;font-size:13px;font-weight:600;overflow-wrap:anywhere;margin-bottom:5px}\n.card-actions{display:flex;align-items:center;justify-content:flex-start;flex-wrap:wrap;gap:10px 15px}\n.card-actions .primary{font-size:14px;min-height:47px;padding:10px 14px;gap:8px;border-radius:13px}\n.card-actions .primary svg{width:19px;height:19px}.back-button{font-size:14px;color:var(--muted);padding:9px 0;min-height:44px}\n.care-note{display:flex;gap:10px;align-items:flex-start;border:1px solid var(--myth-accent-border);border-radius:14px;background:var(--myth-accent-wash);color:var(--brand-dark);font-size:14px;line-height:1.6;padding:13px 15px;margin-bottom:20px}\n.care-note>svg{width:20px;height:20px;flex-shrink:0;margin-top:2px}.care-note strong{display:block;font-weight:750;margin-bottom:3px}.care-urgent{background:#fff3ee;border-color:#ecc7b8;color:#863b27}\n.deck-controls{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:16px 4px 0}\n.nav-control{border:1px solid var(--border);background:var(--surface);border-radius:12px;padding:9px 14px;min-height:44px;color:var(--muted);font-size:14px}\n.nav-control:hover:not(:disabled){border-color:var(--brand);color:var(--brand);background:var(--myth-wash)}\n.deck-position{font-size:13px;color:var(--muted);font-variant-numeric:tabular-nums;white-space:nowrap}.deck-position b{font-size:15px;color:var(--text)}\n.rail{display:flex;gap:4px;align-items:center;justify-content:center;padding:10px 2px 0}\n.rail button{flex:1;min-width:0;max-width:48px;height:38px;position:relative;display:grid;place-items:center;font-size:14px;font-weight:650;color:var(--muted);border-radius:8px;padding:4px 0 0}\n.rail button:before{content:\"\";position:absolute;top:0;left:2px;right:2px;height:3px;background:var(--border);border-radius:5px}\n.rail button[aria-current=true]{color:var(--brand);background:var(--myth-wash)}.rail button[aria-current=true]:before,.rail button.discovered:before{background:var(--brand)}\n.rail button:hover{background:var(--myth-wash)}.swipe-hint{font-size:12px;color:var(--muted);text-align:center;margin-top:7px}\n.mine-intro{padding:26px 23px 24px;border:1px solid var(--border);background:var(--myth-wash);border-radius:22px;margin-bottom:17px}\n.mine-emblem{display:grid;place-items:center;width:42px;height:42px;border-radius:13px;background:var(--myth-highlight);color:var(--brand);margin-bottom:18px;transform:rotate(-5deg)}\n.mine-emblem svg{width:24px;height:24px}.mine-intro h2{font-size:29px;font-weight:760;letter-spacing:-.035em;line-height:1.2;margin-bottom:10px}\n.mine-intro p{color:var(--muted);font-size:16px;line-height:1.65}.saved-list{display:grid;gap:13px}\n.saved-item{padding:20px;border:1px solid var(--border);border-radius:18px;background:var(--surface)}\n.saved-label{display:inline-block;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.07em;color:var(--muted);margin-bottom:12px}\n.saved-item p{font-size:19px;line-height:1.5;font-weight:650;letter-spacing:-.02em;overflow-wrap:anywhere}\n.saved-item small{display:block;font-size:12px;line-height:1.6;color:var(--muted);margin-top:11px}\n.saved-tools{display:flex;gap:8px 20px;flex-wrap:wrap;margin-top:13px}\n.saved-tools button{display:inline-flex;align-items:center;gap:7px;color:var(--brand);font-size:14px;min-height:44px;padding:7px 0}\n.saved-tools svg{width:17px;height:17px}.mine-add{margin-top:22px}\n.widget-footer{display:flex;justify-content:space-between;gap:15px;align-items:center;margin-top:32px;padding-top:19px;border-top:1px solid var(--border);font-size:12px;line-height:1.7;color:var(--muted)}\n.widget-footer button{font-size:13px;color:var(--muted);min-height:44px;white-space:nowrap;padding:8px 0}\n.footer-education{display:flex;gap:8px;align-items:center}.footer-education svg{width:17px;height:17px;flex-shrink:0}\n.preview-label{font-size:12px;line-height:1.7;color:var(--muted);margin-top:8px;text-align:center}\n.burst-particle{position:absolute;pointer-events:none;z-index:12;width:7px;height:11px;border-radius:2px;background:var(--particle-color,var(--brand))}\n.party-star{width:16px;height:16px;border-radius:0;clip-path:polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 94%,50% 72%,21% 94%,32% 57%,2% 35%,39% 35%)}\n.toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:var(--text);color:white;border-radius:14px;padding:13px 19px;font-size:14px;line-height:1.6;z-index:100;max-width:min(90vw,520px);box-shadow:0 8px 30px color-mix(in srgb, var(--brand-dark) 15%, transparent);text-align:center}\n.modal{color:var(--text);background:var(--surface);border:1px solid var(--border);border-radius:25px;padding:0;width:min(680px,calc(100vw - 30px));max-height:86vh;max-height:86dvh;box-shadow:0 30px 100px color-mix(in srgb, var(--brand-dark) 19%, transparent);overflow:auto}\n.modal::backdrop{background:color-mix(in srgb, var(--brand-dark) 40%, transparent);backdrop-filter:blur(5px)}.modal-inner{padding:29px}\n.modal-head{display:flex;gap:20px;justify-content:space-between;align-items:flex-start;margin-bottom:24px}\n.modal h2{font-size:31px;font-weight:760;letter-spacing:-.04em;line-height:1.18}\n.modal-head p{font-size:16px;line-height:1.6;color:var(--muted);margin-top:10px}\n.close{background:var(--myth-wash);min-width:44px;min-height:44px;display:grid;place-items:center;border-radius:50%;color:var(--muted);font-size:25px;line-height:1}\n.myth-menu{display:grid;gap:10px}\n.myth-menu button{text-align:left;display:flex;align-items:center;gap:14px;padding:16px;border:1px solid var(--border);border-radius:15px;line-height:1.45;background:var(--surface)}\n.myth-menu button:hover{background:var(--myth-wash);border-color:var(--brand)}.menu-number{color:var(--brand);font-size:16px;min-width:27px;align-self:flex-start;margin-top:2px}\n.menu-topic{font-size:11px;text-transform:uppercase;color:var(--muted);letter-spacing:.08em;display:block;margin-bottom:5px}\n.menu-myth{font-size:16px;font-weight:650;display:block}.menu-check{margin-left:auto;color:var(--brand);flex-shrink:0}.menu-check svg{width:18px;height:18px}\n.field-label{display:block;font-size:16px;font-weight:650;margin-bottom:10px}\ntextarea{width:100%;resize:vertical;min-height:135px;padding:15px;border:1.5px solid var(--border);border-radius:15px;font-size:16px;color:var(--text);background:var(--bg);line-height:1.65}\ntextarea::placeholder{color:var(--muted)}.field-meta{display:flex;justify-content:space-between;gap:16px;margin:8px 1px 22px;font-size:12px;line-height:1.6;color:var(--muted)}.char-count{white-space:nowrap}\nfieldset{border:0;padding:0;margin:0}.choices{display:grid;grid-template-columns:1fr 1fr;gap:11px;margin-bottom:21px}\n.choice{position:relative;border:1px solid var(--border);border-radius:15px;padding:14px 13px 14px 38px;cursor:pointer;font-size:15px}\n.choice input{position:absolute;left:13px;top:19px;accent-color:var(--brand)}\n.choice:has(input:checked){background:var(--myth-wash);border-color:var(--brand)}.choice small{font-size:12px;display:block;color:var(--muted);margin-top:6px;line-height:1.6}\n.form-note{font-size:14px;line-height:1.65;padding:14px 16px;background:var(--myth-wash);border-radius:14px;color:var(--muted);margin-bottom:22px}\n.form-actions{display:flex;align-items:center;justify-content:space-between;gap:12px}.form-error{font-size:14px;color:#8e3434;margin-bottom:15px;line-height:1.6}\n.success{padding:3px 0 4px;text-align:center}.success-icon{margin:0 auto 22px;width:69px;height:69px;border-radius:23px;background:var(--myth-highlight);display:grid;place-items:center;color:var(--brand);transform:rotate(-5deg)}\n.success-icon svg{width:34px;height:34px}.success p{color:var(--muted);line-height:1.7;font-size:16px}.success .primary{margin-top:24px}\n.about-copy p{font-size:16px;line-height:1.75;color:var(--muted);margin-bottom:18px}.about-copy strong{color:var(--text)}.about-copy p:last-child{margin-bottom:0}\n.motion-paused *,.motion-paused *:before,.motion-paused *:after{animation-play-state:paused!important;transition:none!important}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}\n\n/* Responsive refinements. Container queries follow the microsite slot, not the viewport. */\n@container myth-widget (max-width:1200px){\n  .widget{padding:33px 27px 22px}.main-layout{grid-template-columns:minmax(0,.67fr) minmax(0,1.33fr);gap:30px}\n  .identity{gap:12px;margin-bottom:32px}.logo-tile{width:73px;height:86px;border-radius:23px}.wordmark{font-size:clamp(39px,14.9cqi,74px)}\n  .wordmark-check{width:32px;height:27px;border-radius:9px;right:6px;top:1px}.wordmark-check svg{width:20px;height:20px}\n  .intro>.eyebrow{font-size:11px;letter-spacing:.11em;margin-bottom:26px}.intro h1{font-size:clamp(38px,12.6cqi,62px)}\n  .intro-description{font-size:18px}.add-section{padding:20px;margin-top:36px}.add-heading{gap:12px}\n  .question-tile{width:46px;height:51px;border-radius:16px;font-size:34px}.add-copy h2{font-size:24px}.add-copy .eyebrow{font-size:10px}\n  .myth-card{padding:22px 20px}.discovery-stage{grid-template-columns:minmax(140px,.72fr) minmax(0,1.28fr);gap:14px}\n  .answer-panel{padding:22px 18px}.answer-prompt{min-height:305px}.visual-side{padding:12px 6px 20px}\n  .visual-side figcaption{padding:0 6px}.question{font-size:30px}.teaser-title{font-size:26px}.fact-title{font-size:27px}\n  .answer-prompt .primary{font-size:14px;padding:12px;gap:7px}.card-top{gap:13px}.topic-info{padding-left:13px}\n}\n@container myth-widget (max-width:940px){\n  .widget{padding:29px 25px 22px}.main-layout{display:flex;flex-direction:column;gap:0}.intro{display:contents}\n  .intro>.eyebrow{order:0;margin-bottom:22px;font-size:12px}.identity{order:1;gap:16px;margin-bottom:28px;align-self:flex-start}\n  .logo-tile{width:82px;height:94px;border-radius:25px}.wordmark{font-size:clamp(45px,8.7cqi,68px)}.wordmark-check{width:38px;height:31px}\n  .intro h1{order:2;font-size:clamp(41px,7cqi,58px);margin-bottom:17px}.intro h1 span{display:block}.desktop-break{display:none}\n  .intro-description{order:3;font-size:18px;line-height:1.65}.intro-description br{display:none}\n  .how-to{order:4;margin-top:17px;margin-bottom:28px}\n  .deck{order:5;width:100%;container-type:inline-size}.deck-heading{margin-bottom:18px}.myth-card{padding:26px}\n  .discovery-stage{grid-template-columns:minmax(185px,.76fr) minmax(0,1.24fr);gap:17px}.question{font-size:34px}\n  .visual-side{padding:20px 10px}.answer-panel{padding:25px}.answer-prompt{min-height:315px}\n  .answer-prompt .primary{font-size:16px;padding:13px 17px;gap:10px}.fact-title{font-size:29px}.teaser-title{font-size:29px}\n  .add-section{order:6;margin-top:32px;width:100%;padding:24px;display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:25px;align-items:center}\n  .add-heading{grid-column:1;grid-row:1}.add-description{grid-column:1;grid-row:2;margin:13px 0 0}\n  .add-section>.primary{grid-column:2;grid-row:1/3;width:auto;min-width:180px}\n  .add-copy h2{font-size:27px}.add-copy .eyebrow{font-size:11px}.question-tile{width:52px;height:57px;font-size:37px}\n  .motion-control{order:7;margin-top:13px;align-self:flex-start}\n}\n@container myth-widget (max-width:600px){\n  .widget{padding:24px 18px 19px}.identity{gap:12px;margin-bottom:25px}.logo-tile{width:68px;height:78px;border-radius:22px}\n  .wordmark{font-size:clamp(40px,10.7cqi,58px)}.wordmark-check{width:31px;height:26px;border-radius:9px;border-width:2px;right:5px}\n  .wordmark-check svg{width:19px;height:19px}.busters:after{height:10px;bottom:-1px}.intro>.eyebrow{font-size:11px;letter-spacing:.1em;line-height:1.7;margin-bottom:21px}\n  .intro h1{font-size:clamp(38px,8.8cqi,48px);margin-bottom:15px}.intro-description{font-size:16px}.how-to{font-size:16px;margin-bottom:25px}\n  .deck-heading{gap:8px;padding-bottom:13px;margin-bottom:17px}.deck-tabs{gap:1px}.deck-tabs [role=tab]{font-size:14px;padding:8px 10px;gap:6px}\n  .browse{font-size:14px;gap:6px;padding:8px}.browse svg{width:16px;height:16px}.tab-count,.mine-count{min-width:21px;height:22px;font-size:12px;padding:1px 5px}\n  .myth-card{padding:21px 18px;border-radius:24px}.card-top{gap:11px;margin-bottom:23px}.position-box{min-width:31px}.position-box>span{font-size:10px}\n  .topic-info{padding-left:11px}.topic{font-size:11px;letter-spacing:.04em}.read-status{font-size:12px}.vote{padding:9px 10px;gap:6px;min-height:44px}.vote-word{display:none}\n  .question{font-size:28px;letter-spacing:-.035em;line-height:1.22}.myth-heading{margin-bottom:20px}\n  .discovery-stage{grid-template-columns:1fr;gap:15px}.visual-side{flex-direction:row;justify-content:flex-start;gap:11px;padding:13px 14px;border-radius:18px;min-height:140px}\n  .illustration{width:122px;max-width:122px;flex:0 0 122px}.visual-side figcaption{text-align:left;margin:0;padding:0;min-width:0}\n  .visual-side figcaption strong{font-size:15px}.visual-side figcaption span{font-size:13px;line-height:1.6;margin-top:6px}\n  .answer-panel{padding:24px 21px;border-radius:18px}.answer-prompt{min-height:0}.reveal-emblem{width:37px;height:37px;border-radius:12px;margin-bottom:17px}\n  .reveal-emblem svg{width:23px;height:23px}.teaser-title{font-size:26px;line-height:1.23}.fact-title{font-size:27px;line-height:1.23}\n  .reveal-description{font-size:16px;margin-bottom:21px}.answer-prompt .primary{width:100%;font-size:16px;min-height:53px;padding:13px 15px}\n  .answer-note{font-size:12px}.fact-explanation{font-size:16px;line-height:1.7}.source-row a{font-size:13px}\n  .card-actions{gap:9px 15px}.card-actions .primary{font-size:14px}.back-button{font-size:14px}\n  .care-note{font-size:14px;padding:13px;margin-bottom:18px;gap:9px}\n  .deck-controls{padding:16px 2px 0;gap:8px}.nav-control{font-size:14px;padding:9px 11px}.deck-position{font-size:12px}.deck-position b{font-size:14px}\n  .rail{gap:2px;padding-top:10px}.rail button{font-size:14px;height:36px}.swipe-hint{font-size:12px}\n  .add-section{display:block;padding:22px 20px;margin-top:29px}.add-description{margin:16px 0 20px}.add-section>.primary{width:100%}\n  .add-copy h2{font-size:26px}.motion-control{font-size:14px;margin-top:13px}\n  .widget-footer{flex-direction:column;align-items:flex-start;gap:0;margin-top:18px;font-size:12px;padding-top:17px}\n  .preview-label{text-align:left;margin-top:5px;font-size:12px}\n  .modal-inner{padding:24px 20px}.modal h2{font-size:28px}.modal-head{gap:13px}.modal-head p{font-size:16px}.close{min-width:42px;min-height:42px}\n  .choices{grid-template-columns:1fr}.field-meta{gap:10px}.myth-menu button{padding:14px 12px;gap:11px}.menu-myth{font-size:16px}\n  .mine-intro{padding:23px 20px}.mine-intro h2{font-size:28px}.saved-item{padding:18px}.saved-item p{font-size:18px}\n}\n@container myth-widget (max-width:370px){\n  .widget{padding:22px 13px 18px}.intro>.eyebrow{font-size:10px}.logo-tile{width:59px;height:69px;border-radius:20px}\n  .identity{gap:10px}.wordmark{font-size:38px}.intro h1{font-size:36px}.deck-tabs [role=tab]{padding:8px;font-size:14px}.browse{font-size:14px;padding:8px 7px}\n  .myth-card{padding:20px 15px}.question{font-size:26px}.visual-side{gap:8px;padding:11px}\n  .illustration{width:100px;max-width:100px;flex-basis:100px}.visual-side figcaption strong{font-size:14px}.visual-side figcaption span{font-size:12px}\n  .answer-panel{padding:22px 18px}.teaser-title,.fact-title{font-size:25px}.answer-prompt .primary{font-size:15px}\n  .card-top{gap:9px}.topic-info{padding-left:9px}.topic{font-size:10px}.read-status{font-size:11px}.vote{padding:9px}\n  .rail button{font-size:14px}.add-copy h2{font-size:24px}.question-tile{width:47px;height:52px}\n}\n";
/** DigiDr Gastroenterology — original, gently animated educational SVG.
 * These are illustrative metaphors, not diagnostic images or anatomical measurements.
 * No external resources, raster images, automatic audio or flashing effects.
 */
const GUT = Object.freeze({ink:'var(--brand-dark)',blue:'var(--brand)',yellow:'var(--accent)',ice:'var(--myth-wash)',powder:'var(--brand-light)',white:'var(--surface)',line:'var(--border)',pink:'#f7d5dc',rose:'#d9798d',mint:'#d8ece7'});
let gutSerial=0;
const gx=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const gp=(d,fill='none',stroke=GUT.ink,extra='')=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const gc=(x,y,r,fill=GUT.white,stroke=GUT.ink,extra='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="4" ${extra}/>`;
const ge=(x,y,rx,ry,fill=GUT.white,stroke=GUT.ink,extra='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="4" ${extra}/>`;
const gr=(x,y,w,h,rx,fill=GUT.white,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${GUT.ink}" stroke-width="4" ${extra}/>`;
const gg=(x,y,s,body,angle=0)=>`<g transform="translate(${x} ${y}) rotate(${angle}) scale(${s})">${body}</g>`;
const gm=(cls,body)=>`<g class="${cls}">${body}</g>`;
const gd=(x,y,r,color=GUT.yellow)=>gc(x,y,r,color,'none');
const gstar=(x,y,s=1,color=GUT.blue)=>gg(x,y,s,gp('M0-9L3-3L9 0L3 3L0 9L-3 3L-9 0L-3-3Z',GUT.white,color));

function gutBackdrop(revealed){
  return gc(180,171,129,GUT.ice,'none')+gp('M48 302H313','none',GUT.line)+gd(47,108,7)+gd(302,79,4.5)+gd(310,267,3.5)+gstar(52,267,.65,GUT.powder)+(revealed?gstar(293,120,.7,GUT.blue):'');
}
function stomach(x=57,y=58,s=1){
  return gg(x,y,s,
    gp('M93 8H123V51C123 68 132 81 150 83C173 87 184 110 182 137C178 181 139 215 98 211C74 209 60 196 45 179C35 168 23 163 9 170L0 143C21 132 44 131 65 143C88 158 105 154 108 136C113 114 80 105 83 78Z',GUT.white)+
    gp('M107 21V55C107 77 116 91 141 98C161 104 168 119 161 141','none',GUT.blue)+
    gp('M148 166C130 192 102 197 81 183','none',GUT.powder)+
    gp('M15 150L21 163M30 146L37 164','none',GUT.blue)
  );
}
function bowel(x=63,y=74,s=1){
  return gg(x,y,s,
    gp('M45 14H158C183 14 198 29 198 54V145C198 167 185 180 165 180H145V199H117V154H155C165 154 171 148 171 139V57C171 47 165 41 156 41H48C39 41 33 47 33 57V143C33 154 42 160 53 160H77V187H49C23 187 6 171 6 145V54C6 29 21 14 45 14Z',GUT.white)+
    gp('M23 42L35 48M18 69H32M18 98H32M18 127H32M23 151L36 146M49 174V160M58 15V40M91 15V40M124 15V40M157 15V40M176 41L188 34M173 70H195M173 99H195M173 128H195M169 155L184 164M145 156V179','none',GUT.powder)+
    gp('M64 69H135Q152 69 152 84Q152 98 134 98H78Q60 98 60 112Q60 126 80 126H129Q145 126 145 139','none',GUT.blue)+
    gp('M62 69Q48 69 48 83Q48 97 65 97M80 126Q66 126 66 142Q66 153 85 153H100','none',GUT.blue)
  );
}
function clipboard(x,y,s=.8,mark='check'){
  return gg(x,y,s,gr(0,0,84,113,12)+gr(23,-8,38,18,5,GUT.blue)+
    gp('M17 67H66M17 81H57M17 95H64','none',GUT.powder)+
    (mark==='cross'?gp('M42 24V50M29 37H55','none',GUT.blue):gc(42,36,18,GUT.yellow,'none')+gp('M32 36L39 43L53 28','none',GUT.blue))
  );
}
function calendar(x,y,s=.85,marked=false){
  return gg(x,y,s,gr(0,0,108,108,14)+gp('M0 31H108','none',GUT.blue)+gp('M29-8V12M79-8V12','none',GUT.blue)+
    [22,47,72].map(cx=>[51,75].map(cy=>gd(cx,cy,4,GUT.powder)).join('')).join('')+
    (marked?gc(80,83,17,GUT.yellow,'none')+gp('M72 82L78 88L90 75','none',GUT.blue):gp('M19 95H87','none',GUT.powder))
  );
}
function capsule(x,y,s=1,angle=-25){
  return gg(x,y,s,gm('gut-rock',gr(0,0,37,79,18,GUT.white)+gp('M1 38H36V60Q35 78 18 78Q1 78 1 60Z',GUT.blue)+gp('M10 14V27','none',GUT.powder)),angle);
}
function bottle(x,y,s=1,label='dots'){
  return gg(x,y,s,gm('gut-sway',gr(2,24,70,104,15)+gr(0,0,74,29,9,GUT.blue)+gp('M15 8V20M29 8V20M44 8V20M59 8V20','none',GUT.white)+gr(11,56,52,44,8,GUT.ice)+
    (label==='leaf'?gp('M23 88C17 65 45 66 52 64C51 83 42 98 23 88ZM24 88L44 73','none',GUT.blue):label==='rx'?gp('M24 90V68H34Q48 69 39 80H24M35 81L48 94M38 94L49 81','none',GUT.blue):gd(25,73,4,GUT.blue)+gd(46,79,4,GUT.blue)+gd(31,89,3,GUT.blue))+
    gp('M15 39V47','none',GUT.powder))
  );
}
function waterGlass(x,y,s=1){
  return gg(x,y,s,gp('M3 0H68L59 100Q36 108 12 100Z',GUT.white)+gp('M8 42Q22 35 38 42Q51 48 64 41L58 97Q36 103 13 97Z',GUT.powder,'none')+
    gp('M3 0H68','none',GUT.ink)+gm('gut-bubble',gc(25,70,4,'none',GUT.blue)+gc(45,87,3,'none',GUT.blue))+gp('M15 13L18 29','none',GUT.powder)
  );
}
function drop(x,y,s=1,color=GUT.rose){
  return gg(x,y,s,gp('M0-24C-8-10-18 1-18 12C-18 37 18 37 18 12C18 1 8-10 0-24Z',color)+gp('M-8 9Q-12 20-4 23','none',GUT.white));
}
function magnifier(x,y,s=1){
  return gg(x,y,s,gm('gut-float',gc(0,0,32,GUT.white,GUT.blue)+gp('M23 24L53 54','none',GUT.ink)+gp('M28 31L49 53','none',GUT.blue)+gp('M-16-13Q-8-22 4-20','none',GUT.powder)));
}
function shield(x,y,s=1){
  return gg(x,y,s,gp('M0-28Q18-22 31-20V6Q29 28 0 44Q-29 28-31 6V-20Q-17-22 0-28Z',GUT.white,GUT.blue)+gp('M-13 5L-3 15L16-7','none',GUT.blue));
}
function wheat(x,y,s=1){
  return gg(x,y,s,gm('gut-sway',gp('M0 105V-4','none',GUT.ink)+
    [-1,1].map(side=>[14,39,64].map(cy=>gp(`M0 ${cy+21}Q${side*30} ${cy+18} ${side*28} ${cy-8}Q${side*7} ${cy-6} 0 ${cy+21}Z`,GUT.yellow)).join('')).join('')+
    gp('M0 18Q-16-1 0-23Q16-1 0 18Z',GUT.yellow)), -6);
}

const GUT_SCENES={
  ulcers:{
    title:'Ulcers need a closer look at their cause',
    description:'A stomach sits beside a gently swaying pepper and medicine capsule. A microbe inside a separate examination bubble appears in the answer. The pepper is not shown causing an ulcer.',
    draw:revealed=>stomach(43,57,.99)+gg(253,176,.93,gm('gut-sway',gp('M2 8C29-6 62 1 55 31C44 64 20 86-12 94C8 75 9 51 2 8Z',GUT.yellow)+gp('M4 9Q-1-5 9-17L21-17M2 8Q27 3 37 12','none',GUT.blue)))+capsule(77,243,.62,62)+
      (revealed?gg(277,97,1,gc(0,0,32,GUT.white,GUT.blue)+gp('M-14 3Q-6-15 8-10Q22-5 8 10Q-1 18-14 3Z',GUT.powder)+gp('M-12-4L-20-10M0-12V-20M11-4L22-8M7 12L12 21M-8 11L-13 19','none',GUT.blue)):gstar(282,98,1))
  },
  reflux:{
    title:'Recurring heartburn deserves attention',
    description:'A stomach with an outlined oesophagus sits beside an antacid bottle and a clock. The answer adds a clinical review symbol rather than presenting symptom relief as proof of safety.',
    draw:revealed=>stomach(45,57,1)+bottle(255,165,.7,'dots')+gg(276,97,.9,gm('gut-rock',gc(0,0,29,GUT.white)+gp('M0-16V1L12 9','none',GUT.blue)+gd(0,1,3,GUT.yellow)))+
      gm('gut-bubble',gc(151,141,5,'none',GUT.blue)+gc(154,121,3,'none',GUT.blue))+
      (revealed?gg(81,261,.68,shield(0,0,1)):gstar(80,261,.8))
  },
  bleeding:{
    title:'Blood in stool needs proper assessment',
    description:'A simplified bowel and a small separate blood-drop symbol sit beside a clinical assessment sheet. The drawing does not diagnose a cause or imply that bleeding always means cancer.',
    draw:revealed=>bowel(48,73,.98)+gg(286,104,1,gc(0,0,31,GUT.white)+drop(0,-2,.64))+clipboard(265,202,.7,revealed?'cross':'check')+
      (revealed?magnifier(92,260,.65):gstar(82,275,.75))
  },
  liver:{
    title:'Liver health involves more than alcohol',
    description:'A stylized liver sits beside a water glass. The answer adds a metabolic assessment meter, representing risk factors beyond alcohol without diagnosing disease from appearance.',
    draw:revealed=>gg(43,99,1.12,gm('gut-breathe',gp('M13 43C37 8 86-5 141 5C169 10 193 27 207 48C190 57 172 72 151 96C133 117 116 121 99 108C78 121 45 126 18 107C-3 92-5 65 13 43Z',GUT.white)+gp('M104 10Q111 48 99 108M113 42Q158 31 194 47','none',GUT.blue)+gp('M26 47Q50 24 79 23','none',GUT.powder)))+waterGlass(263,202,.7)+
      (revealed?gg(68,225,.65,gm('gut-float',gr(0,0,66,99,13,GUT.blue)+gr(9,13,48,37,6)+gp('M21 26H44M21 35H37','none',GUT.powder)+gc(33,70,9,GUT.white,'none'))):gstar(77,261,.9))
  },
  screening:{
    title:'Screening can begin before symptoms',
    description:'A bowel model, a checkup calendar and a curved examination scope represent planned colorectal screening. The answer highlights a closer examination without showing an assumed diagnosis.',
    draw:revealed=>bowel(48,79,.94)+calendar(256,164,.67,revealed)+gp('M63 257C16 268 24 196 51 190','none',GUT.blue)+gg(48,182,.65,gr(0,0,29,18,7,GUT.blue)+gd(21,9,3,GUT.yellow))+
      (revealed?magnifier(280,98,.82):gg(280,97,1,gc(0,0,26,GUT.yellow,'none')+gp('M-11 0H11M0-11V11','none',GUT.blue)))
  },
  gluten:{
    title:'Diet changes can affect coeliac testing',
    description:'A wheat stem, a bread slice and a laboratory tube appear together. The answer adds a review checklist to represent planning testing with a clinician, not a self-directed gluten challenge.',
    draw:revealed=>wheat(108,97,1.15)+gg(181,179,1,gm('gut-rock',gp('M0 18C-14 10-7-17 20-18H83C109-16 113 8 99 18V91H0Z',GUT.white)+gp('M10 24C0 14 7-7 25-7H79C96-7 104 13 88 24V80H10Z',GUT.yellow)+gd(36,30,3,GUT.powder)+gd(65,49,3,GUT.powder)+gd(33,65,3,GUT.powder)))+
      gg(250,63,.85,gm('gut-float',gr(0,0,40,18,5,GUT.blue)+gp('M7 18V103Q20 123 33 103V18',GUT.white)+gp('M8 68Q20 62 32 68V101Q21 114 8 101Z',GUT.powder,'none')+gp('M14 36H23M14 50H23','none',GUT.blue)))+
      (revealed?clipboard(43,233,.55):gstar(59,255,.9))
  },
  ibs:{
    title:'The gut and brain communicate',
    description:'A simplified brain and bowel are joined by two gentle signal paths. A clinical checklist appears on reveal. The illustration represents a real gut-brain interaction, not imaginary symptoms.',
    draw:revealed=>bowel(58,131,.83)+gg(95,45,.87,gm('gut-breathe',gp('M59 11C43-4 17 7 19 25C-2 27-9 48 4 63C-5 83 11 99 30 96C39 111 57 108 66 96C78 108 97 109 107 96C131 100 144 81 133 63C146 45 135 27 115 25C113 6 82-4 67 11Z',GUT.white)+gp('M66 13V94M24 27Q47 21 45 44M19 57Q41 45 51 62M32 95Q23 77 45 76M108 28Q82 25 86 47M117 59Q94 47 83 64M106 95Q117 78 92 77','none',GUT.blue)))+
      gm('gut-signal',gp('M67 96Q24 125 43 172M256 177Q285 120 239 96','none',GUT.powder,'stroke-dasharray="4 9"'))+
      (revealed?clipboard(257,183,.64):gstar(282,204,.9))
  },
  probiotics:{
    title:'Probiotics have specific uses',
    description:'A probiotic bottle, a simplified bowel and a research sheet represent a condition-specific choice. Different microbe shapes appear on reveal without showing a universal cure.',
    draw:revealed=>bowel(38,87,.84)+bottle(252,162,.86,'dots')+clipboard(250,54,.61,revealed?'check':'cross')+
      (revealed?gg(151,270,.75,gm('gut-float',gc(-30,0,15,GUT.powder,GUT.blue)+gp('M8-10Q25-21 37-6Q42 7 28 14Q10 20 8-10Z',GUT.yellow,GUT.blue)+gd(-34,-3,2,GUT.blue)+gd(25,1,3,GUT.blue))):capsule(108,261,.55,72))
  },
  detox:{
    title:'A gut does not need a marketed toxin flush',
    description:'A bowel model, a leaf-labelled product bottle and a water glass illustrate a detox claim. The answer adds an evidence-review sheet. No toxins are depicted washing out of the bowel.',
    draw:revealed=>bowel(44,80,.93)+bottle(266,155,.7,'leaf')+waterGlass(76,239,.55)+
      (revealed?clipboard(258,55,.64,'check'):gg(281,95,1,gc(0,0,26,GUT.yellow,'none')+gp('M-8-7Q-1-16 8-8Q13-1 3 5V10M3 17V18','none',GUT.blue)))
  },
  bowels:{
    title:'Bowel habits vary between people',
    description:'A bowel model appears with a calendar and a gently rocking clock. The answer highlights a personal pattern rather than a daily deadline. No toxin buildup is illustrated.',
    draw:revealed=>bowel(41,82,.92)+calendar(255,184,.72,revealed)+gg(279,96,.95,gm('gut-rock',gc(0,0,31,GUT.white)+gp('M0-17V1L13 10','none',GUT.blue)+gd(0,1,3,GUT.yellow)))+
      (revealed?gg(93,278,.7,shield(0,0,.8)):gstar(82,278,.8))
  },
  antibiotics:{
    title:'Diarrhoea treatment depends on its cause',
    description:'A stomach, antibiotic capsule and hydration glass illustrate different parts of care. The answer adds a clinical assessment sheet. The capsule is never shown as a universal cure.',
    draw:revealed=>stomach(43,58,.99)+capsule(269,142,.9,-23)+waterGlass(245,224,.73)+gm('gut-bubble',gc(77,98,7,'none',GUT.blue)+gc(66,121,4,'none',GUT.powder))+
      (revealed?clipboard(47,232,.56,'cross'):gstar(62,266,.85))
  }
};

function sceneFor(id,revealed=false){
  const scene=GUT_SCENES[id]||GUT_SCENES.ulcers;
  const uid=`gut-scene-${++gutSerial}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" class="gastroenterology-art" viewBox="0 0 360 340" role="img" aria-labelledby="${uid}-title ${uid}-desc" focusable="false" data-scene="${gx(id)}" data-state="${revealed?'answer':'myth'}"><title id="${uid}-title">${gx(scene.title)}</title><desc id="${uid}-desc">${gx(scene.description)}</desc>${gutBackdrop(revealed)}${scene.draw(!!revealed)}</svg>`;
}
function logoGut({decorative=true}={}){
  const uid=`gut-logo-${++gutSerial}`;
  const attrs=decorative?'aria-hidden="true"':`role="img" aria-labelledby="${uid}"`;
  return `<svg xmlns="http://www.w3.org/2000/svg" class="gastroenterology-art gastroenterology-logo" viewBox="0 0 100 108" ${attrs} focusable="false">${decorative?'':`<title id="${uid}">A stomach, ready for discovery</title>`}<ellipse class="gut-logo-shadow" cx="50" cy="96" rx="27" ry="4" fill="${GUT.ink}" opacity=".13"/><g class="gut-logo-float">${stomach(15,7,.37)}${gm('gut-bubble',gc(23,31,4,'none',GUT.blue)+gc(29,17,2.5,GUT.white,'none'))}${gstar(78,22,.35,GUT.blue)}</g></svg>`;
}
const sceneCSS=`
.gastroenterology-art{display:block;overflow:visible;isolation:isolate;width:100%;height:auto}
.gastroenterology-art .gut-float,.gastroenterology-art .gut-rock,.gastroenterology-art .gut-sway,.gastroenterology-art .gut-breathe,.gastroenterology-art .gut-bubble,.gastroenterology-art .gut-signal,.gastroenterology-art .gut-logo-float,.gastroenterology-art .gut-logo-shadow{transform-box:fill-box;transform-origin:center}
[data-motion="on"] .gastroenterology-art .gut-float{animation:gut-soft-float 5.8s ease-in-out -1.1s infinite}
[data-motion="on"] .gastroenterology-art .gut-rock{animation:gut-soft-rock 6.3s ease-in-out -1.6s infinite}
[data-motion="on"] .gastroenterology-art .gut-sway{animation:gut-soft-rock 6.7s ease-in-out -.7s infinite;transform-origin:50% 90%}
[data-motion="on"] .gastroenterology-art .gut-breathe{animation:gut-soft-breathe 7.3s ease-in-out -1.3s infinite}
[data-motion="on"] .gastroenterology-art .gut-bubble{animation:gut-bubble-rise 6.4s ease-in-out -1.8s infinite}
[data-motion="on"] .gastroenterology-art .gut-signal{animation:gut-signal-drift 8s linear infinite}
[data-motion="on"] .gastroenterology-art .gut-logo-float{animation:gut-logo-bob 4.5s ease-in-out infinite}
[data-motion="on"] .gastroenterology-art .gut-logo-shadow{animation:gut-logo-shadow 4.5s ease-in-out infinite}
[data-motion="off"] .gastroenterology-art *,.gastroenterology-art[data-motion="off"] *{animation:none!important;transition:none!important}
@keyframes gut-soft-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
@keyframes gut-soft-rock{0%,100%{transform:rotate(-1.6deg)}50%{transform:rotate(1.6deg)}}
@keyframes gut-soft-breathe{0%,100%{transform:scale(1)}50%{transform:scale(1.016)}}
@keyframes gut-bubble-rise{0%,100%{transform:translateY(1px);opacity:.8}50%{transform:translateY(-7px);opacity:1}}
@keyframes gut-signal-drift{from{stroke-dashoffset:0}to{stroke-dashoffset:-26}}
@keyframes gut-logo-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
@keyframes gut-logo-shadow{0%,100%{transform:scaleX(1);opacity:.13}50%{transform:scaleX(.8);opacity:.08}}
@media(prefers-reduced-motion:reduce){.gastroenterology-art *{animation:none!important;transition:none!important}}
`;

const SCENE_CSS=sceneCSS;
/* Build-time constants: MYTHS, STYLE, SCENE_CSS, sceneFor(), logoGut(). */
(() => {
  'use strict';
  const TAG = 'digidr-gastroenterology-myths';
  if (customElements.get(TAG)) return;
  const esc = value => String(value == null ? '' : value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const ids = new Set(MYTHS.map(m => m.id));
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
  // Inter is loaded by the page through the official Google Fonts CDN.

  class GastroenterologyMyths extends HTMLElement {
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
      this.storeKey = 'digidr-gastroenterology-myth-deck:v1:' + (this.getAttribute('storage-key') || 'default');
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
        '<section class="widget" aria-label="DigiDr Gastroenterology Myth Busters">' +
          '<div class="main-layout">' +
            '<div class="intro">' +
              '<p class="eyebrow">The gastroenterology edition <span aria-hidden="true">·</span> By DigiDr</p>' +
              '<div class="identity" aria-label="Myth Busters">' +
                '<div class="logo-tile" aria-hidden="true">' + logoGut() + '</div>' +
                '<button type="button" class="wordmark" data-action="replay" aria-label="Replay the Myth Busters celebration" title="Replay the celebration">' +
                  '<span class="wordmark-check" aria-hidden="true">' + icon('check') + '</span>' +
                  '<span class="myth-word" aria-hidden="true">MYTH</span>' +
                  '<span class="busters" aria-hidden="true">' + 'BUSTERS'.split('').map(x => '<span>' + x + '</span>').join('') + '</span>' +
                '</button>' +
              '</div>' +
              '<h1>' + MYTHS.length + ' gut myths.<span>Big surprises.</span></h1>' +
              '<p class="intro-description">Things you’ve heard.<br> Facts worth seeing clearly.</p>' +
              '<p class="how-to"><span>' + icon('spark') + '</span>Pick a myth. Reveal the answer.</p>' +
              '<section class="add-section" aria-labelledby="add-title">' +
                '<div class="add-heading"><div class="question-tile" aria-hidden="true">?</div><div class="add-copy"><p class="eyebrow">Keep the curiosity going</p><h2 id="add-title">Heard another gut myth?</h2></div></div>' +
                '<p class="add-description">Save something you’ve heard for a better conversation with your gastroenterologist.</p>' +
                '<button class="primary" type="button" data-action="add">Add your myth ' + icon('plus') + '</button>' +
              '</section>' +
              '<button type="button" class="text-button motion-control" data-action="motion"></button>' +
            '</div>' +
            '<section class="deck" aria-label="Explore digestive health myths">' +
              '<div class="deck-heading"><div class="deck-tabs" role="tablist" aria-label="Myth collections">' +
                '<button type="button" role="tab" id="tab-top" aria-controls="top-panel" aria-selected="true" tabindex="0" data-action="tab" data-tab="top">Top <span class="tab-count">' + MYTHS.length + '</span></button>' +
                '<button type="button" role="tab" id="tab-mine" aria-controls="mine-panel" aria-selected="false" tabindex="-1" data-action="tab" data-tab="mine" hidden>Mine <span class="mine-count"></span></button>' +
              '</div><button class="browse" type="button" data-action="browse">' + icon('grid') + 'Show all ' + MYTHS.length + '</button></div>' +
              '<div id="top-panel" role="tabpanel" aria-labelledby="tab-top">' +
                '<div class="stack"><article class="myth-card" tabindex="0" aria-roledescription="slide" aria-label="Myth 1 of ' + MYTHS.length + '"><div class="card-top"></div><div class="card-face"></div></article></div>' +
                '<div class="deck-controls"><button type="button" class="nav-control" data-action="prev">Previous</button><span class="deck-position"></span><button type="button" class="nav-control" data-action="next">Next myth</button></div>' +
                '<nav class="rail" aria-label="Choose a myth">' + MYTHS.map((m,i) => '<button type="button" data-action="jump" data-index="' + i + '" aria-label="Myth ' + (i+1) + ': ' + esc(m.category) + '">' + String(i+1).padStart(2,'0') + '</button>').join('') + '</nav>' +
                '<p class="swipe-hint">Choose any card. Take your time.</p>' +
              '</div>' +
              '<div id="mine-panel" role="tabpanel" aria-labelledby="tab-mine" hidden><div class="mine-content"></div></div>' +
            '</section>' +
          '</div>' +
          '<footer class="widget-footer"><span class="footer-education">' + icon('book') + 'General digestive health education. Content awaits clinician review.</span><button type="button" data-action="about">About these myths</button></footer>' +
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
        '<button type="button" class="vote" data-action="vote" '+(this.pendingVotes.has(m.id)?'disabled ':'')+'aria-pressed="'+voted+'" aria-label="'+(voted?'Remove upvote from':'Upvote')+' this topic as worth exploring" title="An upvote means worth exploring, not that the myth is true">'+icon('heart')+'<span class="vote-count">'+this.votesFor(m.id).toLocaleString()+'</span><span class="vote-word">'+(voted?'Upvoted':'Upvote')+'</span></button>';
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
        inner.innerHTML='<div class="answer-revealed"><p class="fact-stamp">'+icon('check')+'MYTH BUSTED</p><h3 class="fact-title" id="active-answer" tabindex="-1">'+esc(m.factTitle)+'</h3><p class="fact-explanation">'+esc(m.factExplanation)+'</p><details class="answer-details"><summary>'+icon('chat')+'Your next step<span aria-hidden="true">+</span></summary><p>'+esc(m.takeaway)+'</p></details><div class="source-row">'+icon('book')+'<div><span>Read the evidence</span>'+sources.map(s=>'<a data-ga-event="myth_busters_source_click" data-ga-label="'+esc(m.id)+'" href="'+esc(s.url)+'" target="_blank" rel="noopener noreferrer" aria-label="Read the source: '+esc(s.label)+'">'+esc(s.label)+'</a>').join('')+'</div></div><div class="card-actions"><button type="button" class="primary next-discovery" data-action="next">'+(this.index===MYTHS.length-1?'Explore again':'Next myth')+icon('spark')+'</button><button class="back-button" type="button" data-action="back">Hide answer</button></div></div>';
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
      this.$('.mine-content').innerHTML='<div class="mine-intro"><span class="mine-emblem">'+icon('chat')+'</span><h2>Your myths. Your next conversation.</h2><p>Saved on this device. Copy a myth to discuss with your gastroenterologist.</p></div><div class="saved-list">' +
        this.local.suggestions.map(s=>'<article class="saved-item"><span class="saved-label">'+(s.kind==='community'?'Future topic':'For my gastroenterologist')+'</span><p>'+esc(s.claim)+'</p><small>'+(s.delivery==='submitted'?'Submitted for review · Local copy':'Saved locally · Not sent')+'</small><div class="saved-tools"><button type="button" data-action="copy" data-id="'+esc(s.id)+'">'+icon('copy')+'Copy myth</button><button type="button" data-action="delete" data-id="'+esc(s.id)+'">'+icon('trash')+'Delete local copy</button></div></article>').join('') +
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
        dot.style.setProperty('--particle-color',['var(--brand)','var(--accent)','var(--myth-highlight)'][i%3]);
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
          active.setAttribute('aria-label',(voted?'Remove upvote from':'Upvote')+' this topic as worth exploring');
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
      this.openModal(this.modalHead(MYTHS.length + ' myths. Pick your surprise.','An editorial selection. Start anywhere.')+
        '<nav class="myth-menu" aria-label="All ' + MYTHS.length + ' gut myths">'+MYTHS.map((m,i)=>'<button type="button" data-action="jump" data-index="'+i+'"><span class="menu-number">'+String(i+1).padStart(2,'0')+'</span><span><span class="menu-topic">'+esc(m.category)+'</span><span class="menu-myth">'+esc(m.myth)+'</span></span>'+(this.local.seen.includes(m.id)?'<span class="menu-check" aria-label="Discovered">'+icon('check')+'</span>':'')+'</button>').join('')+'</nav>');
    }
    openForm() {
      this.openModal(this.modalHead('Heard another gut myth?','Save a claim you would like to understand better.')+
        '<form class="myth-form" data-delivery="'+(this._transport?'live':'local')+'"><label class="field-label" for="myth-claim">The myth I heard</label><textarea id="myth-claim" name="claim" minlength="10" maxlength="240" required placeholder="I’ve heard that spicy food causes stomach ulcers." aria-describedby="claim-help" autofocus></textarea><div class="field-meta"><span id="claim-help">Keep it general. Leave out personal health details.</span><span class="char-count">0 / 240</span></div><fieldset><legend class="field-label">Save it for</legend><div class="choices"><label class="choice"><input type="radio" name="kind" value="doctor" checked>My gastroenterologist<small>A conversation at my next visit.</small></label><label class="choice"><input type="radio" name="kind" value="community">A future myth card<small>A topic to consider after review.</small></label></div></fieldset><p class="form-note">'+(this._transport?'Your submission starts private. A future topic may be reviewed for publication without personal details. This is not an urgent care service.':'Saved on this device only. Nothing is sent to a doctor or published. You can copy your myth to discuss at your next visit.')+'</p><p class="form-error" role="alert" hidden></p><div class="form-actions"><button type="button" class="text-button" data-action="close">Cancel</button><button type="submit" class="primary">'+(this._transport?'Submit my myth':'Save my myth')+icon('plus')+'</button></div></form>');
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
            '<div class="success"><div class="success-icon">'+icon('check')+'</div><p>'+(transport?'Your myth is in the private review queue. It is not published automatically.':persisted?'You’ll find it in Mine. Copy it whenever you’re ready to discuss it with your gastroenterologist. Nothing has been sent or published.':'Device storage is unavailable. Copy your myth before closing this page. Nothing has been sent or published.')+'</p><button class="primary" type="button" data-action="saved">View in Mine '+icon('chat')+'</button></div>');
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
        '<div class="about-copy"><p><strong>Selected for patient relevance.</strong> These ' + MYTHS.length + ' myths are an editorial selection, not a popularity ranking or a patient survey. Card numbers show their position in the collection.</p><p><strong>Evidence you can open.</strong> Each answer links to a digestive health authority or primary source. This is a patient education draft for clinician review, not a diagnosis or personal treatment plan.</p><p><strong>A vote means worth exploring.</strong> It does not mean that the myth is true. '+(this._transport?'Counts come from the connected service.':'Preview votes begin at zero and reflect only your choices on this device. No community totals are invented.')+'</p><p><strong>Your saved myths.</strong> '+(this._transport?'The connected clinic service handles submissions according to its privacy policy. Deleting a local copy does not delete a submitted server record.':'This preview has no account, analytics or server submission. Votes and saved myths use this browser’s storage. Anyone using the same browser can see them.')+'</p></div>');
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
  customElements.define(TAG,GastroenterologyMyths);
})();

})();
