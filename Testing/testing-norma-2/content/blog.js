// The first post is featured. Keep each slug unique and stable for shared links.
// Card previews use the opening text of the article body.
// Use paths relative to the page. The further-reading source is optional.
// Map backend rich text to bodyHtml instead of sections, or supply HTML in
// section paragraphs. Pass data as JSON, never interpolate HTML into a script.
// Preview dates use local creation dates. Supply publishedAt (or uploadedAt)
// and optional updatedAt as YYYY-MM-DD or ISO timestamps.
window.DigiDrBlogPosts = [
  {
    "slug": "before-surgery",
    "publishedAt": "2026-12-30",
    "updatedAt": "2027-01-01",
    "category": "Before surgery",
    "title": "What will your anaesthetist ask before surgery?",
    "image": "assets/consultation.webp",
    "imageWidth": 1152,
    "imageHeight": 768,
    "focus": "top",
    "alt": "A patient speaking with her doctor in a consultation room",
    "bodyHtml": [
      "<p>You might expect questions about your heart or lungs. A loose tooth, a herbal supplement or a bout of sickness after a previous operation can be just as useful to mention when you meet your anaesthetist.</p>",
      "<h2>How do you feel on an ordinary day?</h2>",
      "<p>Your anaesthetist may ask about <strong>everyday activities</strong>. A few details about your usual walk can be more useful than saying you feel <em>fairly fit</em>.</p>",
      "<blockquote>“I walk to the market most days. On the way home, I usually stop once to catch my breath on the hill.”</blockquote>",
      "<p>If something has changed, mention <u>when you first noticed it</u>. You can also read the <a href=\"https://www.nnuh.nhs.uk/departments/anaesthetics/\">hospital’s guide to anaesthesia</a> before your appointment.</p>",
      "<h2>What happened last time?</h2>",
      "<p>It can help to make a <b>short list</b> of things you remember from a previous operation.</p>",
      "<ul><li>What the operation was and roughly when it took place</li><li>How you felt when you woke up<ul><li>For example, <i>“I felt sick on the way back to the ward.”</i></li></ul></li><li>Anything you would like to discuss this time</li></ul>",
      "<h3>Keep your notes up to date</h3>",
      "<p>When a detail changes, cross out the old entry and write in the new one. For example, <s>Monday afternoon</s> <ins>Tuesday morning</ins>. <mark>Bring the latest copy</mark> with you.</p>",
      "<h2>What would you like to ask?</h2>",
      "<ol><li>Which medicines should I take on the day of surgery?</li><li>What choices do I have for pain relief?</li><li>Who can I contact if I have another question?</li></ol>",
      "<h3>A simple appointment planner</h3>",
      "<table><thead><tr><th>When</th><th>What to write down</th></tr></thead><tbody><tr><td>Before the visit</td><td>Medicines, allergies and questions</td></tr><tr><td>During the visit</td><td>Instructions from your care team</td></tr><tr><td>After the visit</td><td>Next appointment and contact number</td></tr></tbody></table>",
      "<p>If you keep notes on your phone, save them under a name you can find easily, such as <code>My surgery notes</code>.</p>",
      "<pre><code>1. My main question",
      "2. What we agreed",
      "3. Who to call</code></pre>",
      "<p><small>Example notes for a 1<sup>st</sup> appointment. If a term such as O<sub>2</sub> is unfamiliar, ask your team to explain it.</small></p>"
    ].join("\n"),
    "source": {
      "label": "Norfolk and Norwich University Hospitals · Anaesthetics",
      "url": "https://www.nnuh.nhs.uk/departments/anaesthetics/"
    }
  },
  {
    "slug": "general-and-regional-anaesthesia",
    "publishedAt": "2026-12-30",
    "category": "Anaesthesia",
    "title": "How do general and regional anaesthesia differ?",
    "image": "assets/mask.webp",
    "focus": "bottom",
    "alt": "A clear anaesthetic mask with a blue breathing tube",
    "sections": [
      { "paragraphs": ["Imagine you need an operation on your hand. Your anaesthetist might offer to numb your arm, give you a general anaesthetic or use both together. Each option changes what you might experience during surgery and afterwards."] },
      {
        "heading": "What does a nerve block feel like?",
        "paragraphs": [
          "A nerve block is one form of regional anaesthesia. For hand surgery, the anaesthetist can inject local anaesthetic around the nerves that carry signals from your arm. The injection may be near your collarbone, some distance from your hand.",
          "As the block takes effect, your arm may feel warm, tingly and then heavy. Your anaesthetist checks that the area is numb before surgery starts. If you’re awake, you may still notice pressure or feel someone move your arm."
        ]
      },
      {
        "heading": "Will you be awake?",
        "paragraphs": [
          "With a block alone, you can stay awake and speak to the team. A screen usually keeps the operation out of view. If you’d prefer to feel more relaxed, light sedation may be an option. It can make you drowsy while you remain able to respond.",
          "A general anaesthetic makes you unconscious. Your anaesthetist gives medicines to keep you in that state during the operation and monitors your breathing and circulation throughout."
        ]
      },
      {
        "heading": "Why might the team suggest both?",
        "paragraphs": [
          "The effects of a nerve block can continue for several hours after surgery. Even if you have a general anaesthetic, the block may still be easing pain in your hand when you wake up.",
          "Which options suit you depends on the operation, your health and your preferences. If a block is part of the plan, two practical questions are how long your arm might feel numb and what pain relief is available as feeling returns."
        ]
      }
    ],
    "source": {
      "label": "University Hospitals Sussex · Regional anaesthesia for upper limb surgery",
      "url": "https://www.uhsussex.nhs.uk/resources/regional-anaesthesia-upper-limb-surgery/"
    }
  },
  {
    "slug": "theatre-monitors",
    "publishedAt": "2026-12-30",
    "category": "In theatre",
    "title": "What do the monitors in theatre measure?",
    "image": "assets/hero.webp",
    "alt": "An anaesthetic workstation beside an operating table",
    "sections": [
      { "paragraphs": ["A clip slips over your fingertip, a cuff tightens around your arm and a steady beep starts up nearby. These may be the first things you notice in theatre, even before you receive any anaesthetic."] },
      {
        "heading": "The light inside the finger clip",
        "paragraphs": [
          "The clip is a pulse oximeter. It shines light through your fingertip to estimate how much oxygen your blood is carrying. It also measures your pulse. A single clip can supply both readings without a blood sample.",
          "If you hear a regular beep, you may be listening to your own pulse. The sound lets the anaesthetist follow the beat even while looking away from the screen."
        ]
      },
      {
        "heading": "Why the cuff keeps tightening",
        "paragraphs": [
          "The blood pressure cuff works much like the one you might have worn at a clinic. It fills with air, gives your upper arm a firm squeeze and then loosens again. A few minutes later, you may feel the same squeeze.",
          "Each cycle gives the team a fresh blood pressure reading. Your anaesthetist can compare it with earlier readings to see how your circulation is changing as the operation progresses."
        ]
      },
      {
        "heading": "The moving line on the screen",
        "paragraphs": [
          "Small sticky patches on your chest pick up the electrical signals that make your heart beat. Wires carry those signals to a monitor, which draws a line called an electrocardiogram, or ECG. Its pattern shows the speed and rhythm of your heartbeat.",
          "Your anaesthetist looks at these readings together, alongside your breathing and what’s happening during the operation. That information helps them decide when to adjust the anaesthetic or give fluids. For some operations, they may use additional monitors too."
        ]
      }
    ],
    "source": {
      "label": "Chelsea and Westminster Hospital · Anaesthesia explained",
      "url": "https://www.chelwest.nhs.uk/your-visit/patient-leaflets/surgery-services/anaesthesia-explained-information-for-patients-relatives-and-friends"
    }
  },
  {
    "slug": "recovery-room",
    "publishedAt": "2026-12-30",
    "category": "Recovery",
    "title": "Your first few minutes in the recovery room",
    "image": "assets/gallery-2.webp",
    "focus": "top",
    "alt": "A recovery bay with bedside monitors and a hospital bed",
    "sections": [
      { "paragraphs": ["Your first clear memory after a general anaesthetic might be a nurse saying your name or the feel of an oxygen mask on your face. What happens between that moment and the journey back to the ward?"] },
      {
        "heading": "The first few minutes",
        "paragraphs": [
          "As the anaesthetic wears off, you may feel groggy and take a little time to recognise your surroundings. A recovery nurse looks after you while you wake up. You might be getting extra oxygen through a clear mask or small tubes at your nose.",
          "Some of the equipment may look familiar from before the operation. The team continues to check your pulse, blood pressure and oxygen levels. They also check your temperature and can offer a warming blanket if you feel cold."
        ]
      },
      {
        "heading": "Finding words for how you feel",
        "paragraphs": [
          "A dry mouth, a scratchy throat or a wave of nausea can be hard to describe when you’re still sleepy. A few words are enough to start the conversation. The nurse can ask follow-up questions and may offer medicine for sickness.",
          "If you’re in pain, it helps the team to hear about it early. A simple description such as “It hurts here when I take a deep breath” tells the nurse where you feel it and what makes it worse."
        ]
      },
      {
        "heading": "When can you leave recovery?",
        "paragraphs": [
          "Being awake is one part of the decision. The team also checks that your breathing and other observations are stable before you go back to the ward. The time this takes varies from person to person.",
          "A move to the ward and the decision to go home are separate steps. Before you leave hospital, there’s a chance to ask what to expect at home, how to manage pain and who to contact if you have concerns."
        ]
      }
    ],
    "source": {
      "label": "NHS · After surgery",
      "url": "https://www.nhs.uk/tests-and-treatments/having-surgery/afterwards/"
    }
  },
  {
    "slug": "going-home-after-surgery",
    "publishedAt": "2027-01-01",
    "category": "Going home",
    "title": "What to ask before you leave hospital",
    "image": "assets/gallery-5.webp",
    "alt": "A pen and a closed folder on a consultation desk",
    "sections": [
      { "paragraphs": ["Your lift is on the way and the nurse has handed you a discharge letter. Before you pack it away, take a moment to talk through what happens when you get home."] },
      {
        "heading": "What should I expect tonight?",
        "paragraphs": [
          "Ask your team to describe how you might feel during the first evening after your operation. Find out which changes they would expect and which ones mean you should get help straight away.",
          "Walk them through your usual routine. If your bedroom is upstairs or you live alone, ask what help you’ll need and how long someone should stay with you."
        ]
      },
      {
        "heading": "When is my next dose due?",
        "paragraphs": [
          "If you’re taking pain relief home, ask the nurse to write down what you last received in hospital and when your next dose is due. It’s easier to follow a plan with a time on it when you’re tired.",
          "Go through your usual medicines too. If you paused one before surgery, check when to restart it and where to find that instruction in your discharge letter."
        ]
      },
      {
        "heading": "Who can I call after hours?",
        "paragraphs": [
          "Try asking a specific question, such as “If I’m worried about my dressing on Saturday evening, who should I call?” Save the number and check what to do if the service is closed.",
          "Finally, check whether you already have a follow-up appointment or need to arrange one. If someone is helping you at home, show them where you’ve put the instructions and contact details."
        ]
      }
    ],
    "source": {
      "label": "NHS · After surgery",
      "url": "https://www.nhs.uk/tests-and-treatments/having-surgery/afterwards/"
    }
  }
];
