/* DigiDr Oncology Myth Busters. Original inline SVG and local interactions. */
(() => {


const CATALOGUE=[{"id": "biopsy_spread", "category": "Biopsy and diagnosis", "myth": "A biopsy makes cancer spread.", "hook": "A small tissue sample can answer a big question.", "factTitle": "Cancer spread from a biopsy is extremely rare.", "factExplanation": "A biopsy can provide essential information about whether cancer is present and which treatment may fit. Spread caused by a biopsy is extremely rare, although the risk is not zero and varies with the tumour and procedure. Clinicians choose an appropriate technique and precautions. Fear of spread should be discussed with the team before delaying a recommended biopsy.", "takeaway": "Ask why the biopsy is recommended, which technique is planned, and how its benefits and risks compare with delaying diagnosis.", "sources": [{"label": "ACS and ASCO · Biopsy and cancer spread", "url": "https://www.cancer.org/cancer/latest-news/can-getting-a-biopsy-make-cancer-spread.html"}], "sceneTitle": "A small sample. A closer look.", "sceneDescription": "A sealed specimen container sits beside a microscope, cell symbol and clinical review sheet.", "source": {"label": "ACS and ASCO · Biopsy and cancer spread", "url": "https://www.cancer.org/cancer/latest-news/can-getting-a-biopsy-make-cancer-spread.html"}}, {"id": "cancer_contagious", "category": "Contact and connection", "myth": "Cancer spreads through touch, hugs or shared meals.", "hook": "Connection and kindness still belong in cancer care.", "factTitle": "Everyday contact does not transmit cancer.", "factExplanation": "You cannot catch cancer through touch, hugs, shared meals or being near someone with cancer. Some infections, such as HPV or hepatitis B or C viruses, can increase the risk of certain cancers, but infection transmission is different from catching cancer itself. Staying connected matters. Follow any infection prevention or treatment safety advice given by the person’s care team.", "takeaway": "Offer company and practical support. If the care team recommends precautions, ask what they are for rather than assuming cancer is contagious.", "sources": [{"label": "American Cancer Society · Cancer and everyday contact", "url": "https://www.cancer.org/cancer/risk-prevention/understanding-cancer-risk/is-cancer-contagious.html"}, {"label": "American Cancer Society · Infections linked to cancer", "url": "https://www.cancer.org/cancer/risk-prevention/infections.html"}], "sceneTitle": "Support can stay close.", "sceneDescription": "Two equally sized person symbols share a conversation above a small heart.", "source": {"label": "American Cancer Society · Cancer and everyday contact", "url": "https://www.cancer.org/cancer/risk-prevention/understanding-cancer-risk/is-cancer-contagious.html"}}, {"id": "sugar_starve", "category": "Food and cancer", "myth": "Cutting out all sugar will starve cancer.", "hook": "Cancer nutrition is more complex than one ingredient.", "factTitle": "Removing sugar is not a cancer treatment.", "factExplanation": "Healthy cells and cancer cells both use glucose, and removing dietary sugar cannot selectively starve cancer. There is no evidence that a sugar free diet treats cancer. Very restrictive eating can make it harder to meet nutritional needs during treatment. Healthy eating still matters, and advice should reflect your treatment, weight changes and other conditions such as diabetes.", "takeaway": "Ask your oncology team or dietitian for a food plan that supports treatment. Avoid severe dietary restrictions or fasting as a self directed cancer treatment.", "sources": [{"label": "Cancer Research UK · Sugar and cancer evidence", "url": "https://news.cancerresearchuk.org/2023/08/16/sugar-and-cancer-what-you-need-to-know/"}], "sceneTitle": "Nutrition deserves an individual plan.", "sceneDescription": "A balanced meal plate sits beside gently swaying sugar cubes and a nutrition review sheet.", "source": {"label": "Cancer Research UK · Sugar and cancer evidence", "url": "https://news.cancerresearchuk.org/2023/08/16/sugar-and-cancer-what-you-need-to-know/"}}, {"id": "herbal_cure", "category": "Natural remedies", "myth": "Natural remedies can cure cancer without medical treatment.", "hook": "A natural label cannot establish a cancer cure.", "factTitle": "Unproven remedies cannot replace cancer treatment.", "factExplanation": "No complementary health approach has been shown to cure cancer. Some approaches may help with symptoms or wellbeing when used appropriately alongside care, but herbs and supplements can cause harm or interfere with cancer medicines. Replacing or delaying recommended treatment with an unproven remedy can be dangerous. Discuss every product and practice with your oncology team.", "takeaway": "Bring a complete list of herbs, supplements and other remedies to your oncology team. Ask about evidence, interactions and safe supportive options.", "sources": [{"label": "NCCIH · Cancer and complementary approaches", "url": "https://www.nccih.nih.gov/health/cancer-and-complementary-health-approaches-what-you-need-to-know"}, {"label": "NCI · Supplements and cancer treatment interactions", "url": "https://www.cancer.gov/about-cancer/treatment/cam/patient/dietary-interactions-pdq"}], "careLevel": "guidance", "careNote": "Do not replace or delay cancer treatment with an unproven remedy. Check herbs and supplements with your oncology team before using them.", "sceneTitle": "Natural products need an evidence check.", "sceneDescription": "A leaf labelled bottle and gently swaying leaf sit beside a clinical review notebook.", "source": {"label": "NCCIH · Cancer and complementary approaches", "url": "https://www.nccih.nih.gov/health/cancer-and-complementary-health-approaches-what-you-need-to-know"}}, {"id": "family_history", "category": "Family history", "myth": "No family history means I cannot get cancer.", "hook": "Your family tree is only part of the picture.", "factTitle": "Cancer can develop without a family history.", "factExplanation": "Most cancers are not caused by a genetic change inherited from a parent. DNA changes can build up during life through ageing, cell division and environmental exposures. A family history can affect risk, but its absence does not rule cancer out. Screening and prevention advice should reflect your age, individual risks and local guidance, alongside attention to new symptoms.", "takeaway": "Discuss screening that fits your age and risks. Get new or persistent symptoms checked even when nobody in your family has had cancer.", "sources": [{"label": "NCI · How cancer related genetic changes arise", "url": "https://www.cancer.gov/about-cancer/causes-prevention/genetics"}], "sceneTitle": "A family tree is one part of the picture.", "sceneDescription": "Three neutral person symbols form a family tree beside a magnifier and review sheet.", "source": {"label": "NCI · How cancer related genetic changes arise", "url": "https://www.cancer.gov/about-cancer/causes-prevention/genetics"}}, {"id": "lump_pain", "category": "Lumps and symptoms", "myth": "A painless lump cannot be cancer.", "hook": "Pain is not a reliable test for a lump.", "factTitle": "A painless lump can still need assessment.", "factExplanation": "Many lumps are harmless, but some cancers can begin as a painless lump. Pain, size or how a lump feels cannot reliably identify its cause at home. A new, persistent or growing lump deserves medical assessment, including a new breast or testicular lump. The clinician may recommend examination, imaging or a biopsy depending on the findings.", "takeaway": "Arrange an assessment for a new, persistent or growing lump. Note when you first noticed it and any changes, without waiting for pain to appear.", "sources": [{"label": "NHS · Lumps and when to seek assessment", "url": "https://www.nhs.uk/symptoms/lumps/"}, {"label": "NHS · Possible cancer symptoms", "url": "https://www.nhs.uk/conditions/cancer/"}], "careLevel": "guidance", "careNote": "Arrange medical assessment for a new, persistent or growing lump, including a breast or testicular lump. Do not wait for it to become painful.", "sceneTitle": "A painless lump still deserves assessment.", "sceneDescription": "A simplified tissue cross section sits beside a magnifier and clinical review sheet.", "source": {"label": "NHS · Lumps and when to seek assessment", "url": "https://www.nhs.uk/symptoms/lumps/"}}, {"id": "stage_four", "category": "Advanced cancer", "myth": "Stage 4 cancer means there is nothing doctors can do.", "hook": "Care still has meaningful goals.", "factTitle": "Advanced cancer still has care options.", "factExplanation": "Stage 4 often means cancer has spread to distant parts of the body. Treatment options and outlook vary with the cancer type and the person. Treatment may control growth, relieve symptoms or help someone live longer. Palliative care supports comfort and quality of life alongside cancer treatment or on its own. Care remains available even when cure is unlikely.", "takeaway": "Ask your oncology team about realistic treatment goals, likely benefits and burdens, clinical trials and symptom support. Discuss what matters most to you.", "sources": [{"label": "NCI · Metastatic cancer and treatment goals", "url": "https://www.cancer.gov/types/metastatic-cancer"}, {"label": "NCI · Decisions about advanced cancer care", "url": "https://www.cancer.gov/about-cancer/advanced-cancer/questions"}], "sceneTitle": "Care can continue in many forms.", "sceneDescription": "An open pathway connects a treatment plan, a care symbol and a supportive heart.", "source": {"label": "NCI · Metastatic cancer and treatment goals", "url": "https://www.cancer.gov/types/metastatic-cancer"}}, {"id": "treatment_worse", "category": "Benefits and side effects", "myth": "Cancer treatment always does more harm than the cancer.", "hook": "The balance depends on the person and the treatment.", "factTitle": "Treatment decisions weigh benefits and harms.", "factExplanation": "Cancer treatments can cure some cancers, reduce the chance of recurrence, control growth or ease symptoms. They also carry real risks and side effects, which vary between people and treatments. The right choice depends on the expected benefit, health, cancer type and personal goals. Your team should explain alternatives and help manage side effects as part of shared decision making.", "takeaway": "Ask what the treatment aims to achieve, how likely that benefit is, which side effects matter most, and what your alternatives are.", "sources": [{"label": "NCI · Discussing treatment benefits and risks", "url": "https://www.cancer.gov/about-cancer/treatment/questions"}, {"label": "NCI · Treatment goals and side effects of chemotherapy", "url": "https://www.cancer.gov/about-cancer/treatment/types/chemotherapy"}, {"label": "NCI · Managing cancer treatment side effects", "url": "https://www.cancer.gov/about-cancer/treatment/side-effects"}], "sceneTitle": "Benefits, risks and your priorities matter.", "sceneDescription": "Balanced trays with care and caution symbols sit beside a treatment review sheet.", "source": {"label": "NCI · Discussing treatment benefits and risks", "url": "https://www.cancer.gov/about-cancer/treatment/questions"}}, {"id": "radiation", "category": "Radiotherapy", "myth": "Radiotherapy makes everyone radioactive.", "hook": "The type of radiotherapy makes the difference.", "factTitle": "External beam radiotherapy does not make you radioactive.", "factExplanation": "External beam radiotherapy delivers radiation from a machine and does not make you radioactive afterward. Some internal treatments, including certain implants or radioactive medicines, can require temporary precautions because radiation remains in the body or body fluids. The details depend on the treatment. Follow the specific instructions from your radiation team about contact, travel and daily activities.", "takeaway": "Ask which type of radiotherapy you are receiving and request written safety instructions. Use your team’s individual guidance rather than rules meant for a different treatment.", "sources": [{"label": "Cancer Research UK · External radiotherapy", "url": "https://www.cancerresearchuk.org/about-cancer/treatment/radiotherapy/external/what"}, {"label": "NCI · External, internal and systemic radiation", "url": "https://www.cancer.gov/about-cancer/treatment/types/radiation-therapy"}, {"label": "Cancer Research UK · Internal radiotherapy safety", "url": "https://www.cancerresearchuk.org/about-cancer/treatment/radiotherapy/internal/safety"}], "careLevel": "guidance", "careNote": "Follow your radiation team’s safety instructions. Precautions depend on the treatment type and may differ for close contact with children or pregnant people.", "sceneTitle": "Different treatments. Different precautions.", "sceneDescription": "A simplified external beam machine and empty treatment couch sit beside an individual precautions sheet.", "source": {"label": "Cancer Research UK · External radiotherapy", "url": "https://www.cancerresearchuk.org/about-cancer/treatment/radiotherapy/external/what"}}, {"id": "symptoms_stop", "category": "Treatment plans", "myth": "Once I feel better, I can stop cancer treatment.", "hook": "Feeling better is only one part of treatment review.", "factTitle": "Treatment changes need an oncology review.", "factExplanation": "Feeling better does not show by itself that cancer treatment is complete. Your team uses the treatment goal, examinations and relevant tests to review progress. Stopping or changing treatment without discussing it can reduce its benefit. Plans sometimes need a pause or adjustment for safety or personal priorities, so follow your team’s instructions and report side effects or concerns promptly.", "takeaway": "Ask how treatment completion will be decided. Contact your oncology team about missed doses, side effects or wanting to change treatment, and follow any existing safety instructions.", "sources": [{"label": "American Cancer Society · Following an oral chemotherapy plan", "url": "https://www.cancer.org/cancer/treatment-types/chemotherapy/oral-chemotherapy.html"}, {"label": "NCI · Monitoring and adjusting chemotherapy", "url": "https://www.cancer.gov/about-cancer/treatment/types/chemotherapy"}], "careLevel": "guidance", "careNote": "Do not stop, skip or change treatment on your own. Follow your oncology team’s plan, including any instructions to pause treatment and seek help.", "sceneTitle": "A treatment plan needs a team review.", "sceneDescription": "A calendar sits beside a treatment notebook and care team conversation bubble.", "source": {"label": "American Cancer Society · Following an oral chemotherapy plan", "url": "https://www.cancer.org/cancer/treatment-types/chemotherapy/oral-chemotherapy.html"}}, {"id": "positive_thinking", "category": "Emotional wellbeing", "myth": "A positive attitude alone can beat cancer.", "hook": "You do not have to feel positive every day.", "factTitle": "Cancer outcomes are not a test of positivity.", "factExplanation": "There is no convincing evidence that a positive attitude alone determines whether someone develops or survives cancer. Hope and emotional support can help people cope, but sadness, fear or anger do not mean someone is failing at treatment. Cancer brings many normal emotions. Support from loved ones, counsellors and the care team can make difficult days easier.", "takeaway": "Share how you are feeling and ask for emotional support when needed. You deserve care without pressure to stay upbeat or blame for the outcome.", "sources": [{"label": "NCI · Attitude and cancer evidence", "url": "https://www.cancer.gov/about-cancer/causes-prevention/risk/myths"}, {"label": "NCI · Emotions and cancer", "url": "https://www.cancer.gov/about-cancer/coping/feelings"}], "sceneTitle": "Every emotion deserves support.", "sceneDescription": "A sun and cloud remain together above a supportive heart and care plan.", "source": {"label": "NCI · Attitude and cancer evidence", "url": "https://www.cancer.gov/about-cancer/causes-prevention/risk/myths"}}];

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

const STYLE=":host{\n  display:block;container-type:inline-size;container-name:myth-widget;\n  --blue:var(--brand);--navy:var(--text);--yellow:var(--brand-light);--muted:var(--brand);--line:var(--border);--pale:var(--bg-2);\n  background:#fff;color:var(--navy);color-scheme:light;font:16px/1.5 system-ui,-apple-system,BlinkMacSystemFont,\"Segoe UI\",sans-serif\n}\n*{box-sizing:border-box}button,input,textarea{font:inherit}button,a,input,textarea,summary{touch-action:manipulation}\nbutton{color:inherit;cursor:pointer;border:0;background:none;font-weight:650}button:disabled{cursor:default;opacity:.45}\nbutton:focus-visible,a:focus-visible,textarea:focus-visible,input:focus-visible,summary:focus-visible,.myth-card:focus-visible{outline:3px solid var(--brand);outline-offset:5px}\nbutton:focus:not(:focus-visible){outline:none}a{color:var(--brand);text-underline-offset:4px}svg{display:block}h1,h2,h3,p{margin:0}figure{margin:0}\nh1,h2,h3,.wordmark,.big-number{font-family:var(--font-heading,system-ui),sans-serif}\n[hidden]{display:none!important}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}\n.widget{max-width:1560px;margin:auto;padding:44px 38px 24px;isolation:isolate}\n.main-layout{display:grid;grid-template-columns:minmax(0,.7fr) minmax(0,1.3fr);gap:46px;align-items:start}\n.intro{container-type:inline-size;padding-top:10px;min-width:0}\n.eyebrow{font-size:12px;letter-spacing:.14em;font-weight:750;text-transform:uppercase;color:var(--brand)}\n.intro>.eyebrow{margin-bottom:32px;line-height:1.7}\n.identity{display:flex;align-items:center;gap:17px;margin-bottom:40px;position:relative}\n.logo-tile{display:grid;place-items:center;background:var(--yellow);border-radius:28px;width:96px;height:109px;flex-shrink:0;box-shadow:0 5px 0 #e8bd2c;position:relative;overflow:hidden}\n.logo-tile svg{width:92%;height:92%;overflow:hidden}\n.wordmark{font-size:clamp(40px,14.9cqi,83px);font-weight:900;font-variation-settings:\"opsz\" 32;letter-spacing:-.035em;line-height:.94;position:relative;text-align:left;padding:0;flex-shrink:0;overflow:visible}\n.myth-word{color:var(--blue);display:block;line-height:.94}\n.busters{display:inline-flex;position:relative;z-index:0;line-height:1.15}\n.busters:after{content:\"\";position:absolute;bottom:0;left:-3px;right:-7px;height:13px;border-radius:50px;background:var(--yellow);z-index:-1;transform:rotate(-1deg)}\n.busters>span{display:inline-block;transform-origin:50% 70%}\n.wordmark-check{position:absolute;right:9px;top:2px;display:grid;place-items:center;border:2.5px solid var(--blue);background:var(--bg-2);border-radius:11px;width:40px;height:32px;transform:rotate(-6deg)}\n.wordmark-check svg{width:23px;height:23px;stroke-width:3}\n.intro h1{font-size:clamp(42px,12.8cqi,68px);font-weight:850;line-height:1.08;letter-spacing:-.045em;margin-bottom:24px;font-variation-settings:\"opsz\" 32}\n.intro h1 span{display:block;color:var(--blue)}\n.intro-description{font-size:clamp(18px,4.6cqi,22px);line-height:1.65;color:var(--muted);letter-spacing:-.025em}\n.how-to{display:flex;gap:9px;align-items:center;font-size:16px;color:var(--brand);line-height:1.6;margin-top:19px}\n.how-to>span{width:28px;height:28px;border-radius:8px;background:var(--bg-2);display:grid;place-items:center;flex-shrink:0}\n.how-to svg{width:18px;height:18px;stroke:var(--blue)}\n.add-section{background:var(--bg-2);border:1px solid #f0dc91;border-radius:24px;padding:23px;margin-top:46px}\n.add-heading{display:flex;gap:15px;align-items:center}\n.question-tile{display:grid;place-items:center;flex-shrink:0;width:53px;height:57px;border-radius:18px;background:var(--yellow);color:var(--brand-dark);font-family:var(--font-heading,system-ui),sans-serif;font-size:37px;transform:rotate(-7deg)}\n.add-copy{min-width:0}.add-copy .eyebrow{color:#8c6c1a;font-size:11px;letter-spacing:.11em;margin-bottom:6px;line-height:1.5}\n.add-copy h2{font-size:clamp(23px,6.4cqi,29px);font-weight:760;line-height:1.2;letter-spacing:-.035em}\n.add-description{font-size:16px;line-height:1.65;color:#746342;margin:17px 0 21px}\n.add-section>.primary{width:100%}\n.primary{display:inline-flex;align-items:center;justify-content:center;gap:11px;min-height:53px;border-radius:15px;padding:13px 18px;background:var(--blue);color:white;font-size:16px;box-shadow:0 4px 0 var(--brand);transition:transform .15s,background .15s,box-shadow .15s}\n.primary:hover{background:var(--brand);transform:translateY(-1px);box-shadow:0 5px 0 var(--brand)}\n.primary:active{transform:translateY(3px);box-shadow:0 1px 0 var(--brand)}.primary svg{width:21px;height:21px;flex-shrink:0}\n.text-button{padding:9px 0;font-size:14px;display:inline-flex;gap:8px;align-items:center;color:var(--brand);min-height:44px}\n.text-button svg{width:18px;height:18px}.text-button:hover{color:var(--blue)}.motion-control{margin-top:15px}\n.deck{min-width:0;container-type:inline-size}\n.deck-heading{display:flex;justify-content:space-between;align-items:center;gap:14px;padding:0 3px 15px;margin-bottom:20px;border-bottom:1px solid var(--bg-2)}\n.deck-tabs{display:flex;align-items:center;gap:5px}\n.deck-tabs [role=tab]{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:9px 15px;min-height:46px;border-radius:14px;color:var(--brand);font-size:15px;border:2px solid transparent}\n.deck-tabs [role=tab][aria-selected=true]{color:var(--blue);border-color:var(--bg-2);box-shadow:0 2px 0 var(--bg-2);background:white}\n.tab-count,.mine-count{min-width:24px;height:24px;padding:1px 6px;display:inline-grid;place-items:center;border-radius:7px;background:var(--bg-2);color:var(--brand);font-size:13px;line-height:1}\n[aria-selected=true] .tab-count,[aria-selected=true] .mine-count{background:var(--blue);color:white}\n.browse{display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:9px 10px;color:var(--blue);font-size:14px;min-height:44px;border:1px solid var(--brand-light);border-radius:12px;white-space:nowrap}\n.browse:hover{background:var(--bg-2)}.browse svg{width:17px;height:17px}\n.stack{position:relative;padding-bottom:15px;isolation:isolate}\n.stack:before,.stack:after{content:\"\";position:absolute;border:1px solid var(--bg-2);background:var(--bg-2);border-radius:29px;z-index:-1;pointer-events:none}\n.stack:before{inset:18px 12px 0;transform:rotate(1deg)}.stack:after{inset:9px 5px 7px;background:var(--bg-2);transform:rotate(-.5deg)}\n.myth-card{background:white;border:1.4px solid var(--bg-2);border-radius:28px;padding:25px;position:relative;box-shadow:0 8px 30px #264d9d08;touch-action:pan-y;overflow:hidden;min-width:0}\n.card-top{display:flex;gap:16px;align-items:center;margin-bottom:26px;min-height:51px}\n.position-box{display:grid;align-content:center;line-height:1.2;min-width:38px}\n.position-box>span{font-size:11px;letter-spacing:.09em;color:var(--brand);font-weight:750}\n.big-number{font-size:28px;color:var(--brand);letter-spacing:-.04em;margin-top:4px;font-variant-numeric:tabular-nums}\n.topic-info{border-left:1px solid var(--line);padding-left:16px;min-width:0;flex:1}\n.topic{color:var(--brand);text-transform:uppercase;font-size:12px;letter-spacing:.07em;font-weight:750;line-height:1.45}\n.read-status,.vote-rank{font-size:12px;color:var(--brand);margin-top:5px}\n.vote{display:inline-flex;align-items:center;gap:7px;padding:10px 12px;border:1.4px solid var(--bg-2);border-radius:14px;color:var(--blue);font-size:14px;white-space:nowrap;background:#fff;min-height:45px;transition:background .2s,transform .2s}\n.vote svg{width:21px;height:21px}.vote:hover{background:var(--bg-2);transform:translateY(-1px)}.vote[aria-pressed=true]{background:var(--bg-2);border-color:#dfc569;color:#705913}.vote[aria-pressed=true] svg{fill:var(--yellow);stroke:#705913}.vote-count{font-variant-numeric:tabular-nums}\n.myth-heading{margin-bottom:25px}.claim-label{font-size:12px;color:var(--blue);font-weight:800;letter-spacing:.15em;margin-bottom:11px}\n.question{font-family:var(--font-heading,system-ui),sans-serif;font-size:clamp(27px,4.2cqi,37px);line-height:1.2;font-weight:760;letter-spacing:-.035em;max-width:100%;text-wrap:pretty;font-variation-settings:\"opsz\" 32;overflow-wrap:break-word}\n.discovery-stage{display:grid;grid-template-columns:minmax(150px,.74fr) minmax(0,1.26fr);gap:16px;align-items:stretch}\n.visual-side{display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:0;border:1px solid var(--bg-2);border-radius:21px;background:var(--bg-2);padding:16px 10px 22px;position:relative;align-self:stretch}\n.illustration{position:relative;display:block;width:100%;max-width:300px;aspect-ratio:360/340;margin:0;flex:0 0 auto}\n.illustration>svg{display:block;width:100%;height:100%;object-fit:contain}\n.visual-side figcaption{padding:0 10px;margin-top:13px;text-align:center}\n.visual-side figcaption strong{display:block;font-size:16px;color:var(--brand-dark);line-height:1.45;font-weight:750;letter-spacing:-.02em}\n.visual-side figcaption span{display:block;font-size:14px;line-height:1.6;color:var(--brand);margin-top:7px}\n.answer-panel{min-width:0;border:1px solid var(--border);border-radius:21px;background:var(--bg-2);position:relative;padding:24px 23px;display:flex;flex-direction:column;justify-content:center;overflow:visible}\n.answer-inner{width:100%;min-width:0}.answer-prompt{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;min-height:318px}\n.reveal-emblem{display:grid;place-items:center;width:43px;height:43px;background:#fff0a7;color:var(--blue);border-radius:14px;margin-bottom:18px;transform:rotate(-6deg)}\n.reveal-emblem svg{width:25px;height:25px}.answer-eyebrow{font-size:11px;letter-spacing:.12em;font-weight:750;color:var(--brand);margin-bottom:10px}\n.teaser-title{font-family:var(--font-heading,system-ui),sans-serif;font-weight:750;font-size:clamp(24px,3.5cqi,30px);line-height:1.23;letter-spacing:-.035em;color:var(--brand-dark);margin-bottom:16px}\n.reveal-description{font-size:16px;line-height:1.65;color:var(--brand);margin-bottom:23px}\n.answer-prompt .primary{min-height:52px;font-size:15px;padding:12px 15px;gap:9px;max-width:100%}\n.sparkle-disc{display:grid;place-items:center;border-radius:50%;background:#ffffff29;width:25px;height:25px;flex-shrink:0}\n.sparkle-disc svg{width:19px;height:19px;color:var(--yellow)}\n.answer-note{font-size:12px;color:var(--brand);line-height:1.6;margin-top:17px}\n.card-is-fact .myth-card{border-color:var(--brand-light)}.card-is-fact .question{color:var(--brand)}\n.answer-panel.is-revealed{background:var(--bg-2);border-color:var(--brand-light);justify-content:flex-start}\n.fact-stamp{display:inline-flex;align-items:center;gap:6px;font-size:11px;letter-spacing:.075em;font-weight:800;background:var(--bg-2);color:var(--brand);border-radius:8px;padding:6px 9px;margin:0 0 14px;transform:rotate(-2deg)}\n.fact-stamp svg{width:17px;height:17px}\n.fact-title{font-size:clamp(24px,3.5cqi,30px);font-weight:770;line-height:1.22;letter-spacing:-.03em;color:var(--brand-dark);margin-bottom:14px;font-variation-settings:\"opsz\" 32}\n.fact-explanation{font-size:16px;line-height:1.7;color:var(--brand);margin-bottom:18px}\n.answer-details{border-top:1px solid var(--bg-2);border-bottom:1px solid var(--bg-2);padding:10px 0;margin-bottom:16px;color:var(--brand)}\n.answer-details summary{display:flex;gap:8px;align-items:center;cursor:pointer;font-size:14px;font-weight:650;list-style:none;line-height:1.5;min-height:24px}\n.answer-details summary::-webkit-details-marker{display:none}.answer-details summary>svg{width:18px;height:18px;flex-shrink:0;color:var(--blue)}\n.answer-details summary>span{font-size:21px;margin-left:auto;font-weight:400;line-height:1}.answer-details[open] summary>span{transform:rotate(45deg)}\n.answer-details>p{font-size:16px;line-height:1.65;margin:13px 0 4px}\n.source-row{display:flex;gap:8px;font-size:12px;color:var(--brand);line-height:1.6;margin-bottom:20px;align-items:flex-start}\n.source-row>svg{width:16px;height:16px;flex-shrink:0;margin-top:2px}\n.source-row>div{min-width:0}.source-row span{display:block;margin-bottom:4px}.source-row a{display:block;font-size:13px;font-weight:600;overflow-wrap:anywhere;margin-bottom:5px}\n.card-actions{display:flex;align-items:center;justify-content:flex-start;flex-wrap:wrap;gap:10px 15px}\n.card-actions .primary{font-size:14px;min-height:47px;padding:10px 14px;gap:8px;border-radius:13px}\n.card-actions .primary svg{width:19px;height:19px}.back-button{font-size:14px;color:var(--brand);padding:9px 0;min-height:44px}\n.care-note{display:flex;gap:10px;align-items:flex-start;border:1px solid #eedb9d;border-radius:14px;background:var(--bg-2);color:#67521a;font-size:14px;line-height:1.6;padding:13px 15px;margin-bottom:20px}\n.care-note>svg{width:20px;height:20px;flex-shrink:0;margin-top:2px}.care-note strong{display:block;font-weight:750;margin-bottom:3px}.care-urgent{background:var(--bg-2);border-color:#ecc7b8;color:#863b27}\n.deck-controls{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:16px 4px 0}\n.nav-control{border:1px solid var(--bg-2);background:white;border-radius:12px;padding:9px 14px;min-height:44px;color:var(--brand);font-size:14px}\n.nav-control:hover:not(:disabled){border-color:var(--brand-light);color:var(--blue);background:var(--bg-2)}\n.deck-position{font-size:13px;color:var(--brand);font-variant-numeric:tabular-nums;white-space:nowrap}.deck-position b{font-size:15px;color:var(--navy)}\n.rail{display:flex;gap:4px;align-items:center;justify-content:center;padding:10px 2px 0}\n.rail button{flex:1;min-width:0;max-width:48px;height:38px;position:relative;display:grid;place-items:center;font-size:14px;font-weight:650;color:var(--brand);border-radius:8px;padding:4px 0 0}\n.rail button:before{content:\"\";position:absolute;top:0;left:2px;right:2px;height:3px;background:var(--bg-2);border-radius:5px}\n.rail button[aria-current=true]{color:var(--blue);background:var(--bg-2)}.rail button[aria-current=true]:before,.rail button.discovered:before{background:var(--blue)}\n.rail button:hover{background:var(--bg-2)}.swipe-hint{font-size:12px;color:var(--brand);text-align:center;margin-top:7px}\n.mine-intro{padding:26px 23px 24px;border:1px solid var(--border);background:var(--bg-2);border-radius:22px;margin-bottom:17px}\n.mine-emblem{display:grid;place-items:center;width:42px;height:42px;border-radius:13px;background:#fff0a7;color:var(--blue);margin-bottom:18px;transform:rotate(-5deg)}\n.mine-emblem svg{width:24px;height:24px}.mine-intro h2{font-size:29px;font-weight:760;letter-spacing:-.035em;line-height:1.2;margin-bottom:10px}\n.mine-intro p{color:var(--brand);font-size:16px;line-height:1.65}.saved-list{display:grid;gap:13px}\n.saved-item{padding:20px;border:1px solid var(--bg-2);border-radius:18px;background:#fff}\n.saved-label{display:inline-block;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.07em;color:var(--brand);margin-bottom:12px}\n.saved-item p{font-size:19px;line-height:1.5;font-weight:650;letter-spacing:-.02em;overflow-wrap:anywhere}\n.saved-item small{display:block;font-size:12px;line-height:1.6;color:var(--brand);margin-top:11px}\n.saved-tools{display:flex;gap:8px 20px;flex-wrap:wrap;margin-top:13px}\n.saved-tools button{display:inline-flex;align-items:center;gap:7px;color:var(--blue);font-size:14px;min-height:44px;padding:7px 0}\n.saved-tools svg{width:17px;height:17px}.mine-add{margin-top:22px}\n.widget-footer{display:flex;justify-content:space-between;gap:15px;align-items:center;margin-top:32px;padding-top:19px;border-top:1px solid var(--bg-2);font-size:12px;line-height:1.7;color:var(--brand)}\n.widget-footer button{font-size:13px;color:var(--brand);min-height:44px;white-space:nowrap;padding:8px 0}\n.footer-education{display:flex;gap:8px;align-items:center}.footer-education svg{width:17px;height:17px;flex-shrink:0}\n.preview-label{font-size:12px;line-height:1.7;color:var(--brand);margin-top:8px;text-align:center}\n.burst-particle{position:absolute;pointer-events:none;z-index:12;width:7px;height:11px;border-radius:2px;background:var(--particle-color,var(--brand))}\n.party-star{width:16px;height:16px;border-radius:0;clip-path:polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 94%,50% 72%,21% 94%,32% 57%,2% 35%,39% 35%)}\n.toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:var(--text);color:white;border-radius:14px;padding:13px 19px;font-size:14px;line-height:1.6;z-index:100;max-width:min(90vw,520px);box-shadow:0 8px 30px #14203925;text-align:center}\n.modal{color:var(--navy);background:#fff;border:1px solid var(--line);border-radius:25px;padding:0;width:min(680px,calc(100vw - 30px));max-height:86vh;max-height:86dvh;box-shadow:0 30px 100px #13203930;overflow:auto}\n.modal::backdrop{background:#13254766;backdrop-filter:blur(5px)}.modal-inner{padding:29px}\n.modal-head{display:flex;gap:20px;justify-content:space-between;align-items:flex-start;margin-bottom:24px}\n.modal h2{font-size:31px;font-weight:760;letter-spacing:-.04em;line-height:1.18}\n.modal-head p{font-size:16px;line-height:1.6;color:var(--muted);margin-top:10px}\n.close{background:var(--bg-2);min-width:44px;min-height:44px;display:grid;place-items:center;border-radius:50%;color:var(--brand);font-size:25px;line-height:1}\n.myth-menu{display:grid;gap:10px}\n.myth-menu button{text-align:left;display:flex;align-items:center;gap:14px;padding:16px;border:1px solid var(--bg-2);border-radius:15px;line-height:1.45;background:#fff}\n.myth-menu button:hover{background:var(--bg-2);border-color:var(--brand-light)}.menu-number{color:var(--blue);font-size:16px;min-width:27px;align-self:flex-start;margin-top:2px}\n.menu-topic{font-size:11px;text-transform:uppercase;color:var(--brand);letter-spacing:.08em;display:block;margin-bottom:5px}\n.menu-myth{font-size:16px;font-weight:650;display:block}.menu-check{margin-left:auto;color:var(--blue);flex-shrink:0}.menu-check svg{width:18px;height:18px}\n.field-label{display:block;font-size:16px;font-weight:650;margin-bottom:10px}\ntextarea{width:100%;resize:vertical;min-height:135px;padding:15px;border:1.5px solid var(--brand-light);border-radius:15px;font-size:16px;color:var(--navy);background:var(--bg-2);line-height:1.65}\ntextarea::placeholder{color:var(--brand)}.field-meta{display:flex;justify-content:space-between;gap:16px;margin:8px 1px 22px;font-size:12px;line-height:1.6;color:var(--brand)}.char-count{white-space:nowrap}\nfieldset{border:0;padding:0;margin:0}.choices{display:grid;grid-template-columns:1fr 1fr;gap:11px;margin-bottom:21px}\n.choice{position:relative;border:1px solid var(--bg-2);border-radius:15px;padding:14px 13px 14px 38px;cursor:pointer;font-size:15px}\n.choice input{position:absolute;left:13px;top:19px;accent-color:var(--blue)}\n.choice:has(input:checked){background:var(--bg-2);border-color:var(--brand-light)}.choice small{font-size:12px;display:block;color:var(--brand);margin-top:6px;line-height:1.6}\n.form-note{font-size:14px;line-height:1.65;padding:14px 16px;background:var(--bg-2);border-radius:14px;color:var(--brand);margin-bottom:22px}\n.form-actions{display:flex;align-items:center;justify-content:space-between;gap:12px}.form-error{font-size:14px;color:#8e3434;margin-bottom:15px;line-height:1.6}\n.success{padding:3px 0 4px;text-align:center}.success-icon{margin:0 auto 22px;width:69px;height:69px;border-radius:23px;background:#fff1aa;display:grid;place-items:center;color:var(--blue);transform:rotate(-5deg)}\n.success-icon svg{width:34px;height:34px}.success p{color:var(--brand);line-height:1.7;font-size:16px}.success .primary{margin-top:24px}\n.about-copy p{font-size:16px;line-height:1.75;color:var(--brand);margin-bottom:18px}.about-copy strong{color:var(--navy)}.about-copy p:last-child{margin-bottom:0}\n.motion-paused *,.motion-paused *:before,.motion-paused *:after{animation-play-state:paused!important;transition:none!important}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}\n\n/* Responsive refinements. Container queries follow the microsite slot, not the viewport. */\n@container myth-widget (max-width:1200px){\n  .widget{padding:33px 27px 22px}.main-layout{grid-template-columns:minmax(0,.67fr) minmax(0,1.33fr);gap:30px}\n  .identity{gap:12px;margin-bottom:32px}.logo-tile{width:73px;height:86px;border-radius:23px}.wordmark{font-size:clamp(39px,14.9cqi,74px)}\n  .wordmark-check{width:32px;height:27px;border-radius:9px;right:6px;top:1px}.wordmark-check svg{width:20px;height:20px}\n  .intro>.eyebrow{font-size:11px;letter-spacing:.11em;margin-bottom:26px}.intro h1{font-size:clamp(38px,12.6cqi,62px)}\n  .intro-description{font-size:18px}.add-section{padding:20px;margin-top:36px}.add-heading{gap:12px}\n  .question-tile{width:46px;height:51px;border-radius:16px;font-size:34px}.add-copy h2{font-size:24px}.add-copy .eyebrow{font-size:10px}\n  .myth-card{padding:22px 20px}.discovery-stage{grid-template-columns:minmax(140px,.72fr) minmax(0,1.28fr);gap:14px}\n  .answer-panel{padding:22px 18px}.answer-prompt{min-height:305px}.visual-side{padding:12px 6px 20px}\n  .visual-side figcaption{padding:0 6px}.question{font-size:30px}.teaser-title{font-size:26px}.fact-title{font-size:27px}\n  .answer-prompt .primary{font-size:14px;padding:12px;gap:7px}.card-top{gap:13px}.topic-info{padding-left:13px}\n}\n@container myth-widget (max-width:940px){\n  .widget{padding:29px 25px 22px}.main-layout{display:flex;flex-direction:column;gap:0}.intro{display:contents}\n  .intro>.eyebrow{order:0;margin-bottom:22px;font-size:12px}.identity{order:1;gap:16px;margin-bottom:28px;align-self:flex-start}\n  .logo-tile{width:82px;height:94px;border-radius:25px}.wordmark{font-size:clamp(45px,8.7cqi,68px)}.wordmark-check{width:38px;height:31px}\n  .intro h1{order:2;font-size:clamp(41px,7cqi,58px);margin-bottom:17px}.intro h1 span{display:block}.desktop-break{display:none}\n  .intro-description{order:3;font-size:18px;line-height:1.65}.intro-description br{display:none}\n  .how-to{order:4;margin-top:17px;margin-bottom:28px}\n  .deck{order:5;width:100%;container-type:inline-size}.deck-heading{margin-bottom:18px}.myth-card{padding:26px}\n  .discovery-stage{grid-template-columns:minmax(185px,.76fr) minmax(0,1.24fr);gap:17px}.question{font-size:34px}\n  .visual-side{padding:20px 10px}.answer-panel{padding:25px}.answer-prompt{min-height:315px}\n  .answer-prompt .primary{font-size:16px;padding:13px 17px;gap:10px}.fact-title{font-size:29px}.teaser-title{font-size:29px}\n  .add-section{order:6;margin-top:32px;width:100%;padding:24px;display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:25px;align-items:center}\n  .add-heading{grid-column:1;grid-row:1}.add-description{grid-column:1;grid-row:2;margin:13px 0 0}\n  .add-section>.primary{grid-column:2;grid-row:1/3;width:auto;min-width:180px}\n  .add-copy h2{font-size:27px}.add-copy .eyebrow{font-size:11px}.question-tile{width:52px;height:57px;font-size:37px}\n  .motion-control{order:7;margin-top:13px;align-self:flex-start}\n}\n@container myth-widget (max-width:600px){\n  .widget{padding:24px 18px 19px}.identity{gap:12px;margin-bottom:25px}.logo-tile{width:68px;height:78px;border-radius:22px}\n  .wordmark{font-size:clamp(40px,10.7cqi,58px)}.wordmark-check{width:31px;height:26px;border-radius:9px;border-width:2px;right:5px}\n  .wordmark-check svg{width:19px;height:19px}.busters:after{height:10px;bottom:-1px}.intro>.eyebrow{font-size:11px;letter-spacing:.1em;line-height:1.7;margin-bottom:21px}\n  .intro h1{font-size:clamp(38px,8.8cqi,48px);margin-bottom:15px}.intro-description{font-size:16px}.how-to{font-size:16px;margin-bottom:25px}\n  .deck-heading{gap:8px;padding-bottom:13px;margin-bottom:17px}.deck-tabs{gap:1px}.deck-tabs [role=tab]{font-size:14px;padding:8px 10px;gap:6px}\n  .browse{font-size:14px;gap:6px;padding:8px}.browse svg{width:16px;height:16px}.tab-count,.mine-count{min-width:21px;height:22px;font-size:12px;padding:1px 5px}\n  .myth-card{padding:21px 18px;border-radius:24px}.card-top{gap:11px;margin-bottom:23px}.position-box{min-width:31px}.position-box>span{font-size:10px}\n  .topic-info{padding-left:11px}.topic{font-size:11px;letter-spacing:.04em}.read-status{font-size:12px}.vote{padding:9px 10px;gap:6px;min-height:44px}.vote-word{display:none}\n  .question{font-size:28px;letter-spacing:-.035em;line-height:1.22}.myth-heading{margin-bottom:20px}\n  .discovery-stage{grid-template-columns:1fr;gap:15px}.visual-side{flex-direction:row;justify-content:flex-start;gap:11px;padding:13px 14px;border-radius:18px;min-height:140px}\n  .illustration{width:122px;max-width:122px;flex:0 0 122px}.visual-side figcaption{text-align:left;margin:0;padding:0;min-width:0}\n  .visual-side figcaption strong{font-size:15px}.visual-side figcaption span{font-size:13px;line-height:1.6;margin-top:6px}\n  .answer-panel{padding:24px 21px;border-radius:18px}.answer-prompt{min-height:0}.reveal-emblem{width:37px;height:37px;border-radius:12px;margin-bottom:17px}\n  .reveal-emblem svg{width:23px;height:23px}.teaser-title{font-size:26px;line-height:1.23}.fact-title{font-size:27px;line-height:1.23}\n  .reveal-description{font-size:16px;margin-bottom:21px}.answer-prompt .primary{width:100%;font-size:16px;min-height:53px;padding:13px 15px}\n  .answer-note{font-size:12px}.fact-explanation{font-size:16px;line-height:1.7}.source-row a{font-size:13px}\n  .card-actions{gap:9px 15px}.card-actions .primary{font-size:14px}.back-button{font-size:14px}\n  .care-note{font-size:14px;padding:13px;margin-bottom:18px;gap:9px}\n  .deck-controls{padding:16px 2px 0;gap:8px}.nav-control{font-size:14px;padding:9px 11px}.deck-position{font-size:12px}.deck-position b{font-size:14px}\n  .rail{gap:2px;padding-top:10px}.rail button{font-size:14px;height:36px}.swipe-hint{font-size:12px}\n  .add-section{display:block;padding:22px 20px;margin-top:29px}.add-description{margin:16px 0 20px}.add-section>.primary{width:100%}\n  .add-copy h2{font-size:26px}.motion-control{font-size:14px;margin-top:13px}\n  .widget-footer{flex-direction:column;align-items:flex-start;gap:0;margin-top:18px;font-size:12px;padding-top:17px}\n  .preview-label{text-align:left;margin-top:5px;font-size:12px}\n  .modal-inner{padding:24px 20px}.modal h2{font-size:28px}.modal-head{gap:13px}.modal-head p{font-size:16px}.close{min-width:42px;min-height:42px}\n  .choices{grid-template-columns:1fr}.field-meta{gap:10px}.myth-menu button{padding:14px 12px;gap:11px}.menu-myth{font-size:16px}\n  .mine-intro{padding:23px 20px}.mine-intro h2{font-size:28px}.saved-item{padding:18px}.saved-item p{font-size:18px}\n}\n@container myth-widget (max-width:370px){\n  .widget{padding:22px 13px 18px}.intro>.eyebrow{font-size:10px}.logo-tile{width:59px;height:69px;border-radius:20px}\n  .identity{gap:10px}.wordmark{font-size:38px}.intro h1{font-size:36px}.deck-tabs [role=tab]{padding:8px;font-size:14px}.browse{font-size:14px;padding:8px 7px}\n  .myth-card{padding:20px 15px}.question{font-size:26px}.visual-side{gap:8px;padding:11px}\n  .illustration{width:100px;max-width:100px;flex-basis:100px}.visual-side figcaption strong{font-size:14px}.visual-side figcaption span{font-size:12px}\n  .answer-panel{padding:22px 18px}.teaser-title,.fact-title{font-size:25px}.answer-prompt .primary{font-size:15px}\n  .card-top{gap:9px}.topic-info{padding-left:9px}.topic{font-size:10px}.read-status{font-size:11px}.vote{padding:9px}\n  .rail button{font-size:14px}.add-copy h2{font-size:24px}.question-tile{width:47px;height:52px}\n}\n\n/* Keep recurring patient-facing labels readable at every container width. */\n.topic{font-size:14px;letter-spacing:.035em}\n.read-status{font-size:14px}\n.source-row a{font-size:14px}\n.visual-side figcaption span{font-size:14px}\n.position-box>span{font-size:12px}\n";
/** DigiDr Oncology — original, gently animated educational SVG.
 * Conceptual scenes, not diagnostic images, outcome predictions or procedure demonstrations.
 * Self-contained assets. No flashing, audio, cure effects or symptom simulation.
 */
const ONC=Object.freeze({ink:'#142039',blue:'#2454ff',yellow:'#ffda49',ice:'#eef3ff',powder:'#cedbff',white:'#ffffff',line:'#dce5f5',rose:'#e8757a',softRose:'#ffedf0',mint:'#d8ece7'});
let oncSerial=0;
const ox=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const op=(d,fill='none',stroke=ONC.ink,extra='')=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" '+extra+'/>';
const oc=(x,y,r,fill=ONC.white,stroke=ONC.ink,extra='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="4" '+extra+'/>';
const oe=(x,y,rx,ry,fill=ONC.white,stroke=ONC.ink,extra='')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="4" '+extra+'/>';
const or=(x,y,w,h,r,fill=ONC.white,extra='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+ONC.ink+'" stroke-width="4" '+extra+'/>';
const og=(x,y,s,body,angle=0)=>'<g transform="translate('+x+' '+y+') rotate('+angle+') scale('+s+')">'+body+'</g>';
const om=(cls,body)=>'<g class="'+cls+'">'+body+'</g>';
const od=(x,y,r,color=ONC.yellow)=>oc(x,y,r,color,'none');
const os=(x,y,s=1,color=ONC.blue)=>og(x,y,s,op('M0-9L3-3L9 0L3 3L0 9L-3 3L-9 0L-3-3Z',ONC.white,color));
const ok=(x,y,s=1)=>og(x,y,s,oc(0,0,20,ONC.yellow,'none')+op('M-9 0L-2 7L12-9','none',ONC.blue));
function backdrop(answer){
  return oc(180,171,129,ONC.ice,'none')+op('M48 302H313','none',ONC.line)+od(45,105,7)+od(306,81,4.5)+od(310,267,3.5)+os(51,268,.65,ONC.powder)+(answer?os(298,123,.7):'');
}
function clipboard(x,y,s=.8,answer=false){
  return og(x,y,s,or(0,0,87,117,12)+or(24,-8,39,18,5,ONC.blue)+op('M17 70H68M17 85H59M17 100H66','none',ONC.powder)+(answer?ok(43,39,.85):oc(43,39,18,ONC.ice,'none')+op('M43 28V50M32 39H54','none',ONC.blue)));
}
function calendar(x,y,s=1,answer=false){
  return og(x,y,s,or(0,0,114,116,15)+op('M0 33H114','none',ONC.blue)+op('M30-8V13M83-8V13','none',ONC.blue)+[23,48,74].map(cx=>[54,79].map(cy=>od(cx,cy,4,ONC.powder)).join('')).join('')+(answer?ok(87,91,.75):op('M20 100H91','none',ONC.powder)));
}
function magnifier(x,y,s=1){
  return og(x,y,s,om('onc-float',oc(0,0,32,ONC.white,ONC.blue)+op('M23 24L51 53','none',ONC.ink)+op('M29 31L47 50','none',ONC.blue)+op('M-17-12Q-8-22 6-19','none',ONC.powder)));
}
function notebook(x,y,s=1,answer=false){
  return og(x,y,s,or(0,0,108,132,12)+op('M19 0V132','none',ONC.powder)+op('M-7 23H6M-7 48H6M-7 73H6M-7 98H6','none',ONC.blue)+[37,66,95].map((cy,i)=>or(33,cy-9,14,14,3,answer?ONC.yellow:ONC.ice)+op('M57 '+(cy-2)+'H88','none',ONC.powder)+(answer&&i<2?op('M36 '+(cy-2)+'L40 '+(cy+2)+'L47 '+(cy-6),'none',ONC.blue):'')).join(''));
}
function person(x,y,s=1){
  return og(x,y,s,oc(0,0,44,ONC.white,ONC.blue)+oc(0,-9,12,ONC.white,ONC.ink)+op('M-24 25C-23 0 23 0 24 25','none',ONC.ink)+op('M-12 30H12','none',ONC.powder));
}
function heart(x,y,s=1){
  return og(x,y,s,om('onc-float',op('M0 9C-16-13-44-8-44 15C-44 35-18 48 0 64C18 48 44 35 44 15C44-8 16-13 0 9Z',ONC.softRose,ONC.ink)+op('M-30 14Q-29 5-19 5','none',ONC.rose)));
}
function care(x,y,s=1){
  return og(x,y,s,or(-26,-28,52,56,14,ONC.yellow)+op('M0-15V15M-15 0H15','none',ONC.blue));
}
function cell(x,y,s=1,animated=true){
  const body=op('M-41-11C-43-32-16-45 7-39C31-44 47-22 40-2C49 19 25 41 3 38C-19 48-45 23-41-11Z',ONC.white,ONC.blue)+oc(0,-1,15,ONC.yellow,ONC.ink)+op('M-28-15Q-17-28-4-25M19 22Q29 15 27 7','none',ONC.powder)+od(-24,9,3,ONC.powder)+od(20,-16,3,ONC.powder);
  return og(x,y,s,animated?om('onc-float',body):body);
}
function specimen(x,y,s=1){
  return og(x,y,s,op('M4 15L10 101Q43 111 76 101L82 15Z',ONC.white)+or(0,0,86,20,5,ONC.blue)+op('M11 64Q43 56 75 64L73 97Q43 105 13 97Z',ONC.powder,'none')+or(21,31,45,27,5,ONC.white)+op('M31 44H55','none',ONC.line)+oc(34,82,8,ONC.yellow,ONC.ink)+oc(49,86,6,ONC.white,ONC.ink));
}
function microscope(x,y,s=1){
  return og(x,y,s,op('M69 44Q132 50 132 110Q129 150 83 155','none',ONC.ink)+op('M80 51Q117 58 117 105','none',ONC.powder)+og(55,21,1,or(-15,-8,31,67,7,ONC.white)+or(-21,-15,43,16,4,ONC.blue)+op('M-12 60H12','none',ONC.ink),31)+op('M32 112H90M54 112V143','none',ONC.ink)+or(40,104,53,9,3,ONC.powder)+oc(116,106,11,ONC.yellow,ONC.ink)+op('M54 145Q44 162 16 166L15 180H141L139 167Q104 164 94 145Z',ONC.white));
}
function bubbles(x,y,s=1){
  return og(x,y,s,om('onc-drift',oc(0,0,4,'none',ONC.blue)+oc(15,-21,3,'none',ONC.powder)));
}
function leaf(x,y,s=1){
  return og(x,y,s,om('onc-sway',op('M-25 14Q-30-30 25-29Q29 13-25 14Z',ONC.mint)+op('M-25 14L12-18','none',ONC.blue)));
}
function plate(x,y,s=1){
  return og(x,y,s,oc(0,0,65,ONC.white,ONC.ink)+oc(0,0,51,'none',ONC.powder)+op('M-12-39V40M-12 0H40','none',ONC.powder)+op('M-29-25Q-43-24-41-10Q-50 4-35 14Q-21 21-19 5Q-7-7-23-17Z',ONC.mint,ONC.ink)+oc(13,-20,12,ONC.yellow,ONC.ink)+oc(30,-7,10,ONC.yellow,ONC.ink)+op('M7 16Q22 7 36 22L30 35Q15 42 7 30Z',ONC.powder));
}
function sugar(x,y,s=1){
  return og(x,y,s,om('onc-sway',op('M0 13L24 0L49 13V41L24 54L0 41Z',ONC.white)+op('M0 13L24 27L49 13M24 27V54','none',ONC.powder)+od(12,32,1.5,ONC.powder)+od(35,32,1.5,ONC.powder)));
}
function bottle(x,y,s=1){
  return og(x,y,s,or(0,20,82,113,14,ONC.white)+or(11,0,60,26,6,ONC.blue)+or(11,59,60,49,7,ONC.ice)+leaf(42,91,.6)+op('M20 41H63','none',ONC.powder));
}
function cloud(x,y,s=1){
  return og(x,y,s,om('onc-drift',op('M-45 14C-68 5-57-28-36-25C-30-54 11-54 18-26C43-35 59-13 50 9C39 28-18 24-45 14Z',ONC.white,ONC.blue)+op('M-32 33L-36 43M-8 34L-12 44M16 33L12 43','none',ONC.powder)));
}
function sun(x,y,s=1){
  return og(x,y,s,oc(0,0,25,ONC.yellow,ONC.ink)+op('M0-40V-34M28-28L24-24M40 0H34M28 28L24 24M0 40V34M-28 28L-24 24M-40 0H-34M-28-28L-24-24','none',ONC.yellow));
}

const ONC_SCENES={
  biopsy_spread:{
    title:'A biopsy helps clinicians understand a tissue sample',
    description:'A sealed specimen container sits beside a microscope and clinical review sheet. No biopsy needle or spreading cells are shown. The answer adds a review marker without promising a diagnosis or implying zero procedural risk.',
    draw:answer=>specimen(64,160,.88)+microscope(172,81,.98)+cell(104,107,.57,true)+clipboard(254,222,.49,answer)
  },
  cancer_contagious:{
    title:'Ordinary contact does not transmit cancer',
    description:'Two equally sized person symbols sit beside a shared conversation and a small heart. The answer highlights supportive connection. No person is isolated, crossed out or marked as contagious.',
    draw:answer=>person(103,137,1.03)+person(257,137,1.03)+og(180,93,.9,or(-34,-28,68,45,13,ONC.white)+op('M9 17L18 29L24 16',ONC.white)+op('M-18-11H18M-18 1H8','none',ONC.blue))+op('M103 199Q103 234 150 245M257 199Q257 234 211 245','none',ONC.powder)+heart(180,225,.58)+(answer?ok(273,262,.63):os(273,262,.7))
  },
  sugar_starve:{
    title:'Food choices during cancer care need an individual nutrition plan',
    description:'A balanced meal plate sits beside sugar cubes and a nutrition review sheet. Sugar is not crossed out, and no cancer cells shrink or disappear. The answer adds a planning marker.',
    draw:answer=>plate(132,170,1.13)+sugar(230,91,1.06)+sugar(262,133,.73)+clipboard(235,211,.68,answer)+bubbles(69,85,.8)
  },
  herbal_cure:{
    title:'Natural products should be discussed with the cancer care team',
    description:'A leaf-labelled bottle sits beside a leaf and clinical review sheet. The answer adds an evidence-review marker. The plant never produces a cure effect or replaces the care plan.',
    draw:answer=>bottle(74,121,1.15)+leaf(125,87,.83)+notebook(221,108,.88,answer)+bubbles(59,224,.8)+(answer?ok(201,266,.64):os(201,266,.7))
  },
  family_history:{
    title:'Family history is one part of cancer risk',
    description:'Three neutral person symbols form a small family tree beside a magnifier and clinical review sheet. No family member is labelled as affected or unaffected, and the image gives no personal risk estimate.',
    draw:answer=>person(98,108,.62)+person(189,108,.62)+op('M98 142V166H189V142M143 166V191','none',ONC.blue)+person(143,223,.72)+magnifier(272,99,.68)+clipboard(248,185,.72,answer)
  },
  lump_pain:{
    title:'A painless lump can still need medical assessment',
    description:'A simplified cross section of tissue contains a small rounded area beside a magnifier and clinical review sheet. It is a conceptual illustration, not an image that diagnoses a lump as cancer.',
    draw:answer=>og(58,113,1.02,or(0,0,144,123,17,ONC.white)+op('M1 30Q36 16 70 30Q109 46 143 31','none',ONC.powder)+op('M2 82Q37 69 69 84Q105 99 142 85','none',ONC.powder)+oe(72,59,25,20,ONC.yellow,ONC.ink)+op('M17 103H39M104 104H125','none',ONC.powder))+magnifier(266,103,.77)+clipboard(247,196,.69,answer)+(answer?ok(99,270,.6):os(99,270,.7))
  },
  stage_four:{
    title:'Advanced cancer care can still include treatment and support',
    description:'An open pathway branches toward a treatment plan, a care symbol and a supportive heart. The paths remain open in both states. No survival timeline, cure promise or closed endpoint is shown.',
    draw:answer=>op('M103 270V204Q103 181 130 181H245M245 181V151M245 181V230','none',ONC.blue)+oc(103,269,12,ONC.yellow,ONC.ink)+notebook(55,77,.8,answer)+care(245,116,.96)+heart(245,238,.65)+oc(177,181,9,ONC.white,ONC.blue)+bubbles(173,265,.8)
  },
  treatment_worse:{
    title:'Cancer treatment choices weigh benefits, risks and personal goals',
    description:'Two balanced trays sit beside a treatment review sheet. One tray holds a care symbol and the other a simple caution symbol. The scales stay level and do not predict which option is best for a patient.',
    draw:answer=>og(54,79,1.05,op('M78 22V176M46 178H110M17 56H139','none',ONC.ink)+oc(78,35,12,ONC.yellow,ONC.ink)+op('M17 56L1 112H49L33 56M123 56L107 112H155L139 56','none',ONC.blue)+op('M1 112Q25 145 49 112Z',ONC.white)+op('M107 112Q131 145 155 112Z',ONC.white)+op('M17 91H33M25 83V99','none',ONC.blue)+op('M131 81V94M131 101V102','none',ONC.blue))+clipboard(250,177,.67,answer)+os(270,104,.9)
  },
  radiation:{
    title:'Radiotherapy types have different precautions',
    description:'A simplified external beam treatment machine and empty treatment couch sit beside an individual precautions sheet. The machine is static, and no patient is shown glowing or carrying a radiation symbol. The image does not describe precautions for internal treatment.',
    draw:answer=>og(56,82,1,oc(60,61,54,ONC.white,ONC.ink)+oc(60,61,35,ONC.ice,ONC.blue)+op('M24 111V173H63V112',ONC.white)+og(99,58,1,or(-18,-17,36,37,7,ONC.powder),-31)+op('M12 175H84','none',ONC.ink)+or(67,135,151,19,8,ONC.white)+op('M119 154V192M203 154V192M107 192H215','none',ONC.ink)+or(80,124,35,12,6,ONC.powder))+clipboard(246,85,.72,answer)
  },
  symptoms_stop:{
    title:'Feeling better does not replace a treatment review',
    description:'A calendar sits beside a treatment notebook and care-team conversation bubble. Dates are not treatment instructions, and no medicine is crossed out or removed when the answer appears.',
    draw:answer=>calendar(57,92,1.14,answer)+notebook(225,150,.79,answer)+og(258,93,.8,or(-36,-27,72,46,13,ONC.white)+op('M-12 19L-23 31L-25 17',ONC.white)+op('M-18-10H18M-18 2H8','none',ONC.blue))+op('M97 251Q140 284 194 254','none',ONC.powder)+care(168,258,.68)
  },
  positive_thinking:{
    title:'Every emotion deserves support during cancer care',
    description:'A sun and a cloud sit above a supportive heart and care plan. Both weather symbols remain present after reveal, representing different emotions without blame or a promise that positive thoughts change cancer outcomes.',
    draw:answer=>sun(105,121,1.07)+cloud(253,127,.84)+op('M107 181Q108 218 145 236M250 185Q247 218 213 236','none',ONC.powder)+heart(180,215,.66)+clipboard(260,220,.48,answer)+(answer?ok(89,269,.58):os(89,269,.68))
  }
};
function sceneFor(id,revealed=false){
  const scene=ONC_SCENES[id]||ONC_SCENES.biopsy_spread;
  const uid='onc-scene-'+(++oncSerial);
  return '<svg xmlns="http://www.w3.org/2000/svg" class="oncology-art" viewBox="0 0 360 340" role="img" aria-labelledby="'+uid+'-title '+uid+'-desc" focusable="false" data-scene="'+ox(id)+'" data-state="'+(revealed?'answer':'myth')+'"><title id="'+uid+'-title">'+ox(scene.title)+'</title><desc id="'+uid+'-desc">'+ox(scene.description)+'</desc>'+backdrop(revealed)+scene.draw(!!revealed)+'</svg>';
}
function logoOncology({decorative=true}={}){
  const uid='onc-logo-'+(++oncSerial);
  const attrs=decorative?'aria-hidden="true"':'role="img" aria-labelledby="'+uid+'"';
  return '<svg xmlns="http://www.w3.org/2000/svg" class="oncology-art oncology-logo" viewBox="0 0 100 108" '+attrs+' focusable="false">'+(decorative?'':'<title id="'+uid+'">A cell, ready for closer understanding</title>')+'<ellipse class="onc-logo-shadow" cx="50" cy="96" rx="27" ry="4" fill="'+ONC.ink+'" opacity=".13"/><g class="onc-logo-float">'+cell(50,49,.79,false)+os(82,21,.36)+od(15,76,3,ONC.blue)+'</g></svg>';
}
const sceneCSS=[
'.oncology-art{display:block;overflow:visible;isolation:isolate;width:100%;height:auto}',
'.oncology-art .onc-float,.oncology-art .onc-sway,.oncology-art .onc-drift,.oncology-art .onc-logo-float,.oncology-art .onc-logo-shadow{transform-box:fill-box;transform-origin:center}',
'[data-motion="on"] .oncology-art .onc-float{animation:onc-soft-float 8.4s ease-in-out -1.1s infinite}',
'[data-motion="on"] .oncology-art .onc-sway{animation:onc-soft-sway 8.8s ease-in-out -1.6s infinite;transform-origin:50% 90%}',
'[data-motion="on"] .oncology-art .onc-drift{animation:onc-soft-drift 9.6s ease-in-out -2.2s infinite}',
'[data-motion="on"] .oncology-art .onc-logo-float{animation:onc-logo-float 7.6s ease-in-out infinite}',
'[data-motion="on"] .oncology-art .onc-logo-shadow{animation:onc-logo-shadow 7.6s ease-in-out infinite}',
'[data-motion="off"] .oncology-art *,.oncology-art[data-motion="off"] *{animation:none!important;transition:none!important}',
'@keyframes onc-soft-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}',
'@keyframes onc-soft-sway{0%,100%{transform:rotate(-1.5deg)}50%{transform:rotate(1.5deg)}}',
'@keyframes onc-soft-drift{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}',
'@keyframes onc-logo-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}',
'@keyframes onc-logo-shadow{0%,100%{transform:scaleX(1)}50%{transform:scaleX(.9)}}',
'@media(prefers-reduced-motion:reduce){.oncology-art *{animation:none!important;transition:none!important}}'
].join('\n');

const SCENE_CSS=sceneCSS;
/* Build-time constants: MYTHS, STYLE, SCENE_CSS, sceneFor(), logoOncology(), FONT_URL, DISPLAY_FONT_URL. */
(() => {
  'use strict';
  const TAG = 'digidr-oncology-myths';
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
  class OncologyMyths extends HTMLElement {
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
      this.storeKey = 'digidr-oncology-myth-deck:v1:' + (this.getAttribute('storage-key') || 'default');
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
        '<section class="widget" aria-label="DigiDr Oncology Myth Busters">' +
          '<div class="main-layout">' +
            '<div class="intro">' +
              '<p class="eyebrow">The oncology edition <span aria-hidden="true">·</span> By DigiDr</p>' +
              '<div class="identity" aria-label="Myth Busters">' +
                '<div class="logo-tile" aria-hidden="true">' + logoOncology() + '</div>' +
                '<button type="button" class="wordmark" data-action="replay" aria-label="Replay the Myth Busters celebration" title="Replay the celebration">' +
                  '<span class="wordmark-check" aria-hidden="true">' + icon('check') + '</span>' +
                  '<span class="myth-word" aria-hidden="true">MYTH</span>' +
                  '<span class="busters" aria-hidden="true">' + 'BUSTERS'.split('').map(x => '<span>' + x + '</span>').join('') + '</span>' +
                '</button>' +
              '</div>' +
              '<h1>' + MYTHS.length + ' cancer myths.<span>Facts that matter.</span></h1>' +
              '<p class="intro-description">Things you’ve heard.<br>Answers worth knowing.</p>' +
              '<p class="how-to"><span>' + icon('spark') + '</span>Pick a myth. Reveal the answer.</p>' +
              '<section class="add-section" aria-labelledby="add-title">' +
                '<div class="add-heading"><div class="question-tile" aria-hidden="true">?</div><div class="add-copy"><p class="eyebrow">Keep the curiosity going</p><h2 id="add-title">Heard another myth?</h2></div></div>' +
                '<p class="add-description">Save something you’ve heard for a better conversation with your oncologist.</p>' +
                '<button class="primary" type="button" data-action="add">Add your myth ' + icon('plus') + '</button>' +
              '</section>' +
              '<button type="button" class="text-button motion-control" data-action="motion"></button>' +
            '</div>' +
            '<section class="deck" aria-label="Explore cancer myths">' +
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
          '<footer class="widget-footer"><span class="footer-education">' + icon('book') + 'General cancer education. Content awaits clinician review.</span><button type="button" data-action="about">About these myths</button></footer>' +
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
      this.$('.mine-content').innerHTML='<div class="mine-intro"><span class="mine-emblem">'+icon('chat')+'</span><h2>Your myths. Your next conversation.</h2><p>Saved on this device. Copy a myth to discuss with your oncologist.</p></div><div class="saved-list">' +
        this.local.suggestions.map(s=>'<article class="saved-item"><span class="saved-label">'+(s.kind==='community'?'Future topic':'For my oncologist')+'</span><p>'+esc(s.claim)+'</p><small>'+(s.delivery==='submitted'?'Submitted for review · Local copy':'Saved locally · Not sent')+'</small><div class="saved-tools"><button type="button" data-action="copy" data-id="'+esc(s.id)+'">'+icon('copy')+'Copy myth</button><button type="button" data-action="delete" data-id="'+esc(s.id)+'">'+icon('trash')+'Delete local copy</button></div></article>').join('') +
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
      this.openModal(this.modalHead('' + MYTHS.length + ' myths. Choose your discovery.','An editorial selection. Start anywhere.')+
        '<nav class="myth-menu" aria-label="All ' + MYTHS.length + ' cancer myths">'+MYTHS.map((m,i)=>'<button type="button" data-action="jump" data-index="'+i+'"><span class="menu-number">'+String(i+1).padStart(2,'0')+'</span><span><span class="menu-topic">'+esc(m.category)+'</span><span class="menu-myth">'+esc(m.myth)+'</span></span>'+(this.local.seen.includes(m.id)?'<span class="menu-check" aria-label="Discovered">'+icon('check')+'</span>':'')+'</button>').join('')+'</nav>');
    }
    openForm() {
      this.openModal(this.modalHead('Heard another myth?','Save a claim you would like to understand better.')+
        '<form class="myth-form" data-delivery="'+(this._transport?'live':'local')+'"><label class="field-label" for="myth-claim">The myth I heard</label><textarea id="myth-claim" name="claim" minlength="10" maxlength="240" required placeholder="I’ve heard that a biopsy makes cancer spread." aria-describedby="claim-help" autofocus></textarea><div class="field-meta"><span id="claim-help">Keep it general. Leave out personal health details.</span><span class="char-count">0 / 240</span></div><fieldset><legend class="field-label">Save it for</legend><div class="choices"><label class="choice"><input type="radio" name="kind" value="doctor" checked>My oncologist<small>A conversation at my next visit.</small></label><label class="choice"><input type="radio" name="kind" value="community">A future myth card<small>A topic to consider after review.</small></label></div></fieldset><p class="form-note">'+(this._transport?'Your submission starts private. A future topic may be reviewed for publication without personal details. This is not an urgent care service.':'Saved on this device only. Anyone using this browser profile can see it. Nothing is sent to a doctor or published. You can copy it for your next visit.')+'</p><p class="form-error" role="alert" hidden></p><div class="form-actions"><button type="button" class="text-button" data-action="close">Cancel</button><button type="submit" class="primary">'+(this._transport?'Submit my myth':'Save my myth')+icon('plus')+'</button></div></form>');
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
            '<div class="success"><div class="success-icon">'+icon('check')+'</div><p>'+(transport?'Your myth is in the private review queue. It is not published automatically.':persisted?'You’ll find it in Mine. Copy it whenever you’re ready to discuss it with your oncologist. Nothing has been sent or published.':'Device storage is unavailable. Copy your myth before closing this page. Nothing has been sent or published.')+'</p><button class="primary" type="button" data-action="saved">View in Mine '+icon('chat')+'</button></div>');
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
        '<div class="about-copy"><p><strong>Selected for patient relevance.</strong> These ' + MYTHS.length + ' myths are an editorial selection, not a popularity ranking or a patient survey. Card numbers show their position in the collection.</p><p><strong>Evidence you can open.</strong> Each answer links to a cancer authority or primary source. This is a patient education draft for clinician review, not a diagnosis or personal treatment plan.</p><p><strong>A vote means worth exploring.</strong> It does not mean that the myth is true. '+(this._transport?'Counts come from the connected service.':'Preview votes begin at zero and reflect only your choices on this device. No community totals are invented.')+'</p><p><strong>Your saved myths.</strong> '+(this._transport?'The connected clinic service handles submissions according to its privacy policy. Deleting a local copy does not delete a submitted server record.':'This preview has no account, analytics or server submission. Votes and saved myths use this browser’s storage. Anyone using the same browser can see them.')+'</p></div>');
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
  customElements.define(TAG,OncologyMyths);
})();

})();
