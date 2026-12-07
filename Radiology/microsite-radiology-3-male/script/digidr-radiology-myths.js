/* DigiDr Radiology Myth Busters. Original inline SVG and local interactions. */
(() => {


const CATALOGUE=[{"id": "mri_radiation", "category": "MRI and radiation", "myth": "MRI exposes me to the same radiation as a CT scan.", "hook": "Two scanners. Two very different ways to see inside.", "factTitle": "MRI uses magnets. CT uses X rays.", "factExplanation": "MRI uses a strong magnetic field and radio waves. It does not use the ionizing radiation used by CT and X rays. It still needs safety checks: magnetic fields and radiofrequency energy can affect certain implants or cause heating. Tell the team about implants, devices and metal before entering the scanner room.", "takeaway": "Different technology means different safety checks.", "sources": [{"label": "RadiologyInfo · MRI safety", "url": "https://www.radiologyinfo.org/en/info/safety-mr"}, {"label": "RadiologyInfo · Body CT", "url": "https://www.radiologyinfo.org/en/info/bodyct"}], "sceneTitle": "Different scanners. Different methods.", "sceneDescription": "A labelled MRI scanner sits beside a magnet symbol and an abstract scan frame.", "source": {"label": "RadiologyInfo · MRI safety", "url": "https://www.radiologyinfo.org/en/info/safety-mr"}}, {"id": "radiation_residue", "category": "After the scan", "myth": "I stay radioactive after an X ray or CT scan.", "hook": "An X ray image does not turn you into a radiation source.", "factTitle": "X rays and CT do not leave you radioactive.", "factExplanation": "X rays and CT send radiation through the body to make an image; they do not leave you radioactive afterwards. Nuclear medicine is different: tests such as PET use a radioactive tracer, including when PET is combined with CT. After those tests, follow the department’s instructions about any temporary precautions.", "takeaway": "Check which test you had and follow its specific aftercare advice.", "sources": [{"label": "RadiologyInfo · Body CT", "url": "https://www.radiologyinfo.org/en/info/bodyct"}, {"label": "RadiologyInfo · Nuclear medicine", "url": "https://www.radiologyinfo.org/en/info/gennuclear"}], "sceneTitle": "After the image is captured.", "sceneDescription": "A conceptual bone image sits beside a neutral person symbol and clinical review sheet.", "source": {"label": "RadiologyInfo · Body CT", "url": "https://www.radiologyinfo.org/en/info/bodyct"}}, {"id": "pregnancy", "category": "Pregnancy and imaging", "myth": "Pregnancy means I must refuse every scan.", "hook": "Protecting a pregnancy also means getting the right diagnosis.", "factTitle": "The right scan can still be essential.", "factExplanation": "Pregnancy changes how a scan is chosen; it does not automatically rule out imaging. Ultrasound or MRI may answer the question without ionizing radiation. When needed for serious or urgent illness, CT can still be appropriate. The team weighs the clinical need, body area, alternatives and any contrast material before recommending the examination.", "takeaway": "Tell the team early if you are pregnant or might be.", "sources": [{"label": "RadiologyInfo · CT during pregnancy", "url": "https://www.radiologyinfo.org/en/info/safety-ct-pregnancy"}, {"label": "RadiologyInfo · MRI during pregnancy", "url": "https://www.radiologyinfo.org/en/info/safety-mri-pregnancy"}], "sceneTitle": "Discuss the right scan for your situation.", "sceneDescription": "A restrained pregnancy outline sits beside a calendar and clinical review sheet.", "careLevel": "guidance", "careNote": "If you are pregnant or may be pregnant, tell the referring doctor and imaging team before the scan. Discuss the safest appropriate option together.", "source": {"label": "RadiologyInfo · CT during pregnancy", "url": "https://www.radiologyinfo.org/en/info/safety-ct-pregnancy"}}, {"id": "mri_metal", "category": "Implants and MRI", "myth": "Any metal implant means I can never have an MRI.", "hook": "The exact device matters more than the word metal.", "factTitle": "Some implants can be scanned under specific conditions.", "factExplanation": "Some implants can be scanned safely under specific MRI conditions; others may be unsafe. The exact device, its model and the scanner settings matter. The MRI team must check the implant information and plan the scan. Even if you have had MRI before, the team must confirm that this scan meets the device’s safety conditions.", "takeaway": "Let the MRI team verify your exact implant.", "sources": [{"label": "FDA · MRI benefits and risks", "url": "https://www.fda.gov/radiation-emitting-products/mri-magnetic-resonance-imaging/benefits-and-risks"}, {"label": "RadiologyInfo · MRI safety", "url": "https://www.radiologyinfo.org/en/info/safety-mr"}], "sceneTitle": "The exact implant matters.", "sceneDescription": "An implant identification card sits beside a magnet symbol and screening sheet.", "careLevel": "guidance", "careNote": "Tell the MRI team about every implant, device and metal fragment. Bring device details if available, and wait for their clearance before entering the scanner room.", "source": {"label": "FDA · MRI benefits and risks", "url": "https://www.fda.gov/radiation-emitting-products/mri-magnetic-resonance-imaging/benefits-and-risks"}}, {"id": "contrast_allergy", "category": "Allergies and contrast", "myth": "A shellfish allergy means I am allergic to CT contrast.", "hook": "The surprising detail is what actually caused the reaction.", "factTitle": "Shellfish allergy does not specifically predict a contrast allergy.", "factExplanation": "A shellfish allergy does not specifically predict an allergy to iodinated CT contrast. Shellfish allergy involves proteins, not iodine. Contrast reactions can still happen, so tell the imaging team about all allergies and especially any previous contrast reaction, including what happened. They can assess the relevant history and decide whether any changes to the examination are needed.", "takeaway": "Describe previous contrast reactions and share your full allergy history.", "sources": [{"label": "ACR and AAAAI · Contrast reaction consensus", "url": "https://pubs.rsna.org/doi/10.1148/radiol.240100"}, {"label": "RadiologyInfo · Contrast materials", "url": "https://www.radiologyinfo.org/en/info/safety-contrast"}], "sceneTitle": "The reaction history matters.", "sceneDescription": "A gently swaying shellfish symbol sits beside a contrast vial and medical history sheet.", "careLevel": "guidance", "careNote": "Tell the team about any earlier contrast reaction and all allergies before the scan. Describe what happened, even if you do not know the contrast name.", "source": {"label": "ACR and AAAAI · Contrast reaction consensus", "url": "https://pubs.rsna.org/doi/10.1148/radiol.240100"}}, {"id": "kidney_contrast", "category": "Kidneys and contrast", "myth": "Contrast dye always damages the kidneys.", "hook": "One word, contrast. Several agents and very different situations.", "factTitle": "The risk depends on your kidneys and the contrast.", "factExplanation": "Kidney risk is not the same for every patient or every contrast agent. With intravenous iodinated CT contrast, existing kidney function and a recent kidney injury matter. When MRI contrast is needed, it usually contains gadolinium, which has different precautions. The team balances diagnostic benefit against individual risk and may check kidney function or adjust the plan when appropriate.", "takeaway": "Share your kidney history; ask about your specific scan.", "sources": [{"label": "RadiologyInfo · Contrast materials", "url": "https://www.radiologyinfo.org/en/info/safety-contrast"}, {"label": "ACR and NKF · Iodinated contrast and kidney disease", "url": "https://pubs.rsna.org/doi/10.1148/radiol.2019192094"}, {"label": "ACR and NKF · Gadolinium contrast and kidney disease", "url": "https://pubs.rsna.org/doi/10.1148/radiol.2020202903"}], "sceneTitle": "Kidney health is part of planning.", "sceneDescription": "Two kidney outlines sit beside a contrast vial and clinical review sheet.", "careLevel": "guidance", "careNote": "Tell the team about kidney disease, dialysis or a recent kidney problem. Follow their individual preparation advice; do not change medicines or fluid intake on your own.", "source": {"label": "RadiologyInfo · Contrast materials", "url": "https://www.radiologyinfo.org/en/info/safety-contrast"}}, {"id": "whole_body", "category": "Screening and prevention", "myth": "A full body scan is the best health check for everyone.", "hook": "A scan can find something without finding something useful.", "factTitle": "More images do not automatically mean better health.", "factExplanation": "For people without symptoms or a specific risk, routine whole body CT or MRI has not been shown to improve overall health outcomes. It can uncover harmless findings that lead to more tests or procedures. This differs from targeted screening recommended for particular ages or risk groups. Choose screening with your clinician, based on your history.", "takeaway": "Choose screening that fits your age, risk and medical history.", "sources": [{"label": "ACR · Whole body MRI screening", "url": "https://www.acr.org/News-and-Publications/Media-Center/2023/ACR-Statement-on-Screening-Total-Body-MRI"}, {"label": "National Cancer Institute · CT scans and screening", "url": "https://www.cancer.gov/about-cancer/diagnosis-staging/ct-scans-fact-sheet"}], "sceneTitle": "Screening needs a clear purpose.", "sceneDescription": "A whole body outline inside an imaging frame sits beside a magnifier and review sheet.", "source": {"label": "ACR · Whole body MRI screening", "url": "https://www.acr.org/News-and-Publications/Media-Center/2023/ACR-Statement-on-Screening-Total-Body-MRI"}}, {"id": "better_scan", "category": "Choosing an examination", "myth": "MRI is always better than CT.", "hook": "The question decides which scan is useful.", "factTitle": "The best scan is the one that answers the question.", "factExplanation": "CT and MRI answer different clinical questions. CT is fast and can be especially useful for urgent injuries, bleeding and certain lung or bone problems. MRI often gives more detail about soft tissues, such as the brain, spinal cord or joints. The best choice depends on the suspected condition, urgency and your individual safety needs.", "takeaway": "Ask what the chosen scan is meant to find.", "sources": [{"label": "RadiologyInfo · Body CT", "url": "https://www.radiologyinfo.org/en/info/bodyct"}, {"label": "RadiologyInfo · MRI examinations", "url": "https://www.radiologyinfo.org/en/mri"}], "sceneTitle": "Choose the scan for the question.", "sceneDescription": "Labelled MRI and CT scanners sit side by side above a shared review sheet.", "source": {"label": "RadiologyInfo · Body CT", "url": "https://www.radiologyinfo.org/en/info/bodyct"}}, {"id": "normal_scan", "category": "Understanding results", "myth": "A normal scan rules out every serious illness.", "hook": "A scan is one part of your clinical picture.", "factTitle": "A normal result has a specific scope.", "factExplanation": "A normal scan can be reassuring, but it describes what that examination could show at that time. It cannot exclude every illness. Your doctor interprets it alongside symptoms, an examination and other tests. Persistent or changing symptoms need follow up; new severe symptoms need urgent medical assessment even after a normal scan.", "takeaway": "Review the result and next steps with the clinician who knows your symptoms.", "sources": [{"label": "RadiologyInfo · Understanding your radiology report", "url": "https://www.radiologyinfo.org/en/info/all-about-your-radiology-report"}, {"label": "RadiologyInfo · Discussing scan results", "url": "https://www.radiologyinfo.org/en/info/article-discussing-report-results"}, {"label": "RadiologyInfo · Breast lumps and normal imaging", "url": "https://www.radiologyinfo.org/en/info/acs-palpable-breast-masses"}], "sceneTitle": "A result is part of the whole picture.", "sceneDescription": "An abstract scan report sits beside a conversation bubble, person symbol and review sheet.", "source": {"label": "RadiologyInfo · Understanding your radiology report", "url": "https://www.radiologyinfo.org/en/info/all-about-your-radiology-report"}}, {"id": "ultrasound_safety", "category": "Pregnancy ultrasound", "myth": "Ultrasound is harmless, so unlimited baby scans are fine.", "hook": "A reassuring technology still deserves thoughtful use.", "factTitle": "Ultrasound should have a medical purpose.", "factExplanation": "Ultrasound uses sound waves, not ionizing radiation, and has an established role in pregnancy care. It still delivers energy into tissue, so it should be used for a medical reason by appropriately trained professionals, with exposure kept as low as needed. Extra scans solely for entertainment or keepsake videos are discouraged; your care team can explain the recommended scans.", "takeaway": "Follow the scan schedule advised for your pregnancy.", "sources": [{"label": "FDA · Ultrasound imaging", "url": "https://www.fda.gov/radiation-emitting-products/medical-imaging/ultrasound-imaging"}], "sceneTitle": "A clear purpose for every scan.", "sceneDescription": "An ultrasound machine with a static abstract image sits beside a probe and review sheet.", "careLevel": "guidance", "careNote": "Use a qualified imaging service for medically indicated pregnancy scans. Ask your care team before arranging extra scans solely for keepsake images.", "source": {"label": "FDA · Ultrasound imaging", "url": "https://www.fda.gov/radiation-emitting-products/medical-imaging/ultrasound-imaging"}}, {"id": "biopsy", "category": "Images and diagnosis", "myth": "A scan can always replace a biopsy.", "hook": "An image can reveal where. A sample can help reveal what.", "factTitle": "Images show structure. Tissue can reveal the diagnosis.", "factExplanation": "Scans can locate an abnormality, show its size and help guide a biopsy. They cannot always tell exactly what the cells are. For many suspected cancers, a tissue sample is needed to confirm the diagnosis and guide treatment. Some findings can be characterised or monitored without biopsy, so the next step depends on the specific finding and clinical context.", "takeaway": "Ask what a biopsy would clarify that the images cannot.", "sources": [{"label": "National Cancer Institute · How cancer is diagnosed", "url": "https://www.cancer.gov/about-cancer/diagnosis-staging/diagnosis"}, {"label": "RadiologyInfo · Understanding your radiology report", "url": "https://www.radiologyinfo.org/en/info/all-about-your-radiology-report"}], "sceneTitle": "Imaging and samples can work together.", "sceneDescription": "An imaging frame sits beside a sealed specimen container, microscope and review sheet.", "source": {"label": "National Cancer Institute · How cancer is diagnosed", "url": "https://www.cancer.gov/about-cancer/diagnosis-staging/diagnosis"}}];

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
/** DigiDr Radiology — original, gently animated educational SVG.
 * Conceptual illustrations, not diagnostic images or imaging safety clearance.
 * Self-contained assets. No flashing, audio, dose readings or procedural simulation.
 */
const RAD=Object.freeze({ink:'#142039',blue:'#2454ff',yellow:'#ffda49',ice:'#eef3ff',powder:'#cedbff',white:'#ffffff',line:'#dce5f5'});
let radSerial=0;
const rx=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rp=(d,fill='none',stroke=RAD.ink,extra='')=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" '+(extra.includes('stroke-width=')?'':'stroke-width="4" ')+'stroke-linecap="round" stroke-linejoin="round" '+extra+'/>';
const rc=(x,y,r,fill=RAD.white,stroke=RAD.ink,extra='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="4" '+extra+'/>';
const re=(x,y,ax,ay,fill=RAD.white,stroke=RAD.ink)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+ax+'" ry="'+ay+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="4"/>';
const rr=(x,y,w,h,r,fill=RAD.white,extra='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+RAD.ink+'" stroke-width="4" '+extra+'/>';
const rg=(x,y,s,body,angle=0)=>'<g transform="translate('+x+' '+y+') rotate('+angle+') scale('+s+')">'+body+'</g>';
const rm=(cls,body)=>'<g class="'+cls+'">'+body+'</g>';
const rd=(x,y,r,color=RAD.yellow)=>rc(x,y,r,color,'none');
const rs=(x,y,s=1,color=RAD.blue)=>rg(x,y,s,rp('M0-9L3-3L9 0L3 3L0 9L-3 3L-9 0L-3-3Z',RAD.white,color));
const rt=(x,y,label,size=16)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+RAD.blue+'" font-family="Arial,sans-serif" font-size="'+size+'" font-weight="700" letter-spacing=".6">'+rx(label)+'</text>';
function backdrop(answer){
  return rc(180,171,129,RAD.ice,'none')+rp('M48 302H313','none',RAD.line)+rd(45,105,7)+rd(306,81,4.5)+rd(310,267,3.5)+rs(51,268,.65,RAD.powder)+(answer?rs(298,123,.7):'');
}
function paper(x,y,s=.8,answer=false){
  return rg(x,y,s,rr(0,0,87,117,12)+rr(24,-8,39,18,5,RAD.blue)+rc(43,37,18,RAD.ice,'none')+rp('M32 28V46H54V28Z','none',RAD.blue)+rp('M37 34H49M37 40H45','none',RAD.powder)+(answer?rp('M17 69H67','none',RAD.yellow,'stroke-width="8"'):'')+rp('M17 70H68M17 85H59M17 100H66','none',RAD.powder)+(answer?rp('M73 17V39L66 34L59 39V17Z',RAD.yellow,RAD.blue):''));
}
function bubbles(x,y,s=1){
  return rg(x,y,s,rm('rad-drift',rc(0,0,4,'none',RAD.blue)+rc(15,-21,3,'none',RAD.powder)));
}
function magnifier(x,y,s=1){
  return rg(x,y,s,rm('rad-float',rc(0,0,32,RAD.white,RAD.blue)+rp('M23 24L51 53','none',RAD.ink)+rp('M29 31L47 50','none',RAD.blue)+rp('M-17-12Q-8-22 6-19','none',RAD.powder)));
}
function person(x,y,s=1){
  return rg(x,y,s,rc(0,0,44,RAD.white,RAD.blue)+rc(0,-9,12,RAD.white,RAD.ink)+rp('M-24 25C-23 0 23 0 24 25','none',RAD.ink)+rp('M-12 30H12','none',RAD.powder));
}
function conversation(x,y,s=1){
  return rg(x,y,s,rm('rad-float',rr(-36,-27,72,46,13,RAD.white)+rp('M-12 19L-23 31L-25 17',RAD.white)+rp('M-18-10H18M-18 2H8','none',RAD.blue)));
}
function calendar(x,y,s=1,answer=false){
  return rg(x,y,s,rr(0,0,114,116,15)+rp('M0 33H114','none',RAD.blue)+rp('M30-8V13M83-8V13','none',RAD.blue)+[23,48,74].map(cx=>[54,79].map(cy=>rd(cx,cy,4,RAD.powder)).join('')).join('')+(answer?rp('M20 100H91','none',RAD.yellow,'stroke-width="7"'):rp('M20 100H91','none',RAD.powder)));
}
function magnet(x,y,s=1){
  return rg(x,y,s,rp('M-34-32V7C-34 53 34 53 34 7V-32H14V7C14 25-14 25-14 7V-32Z',RAD.white,RAD.blue)+rp('M-34-13H-14M14-13H34','none',RAD.blue)+rp('M-34-32H-14V-14H-34Z',RAD.yellow)+rp('M14-32H34V-14H14Z',RAD.powder));
}
function scanner(x,y,s=1,label='MRI',round=false){
  return rg(x,y,s,(round?rp('M13 123V71C13-14 135-14 135 71V123Z',RAD.white):rr(0,0,148,144,31,RAD.white))+rc(74,70,45,RAD.white,RAD.blue)+rc(74,70,32,RAD.ice,RAD.powder)+rr(60,109,99,18,7,RAD.white)+rp('M85 127V162M144 127V162M72 163H154','none',RAD.ink)+rd(15,123,3,RAD.blue)+rt(74,17,label,15));
}
function imageFrame(x,y,s=1,answer=false,mode='section'){
  let picture;
  if(mode==='body')picture=rc(62,38,12,RAD.white,RAD.blue)+rp('M50 56Q43 59 40 75L34 103M74 56Q81 59 84 75L90 103M50 58L48 98L43 126M74 58L76 98L81 126M48 98H76','none',RAD.blue);
  else if(mode==='bone')picture=rp('M43 36C28 25 20 46 36 52L57 98C50 114 70 122 77 108C92 115 102 94 85 89L64 44C71 27 50 20 43 36Z',RAD.white,RAD.blue)+rp('M49 52L69 91','none',RAD.powder);
  else picture=re(62,67,39,43,RAD.ice,RAD.blue)+rp('M62 24V110M23 67H101','none',RAD.powder)+rc(62,67,13,RAD.white,RAD.blue);
  return rg(x,y,s,rr(0,0,124,160,13,RAD.white)+rr(10,10,104,125,8,RAD.ice)+picture+rp('M20 147H64M80 147H104','none',answer?RAD.blue:RAD.powder)+(answer?rp('M105 16V36L98 31L91 36V16Z',RAD.yellow,RAD.blue):''));
}
function deviceCard(x,y,s=1){
  return rg(x,y,s,rm('rad-sway',rr(0,0,128,91,12)+rr(13,18,47,51,8,RAD.ice)+rp('M27 27H45V58H27Z',RAD.white,RAD.blue)+rc(36,34,3,RAD.yellow,'none')+rp('M31 45H41M73 25H110M73 40H103M73 55H110M73 70H97','none',RAD.powder)+rp('M10 78H59','none',RAD.blue)));
}
function vial(x,y,s=1){
  return rg(x,y,s,rr(0,15,62,104,11,RAD.white)+rr(8,0,46,23,5,RAD.blue)+rr(10,48,42,38,6,RAD.ice)+rp('M11 101H51','none',RAD.powder)+rp('M31 57V77M21 67H41','none',RAD.blue));
}
function shell(x,y,s=1){
  return rg(x,y,s,rm('rad-sway',rp('M-35 16C-68-8-42-44-19-38C-14-54 14-54 20-38C44-44 67-9 35 16L15 38H-15Z',RAD.white,RAD.blue)+rp('M0-39V29M-21-30L-7 29M21-30L7 29M-39-14L-15 29M39-14L15 29','none',RAD.powder)+rp('M-16 29H16V43H-16Z',RAD.yellow)));
}
function kidney(x,y,s=1,mirror=false){
  return rg(x,y,s,'<g'+(mirror?' transform="scale(-1 1)"':'')+'>'+rp('M12-49C-29-60-56-18-49 18C-44 52-13 63 11 43C25 32 21 9 8 4C-8-3-8-19 5-24C22-30 28-42 12-49Z',RAD.white,RAD.ink)+rp('M-25-27Q-43 0-25 29','none',RAD.powder)+rp('M7 4L30 3','none',RAD.blue)+'</g>');
}
function pregnancy(x,y,s=1){
  return rg(x,y,s,rc(55,25,17,RAD.white,RAD.ink)+rp('M46 43L45 59M63 43L65 58','none',RAD.ink)+rp('M45 57C26 65 23 84 28 112L16 164H114L103 132C129 116 117 80 84 74L66 58Z',RAD.white)+rp('M54 70Q62 97 95 111M95 111L107 111','none',RAD.blue)+rp('M84 75Q107 83 110 101','none',RAD.powder)+rp('M43 164V197M84 164V197M33 198H48M78 198H94','none',RAD.ink)+rp('M31 145H96','none',RAD.powder));
}
function ultrasound(x,y,s=1){
  return rg(x,y,s,rr(0,0,145,105,14,RAD.white)+rr(12,12,121,75,8,RAD.ice)+rp('M21 66Q42 40 68 62Q93 84 123 52M24 43Q49 24 73 38Q98 52 121 34','none',RAD.powder)+rp('M35 74Q50 61 69 71','none',RAD.blue)+rp('M57 106V127M89 106V127','none',RAD.ink)+rp('M-2 127H147L156 151H-10Z',RAD.white)+rp('M18 138H115M17 151V186M130 151V186M17 186H131','none',RAD.ink)+rc(25,193,7,RAD.white,RAD.blue)+rc(122,193,7,RAD.white,RAD.blue));
}
function probe(x,y,s=1){
  return rg(x,y,s,rr(-18,-35,36,67,11,RAD.white)+rr(-23,24,46,16,6,RAD.powder)+rp('M-7-19H7M-7-8H7','none',RAD.powder)+rp('M0-35C0-69 52-56 40-15C32 9 41 42 57 57','none',RAD.blue),-15);
}
function specimen(x,y,s=1){
  return rg(x,y,s,rp('M4 15L10 101Q43 111 76 101L82 15Z',RAD.white)+rr(0,0,86,20,5,RAD.blue)+rp('M11 64Q43 56 75 64L73 97Q43 105 13 97Z',RAD.powder,'none')+rr(21,31,45,27,5,RAD.white)+rp('M31 44H55','none',RAD.line)+rc(34,82,8,RAD.yellow,RAD.ink)+rc(49,86,6,RAD.white,RAD.ink));
}
function microscope(x,y,s=1){
  return rg(x,y,s,rp('M69 44Q132 50 132 110Q129 150 83 155','none',RAD.ink)+rp('M80 51Q117 58 117 105','none',RAD.powder)+rg(55,21,1,rr(-15,-8,31,67,7,RAD.white)+rr(-21,-15,43,16,4,RAD.blue)+rp('M-12 60H12','none',RAD.ink),31)+rp('M32 112H90M54 112V143','none',RAD.ink)+rr(40,104,53,9,3,RAD.powder)+rc(116,106,11,RAD.yellow,RAD.ink)+rp('M54 145Q44 162 16 166L15 180H141L139 167Q104 164 94 145Z',RAD.white));
}
const RAD_SCENES={
  mri_radiation:{
    title:'MRI and CT use different imaging methods',
    description:'A labelled MRI scanner sits beside a magnet symbol and an abstract scan frame. The scene illustrates different imaging methods without a radiation dose, a risk comparison or an automatic safety badge.',
    draw:answer=>scanner(53,97,.94,'MRI')+magnet(264,108,.59)+imageFrame(235,177,.6,answer)+bubbles(70,268,.75)
  },
  radiation_residue:{
    title:'X rays and CT do not leave someone radioactive',
    description:'A conceptual bone image sits beside a neutral person symbol and review sheet. No radiation rays, glowing person or countdown is shown. Separate nuclear medicine instructions are not represented by this scene.',
    draw:answer=>imageFrame(61,87,1.08,answer,'bone')+person(265,120,.72)+paper(239,205,.72,answer)+bubbles(90,275,.75)
  },
  pregnancy:{
    title:'Imaging in pregnancy requires an individual discussion',
    description:'A restrained pregnancy outline sits beside a calendar and clinical review sheet. The answer highlights review rather than marking every scan safe or unsafe. No fetal image, gestational age or treatment decision is depicted.',
    draw:answer=>pregnancy(57,69,1.03)+calendar(229,80,.66,answer)+paper(237,196,.77,answer)+rs(197,263,.75)
  },
  mri_metal:{
    title:'MRI screening depends on the exact implant and its conditions',
    description:'An implant identification card sits beside a magnet symbol and screening sheet. No device is crossed out, approved or pulled toward the magnet. The answer adds review details, not MRI clearance.',
    draw:answer=>deviceCard(56,100,1.14)+magnet(260,113,.7)+paper(231,204,.76,answer)+rp('M105 220Q133 251 191 253','none',RAD.powder)+bubbles(68,264,.72)
  },
  contrast_allergy:{
    title:'Contrast decisions use the actual reaction history',
    description:'A shellfish symbol sits beside a contrast vial and medical history sheet. The shell and vial remain separate. No allergy reaction or guarantee of safety is shown.',
    draw:answer=>shell(122,113,.92)+vial(78,174,.86)+paper(230,151,.88,answer)+bubbles(195,87,.72)
  },
  kidney_contrast:{
    title:'Contrast and kidney function need an individual assessment',
    description:'Two kidney outlines sit beside a contrast vial and clinical review sheet. The kidneys never change colour or show damage, and the answer does not guarantee that contrast is safe for a particular person.',
    draw:answer=>kidney(110,135,.76)+kidney(171,135,.76,true)+rp('M133 139V223M150 139V223','none',RAD.powder)+vial(70,222,.53)+paper(232,161,.9,answer)+bubbles(257,98,.76)
  },
  whole_body:{
    title:'Screening should fit the person and the clinical question',
    description:'A whole body outline inside an imaging frame sits beside a magnifier and review sheet. There are no abnormal markers or all clear result. The answer highlights an individual review without prescribing a screening programme.',
    draw:answer=>imageFrame(60,85,1.12,answer,'body')+magnifier(270,103,.69)+paper(236,192,.76,answer)+bubbles(195,267,.65)
  },
  better_scan:{
    title:'MRI and CT answer different clinical questions',
    description:'Labelled MRI and CT scanners sit side by side above a shared review sheet. Both have equal visual weight. No scanner is crowned, crossed out or marked as the universal best choice.',
    draw:answer=>scanner(48,116,.76,'MRI')+scanner(196,116,.76,'CT',true)+rp('M106 93H254M180 93V75','none',RAD.powder)+paper(154,251,.43,answer)+rs(107,263,.7)+bubbles(281,268,.65)
  },
  normal_scan:{
    title:'A scan result is one part of the clinical picture',
    description:'An abstract scan report sits beside a conversation bubble, person symbol and review sheet. No all clear stamp or diagnosis is shown. The answer adds reviewed information while retaining the clinical conversation.',
    draw:answer=>imageFrame(61,87,1.08,answer)+conversation(262,98,.85)+person(262,176,.64)+paper(239,232,.54,answer)+bubbles(195,267,.7)
  },
  ultrasound_safety:{
    title:'Ultrasound should have an appropriate purpose and trained operator',
    description:'An ultrasound machine with a static abstract image sits beside a probe and review sheet. There is no heartbeat trace, fetal growth animation, numerical reading or instruction to repeat scans.',
    draw:answer=>ultrasound(57,91,.95)+probe(257,145,.75)+paper(243,227,.54,answer)+bubbles(214,86,.7)
  },
  biopsy:{
    title:'Imaging and tissue samples can provide different information',
    description:'An imaging frame sits beside a specimen container, microscope and review sheet. The specimen stays sealed. No needle, diagnosis or automatic need for biopsy is depicted.',
    draw:answer=>imageFrame(57,84,.77,answer)+specimen(105,216,.63)+microscope(196,85,.8)+paper(268,241,.43,answer)+bubbles(67,243,.64)
  }
};
function sceneFor(id,revealed=false){
  const scene=RAD_SCENES[id]||RAD_SCENES.mri_radiation;
  const uid='rad-scene-'+(++radSerial);
  return '<svg xmlns="http://www.w3.org/2000/svg" class="radiology-art" viewBox="0 0 360 340" role="img" aria-labelledby="'+uid+'-title '+uid+'-desc" focusable="false" data-scene="'+rx(id)+'" data-state="'+(revealed?'answer':'myth')+'"><title id="'+uid+'-title">'+rx(scene.title)+'</title><desc id="'+uid+'-desc">'+rx(scene.description)+'</desc>'+backdrop(revealed)+scene.draw(!!revealed)+'</svg>';
}
function logoRadiology({decorative=true}={}){
  const uid='rad-logo-'+(++radSerial);
  const attrs=decorative?'aria-hidden="true"':'role="img" aria-labelledby="'+uid+'"';
  return '<svg xmlns="http://www.w3.org/2000/svg" class="radiology-art radiology-logo" viewBox="0 0 100 108" '+attrs+' focusable="false">'+(decorative?'':'<title id="'+uid+'">Imaging, ready for closer understanding</title>')+'<ellipse class="rad-logo-shadow" cx="50" cy="97" rx="28" ry="4" fill="'+RAD.ink+'" opacity=".13"/><g class="rad-logo-float">'+imageFrame(18,12,.51,false)+rs(84,18,.35)+rd(12,77,3,RAD.blue)+'</g></svg>';
}
const sceneCSS=[
'.radiology-art{display:block;overflow:visible;isolation:isolate;width:100%;height:auto}',
'.radiology-art .rad-float,.radiology-art .rad-sway,.radiology-art .rad-drift,.radiology-art .rad-logo-float,.radiology-art .rad-logo-shadow{transform-box:fill-box;transform-origin:center}',
'[data-motion="on"] .radiology-art .rad-float{animation:rad-soft-float 8.4s ease-in-out -1.1s infinite}',
'[data-motion="on"] .radiology-art .rad-sway{animation:rad-soft-sway 8.8s ease-in-out -1.6s infinite;transform-origin:50% 90%}',
'[data-motion="on"] .radiology-art .rad-drift{animation:rad-soft-drift 9.6s ease-in-out -2.2s infinite}',
'[data-motion="on"] .radiology-art .rad-logo-float{animation:rad-logo-float 7.6s ease-in-out infinite}',
'[data-motion="on"] .radiology-art .rad-logo-shadow{animation:rad-logo-shadow 7.6s ease-in-out infinite}',
'[data-motion="off"] .radiology-art *,.radiology-art[data-motion="off"] *{animation:none!important;transition:none!important}',
'@keyframes rad-soft-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}',
'@keyframes rad-soft-sway{0%,100%{transform:rotate(-1.5deg)}50%{transform:rotate(1.5deg)}}',
'@keyframes rad-soft-drift{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}',
'@keyframes rad-logo-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}',
'@keyframes rad-logo-shadow{0%,100%{transform:scaleX(1)}50%{transform:scaleX(.9)}}',
'@media(prefers-reduced-motion:reduce){.radiology-art *{animation:none!important;transition:none!important}}'
].join('\n');

const SCENE_CSS=sceneCSS;
/* Build-time constants: MYTHS, STYLE, SCENE_CSS, sceneFor(), logoRadiology(), FONT_URL, DISPLAY_FONT_URL. */
(() => {
  'use strict';
  const TAG = 'digidr-radiology-myths';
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
  class RadiologyMyths extends HTMLElement {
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
      this.storeKey = 'digidr-radiology-myth-deck:v1:' + (this.getAttribute('storage-key') || 'default');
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
        '<section class="widget" aria-label="DigiDr Radiology Myth Busters">' +
          '<div class="main-layout">' +
            '<div class="intro">' +
              '<p class="eyebrow">The radiology edition <span aria-hidden="true">·</span> By DigiDr</p>' +
              '<div class="identity" aria-label="Myth Busters">' +
                '<div class="logo-tile" aria-hidden="true">' + logoRadiology() + '</div>' +
                '<button type="button" class="wordmark" data-action="replay" aria-label="Replay the Myth Busters celebration" title="Replay the celebration">' +
                  '<span class="wordmark-check" aria-hidden="true">' + icon('check') + '</span>' +
                  '<span class="myth-word" aria-hidden="true">MYTH</span>' +
                  '<span class="busters" aria-hidden="true">' + 'BUSTERS'.split('').map(x => '<span>' + x + '</span>').join('') + '</span>' +
                '</button>' +
              '</div>' +
              '<h1>' + MYTHS.length + ' imaging myths.<span>Facts that matter.</span></h1>' +
              '<p class="intro-description">Things you’ve heard.<br>Answers worth knowing.</p>' +
              '<p class="how-to"><span>' + icon('spark') + '</span>Pick a myth. Reveal the answer.</p>' +
              '<section class="add-section" aria-labelledby="add-title">' +
                '<div class="add-heading"><div class="question-tile" aria-hidden="true">?</div><div class="add-copy"><p class="eyebrow">Keep the curiosity going</p><h2 id="add-title">Heard another myth?</h2></div></div>' +
                '<p class="add-description">Save something you’ve heard for a better conversation with your radiologist.</p>' +
                '<button class="primary" type="button" data-action="add">Add your myth ' + icon('plus') + '</button>' +
              '</section>' +
              '<button type="button" class="text-button motion-control" data-action="motion"></button>' +
            '</div>' +
            '<section class="deck" aria-label="Explore medical imaging myths">' +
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
          '<footer class="widget-footer"><span class="footer-education">' + icon('book') + 'General medical imaging education. Content awaits clinician review.</span><button type="button" data-action="about">About these myths</button></footer>' +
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
      this.$('.mine-content').innerHTML='<div class="mine-intro"><span class="mine-emblem">'+icon('chat')+'</span><h2>Your myths. Your next conversation.</h2><p>Saved on this device. Copy a myth to discuss with your radiologist.</p></div><div class="saved-list">' +
        this.local.suggestions.map(s=>'<article class="saved-item"><span class="saved-label">'+(s.kind==='community'?'Future topic':'For my radiologist')+'</span><p>'+esc(s.claim)+'</p><small>'+(s.delivery==='submitted'?'Submitted for review · Local copy':'Saved locally · Not sent')+'</small><div class="saved-tools"><button type="button" data-action="copy" data-id="'+esc(s.id)+'">'+icon('copy')+'Copy myth</button><button type="button" data-action="delete" data-id="'+esc(s.id)+'">'+icon('trash')+'Delete local copy</button></div></article>').join('') +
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
        '<nav class="myth-menu" aria-label="All ' + MYTHS.length + ' imaging myths">'+MYTHS.map((m,i)=>'<button type="button" data-action="jump" data-index="'+i+'"><span class="menu-number">'+String(i+1).padStart(2,'0')+'</span><span><span class="menu-topic">'+esc(m.category)+'</span><span class="menu-myth">'+esc(m.myth)+'</span></span>'+(this.local.seen.includes(m.id)?'<span class="menu-check" aria-label="Discovered">'+icon('check')+'</span>':'')+'</button>').join('')+'</nav>');
    }
    openForm() {
      this.openModal(this.modalHead('Heard another myth?','Save a claim you would like to understand better.')+
        '<form class="myth-form" data-delivery="'+(this._transport?'live':'local')+'"><label class="field-label" for="myth-claim">The myth I heard</label><textarea id="myth-claim" name="claim" minlength="10" maxlength="240" required placeholder="I’ve heard that MRI uses the same radiation as CT." aria-describedby="claim-help" autofocus></textarea><div class="field-meta"><span id="claim-help">Keep it general. Leave out personal health details.</span><span class="char-count">0 / 240</span></div><fieldset><legend class="field-label">Save it for</legend><div class="choices"><label class="choice"><input type="radio" name="kind" value="doctor" checked>My radiologist<small>A conversation at my next visit.</small></label><label class="choice"><input type="radio" name="kind" value="community">A future myth card<small>A topic to consider after review.</small></label></div></fieldset><p class="form-note">'+(this._transport?'Your submission starts private. A future topic may be reviewed for publication without personal details. This is not an urgent care service.':'Saved on this device only. Anyone using this browser profile can see it. Nothing is sent to a doctor or published. You can copy it for your next visit.')+'</p><p class="form-error" role="alert" hidden></p><div class="form-actions"><button type="button" class="text-button" data-action="close">Cancel</button><button type="submit" class="primary">'+(this._transport?'Submit my myth':'Save my myth')+icon('plus')+'</button></div></form>');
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
            '<div class="success"><div class="success-icon">'+icon('check')+'</div><p>'+(transport?'Your myth is in the private review queue. It is not published automatically.':persisted?'You’ll find it in Mine. Copy it whenever you’re ready to discuss it with your radiologist. Nothing has been sent or published.':'Device storage is unavailable. Copy your myth before closing this page. Nothing has been sent or published.')+'</p><button class="primary" type="button" data-action="saved">View in Mine '+icon('chat')+'</button></div>');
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
        '<div class="about-copy"><p><strong>Selected for patient relevance.</strong> These ' + MYTHS.length + ' myths are an editorial selection, not a popularity ranking or a patient survey. Card numbers show their position in the collection.</p><p><strong>Evidence you can open.</strong> Each answer links to a medical imaging authority or primary source. This is a patient education draft for clinician review, not a diagnosis or personal treatment plan.</p><p><strong>A vote means worth exploring.</strong> It does not mean that the myth is true. '+(this._transport?'Counts come from the connected service.':'Preview votes begin at zero and reflect only your choices on this device. No community totals are invented.')+'</p><p><strong>Your saved myths.</strong> '+(this._transport?'The connected clinic service handles submissions according to its privacy policy. Deleting a local copy does not delete a submitted server record.':'This preview has no account, analytics or server submission. Votes and saved myths use this browser’s storage. Anyone using the same browser can see them.')+'</p></div>');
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
  customElements.define(TAG,RadiologyMyths);
})();

})();
