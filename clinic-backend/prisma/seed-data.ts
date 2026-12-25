// General dental information: the clinic's dentists should review it before it goes live.
export const services = [
  {
    slug: "dental-implants",
    name: "Dental implants",
    category: "Replace teeth",
    visits: "Several visits over months",
    description: "A fixed replacement for a missing tooth, root included.",
    what: [
      "An implant is a small post placed in the jawbone to act as a tooth root. Once it has healed, a crown, bridge or denture is fixed on top."
    ],
    why: [
      "It fills the gap without cutting down the teeth beside it.",
      "It helps preserve the jawbone where the tooth is missing."
    ],
    who: "Adults with one or more missing teeth, healthy gums and enough jawbone. The dentist checks this first.",
    steps: [
      {
        title: "Check and plan",
        text: "The dentist examines your mouth and jawbone and plans the position."
      },
      {
        title: "Place the implant",
        text: "The area is numbed and the implant is set into the jawbone."
      },
      {
        title: "Healing",
        text: "The bone joins to the implant. This takes about 3 to 9 months."
      },
      {
        title: "Fit the tooth",
        text: "The new tooth is fixed on top and your bite is checked."
      }
    ],
    before: [
      "Tell the dentist about your medicines, diabetes and any gum disease.",
      "If you smoke, ask for help to stop. Smoking slows healing."
    ],
    after: [
      "Some pain and swelling is normal at first.",
      "Brush, floss and come for regular checks.",
      "Call the clinic if you have fever, pus or a loose implant."
    ],
    faq: [
      {
        question: "How long does an implant last?",
        answer: "The implant can last a lifetime with good care. The tooth on top may need replacing sooner."
      }
    ]
  },
  {
    slug: "braces",
    name: "Braces",
    category: "Straighten teeth",
    visits: "Often 1 to 2 years",
    description: "Metal or ceramic braces to straighten teeth.",
    what: [
      "Braces use brackets and a wire to move teeth slowly into a better position. You can choose metal braces, or ceramic braces that are less noticeable."
    ],
    why: [
      "Straighter teeth are easier to clean.",
      "Braces can correct crowded teeth, gaps and a poor bite."
    ],
    who: "Teenagers and adults with crowded, crooked or widely spaced teeth.",
    steps: [
      {
        title: "Check and plan",
        text: "The dentist checks your teeth and bite and explains the options."
      },
      {
        title: "Fit the braces",
        text: "Brackets are glued to the teeth and joined with a wire."
      },
      {
        title: "Adjustments",
        text: "You come back regularly, often every 6 to 8 weeks."
      },
      {
        title: "Retainer",
        text: "When the braces come off, a retainer keeps the teeth in place."
      }
    ],
    before: [
      "Have any decay or gum problems treated first.",
      "Brush well before you come."
    ],
    after: [
      "Teeth can be sore for a few days after each adjustment.",
      "Avoid hard, sticky and crunchy food.",
      "Brush after meals and clean around the brackets."
    ],
    faq: [
      {
        question: "How long will I wear braces?",
        answer: "Often 1 to 2 years. It depends on how much your teeth need to move."
      }
    ]
  },
  {
    slug: "clear-aligners",
    name: "Clear aligners",
    category: "Straighten teeth",
    visits: "Several months or more",
    description: "Clear, removable trays that move teeth step by step.",
    what: [
      "Aligners are clear plastic trays made to fit your teeth. Each tray moves the teeth a little, then you change to the next one."
    ],
    why: [
      "They are hard to notice.",
      "You take them out to eat, brush and floss."
    ],
    who: "People with mild to moderate crowding or gaps. Some problems are treated better with braces.",
    steps: [
      {
        title: "Check and plan",
        text: "The dentist checks if aligners suit your teeth."
      },
      {
        title: "Scan or mould",
        text: "A record of your teeth is taken and your trays are made."
      },
      {
        title: "Wear the trays",
        text: "You wear them about 22 hours a day and change them on schedule, often every two weeks."
      },
      {
        title: "Retainer",
        text: "A retainer keeps the new position at the end."
      }
    ],
    before: [
      "Have any decay or gum problems treated first.",
      "Think about whether you can wear the trays all day."
    ],
    after: [
      "Expect some pressure for a few days with each new tray.",
      "Take trays out for food and any drink except water.",
      "Keep them in their case when they are out."
    ],
    faq: [
      {
        question: "Are aligners faster than braces?",
        answer: "Not always. Braces can be faster for harder problems. The dentist will tell you which suits you."
      }
    ]
  },
  {
    slug: "root-canal",
    name: "Root canal treatment",
    category: "Treat and repair",
    visits: "Often 2 or more visits",
    description: "Treats an infected tooth so you can keep it.",
    what: [
      "Root canal treatment removes infected tissue from inside a tooth. The space is cleaned and sealed, so the tooth can stay in your mouth."
    ],
    why: [
      "Deep decay or a crack can let infection reach the inside of the tooth.",
      "Without treatment, the tooth may have to be removed."
    ],
    who: "People with an infected or badly damaged tooth. Signs can include lasting toothache, pain when biting or swelling.",
    steps: [
      {
        title: "Numb the tooth",
        text: "A local anaesthetic is given so that you should not feel pain."
      },
      {
        title: "Remove the infection",
        text: "The dentist opens the tooth and takes out the infected tissue."
      },
      {
        title: "Clean and seal",
        text: "The canals are cleaned, shaped and filled."
      },
      {
        title: "Protect the tooth",
        text: "A filling or crown covers the tooth."
      }
    ],
    before: [
      "Tell the dentist about allergies and medicines.",
      "Eat before you come, unless you are told not to."
    ],
    after: [
      "Wait until the numbness is gone before you eat.",
      "The tooth can feel sore for a while.",
      "Come back for the final filling or crown. Do not leave it unfinished."
    ],
    faq: [
      {
        question: "Does it hurt?",
        answer: "The tooth is numbed first, so you should not feel pain during treatment. It can be sore afterwards."
      }
    ]
  },
  {
    slug: "tooth-filling",
    name: "Tooth filling",
    category: "Treat and repair",
    visits: "Usually 1 visit",
    description: "Repairs a decayed or chipped tooth.",
    what: [
      "A filling repairs a tooth damaged by decay or a small chip. The dentist removes the damaged part and fills the space."
    ],
    why: [
      "Decay does not repair itself once there is a hole.",
      "Treating it early can prevent toothache and bigger treatment."
    ],
    who: "Anyone with a cavity, a small chip or an old filling that has broken.",
    steps: [
      {
        title: "Check",
        text: "The dentist looks at the tooth and may take an X-ray."
      },
      {
        title: "Numb and clean",
        text: "The area is numbed if needed and the decay is removed."
      },
      {
        title: "Fill and shape",
        text: "The filling is placed, set and polished, and your bite is checked."
      }
    ],
    before: [
      "Tell the dentist which tooth hurts and when.",
      "Mention any allergies."
    ],
    after: [
      "Wait until the numbness is gone before you eat.",
      "Mild sensitivity can last a week or two.",
      "Call the clinic if the pain is strong or your bite feels wrong."
    ],
    faq: [
      {
        question: "Will the filling show?",
        answer: "Tooth-coloured (composite) material blends in. Ask the dentist what suits your tooth."
      }
    ]
  },
  {
    slug: "crowns-and-bridges",
    name: "Crowns and bridges",
    category: "Replace teeth",
    visits: "Usually 2 visits",
    description: "Covers a weak tooth or fills a gap between teeth.",
    what: [
      "A crown is a cap that covers a weak or broken tooth. A bridge fills a gap with a false tooth held by the teeth beside it."
    ],
    why: [
      "A crown protects a tooth that a filling cannot hold together, often after a root canal.",
      "A bridge fills the gap so you can chew better."
    ],
    who: "People with a badly broken tooth, or a gap with strong teeth on both sides.",
    steps: [
      {
        title: "Shape the tooth",
        text: "The area is numbed and the tooth is trimmed to make room."
      },
      {
        title: "Take a mould",
        text: "A mould or scan goes to the laboratory, and you wear a temporary cover."
      },
      {
        title: "Fit",
        text: "The new crown or bridge is checked for shape, colour and bite, then cemented."
      }
    ],
    before: [
      "Tell the dentist if you grind your teeth.",
      "Ask about the material choices."
    ],
    after: [
      "Avoid very hard or sticky food.",
      "Clean under a bridge every day.",
      "Call the clinic if it feels loose."
    ],
    faq: [
      {
        question: "How long do they last?",
        answer: "Often 5 to 15 years, and sometimes longer with good care."
      }
    ]
  },
  {
    slug: "dentures",
    name: "Dentures",
    category: "Replace teeth",
    visits: "Several visits",
    description: "Removable teeth: partial, flexible or complete.",
    what: [
      "Dentures are removable false teeth. A partial denture fills some gaps, and a complete denture replaces all the teeth in the upper or lower jaw."
    ],
    why: [
      "They help you eat and speak when teeth are missing.",
      "They support your lips and cheeks."
    ],
    who: "People who have lost several teeth or all of them.",
    steps: [
      {
        title: "Check and choose",
        text: "The dentist checks your gums and explains the types."
      },
      {
        title: "Take moulds",
        text: "Moulds of your mouth are used to make the denture."
      },
      {
        title: "Try and fit",
        text: "You try the denture and the dentist adjusts it until it sits well."
      }
    ],
    before: [
      "Bring your old denture if you have one.",
      "Tell the dentist what is hard to eat now."
    ],
    after: [
      "It can take weeks to get used to a new denture.",
      "Take it out at night and clean it every day.",
      "Come back if it rubs or feels loose."
    ],
    faq: [
      {
        question: "How long does a denture last?",
        answer: "About 7 to 10 years on average. The fit can change sooner, so have it checked."
      }
    ]
  },
  {
    slug: "tooth-extraction",
    name: "Tooth extraction",
    category: "Treat and repair",
    visits: "Usually 1 visit",
    description: "Safe removal of a tooth that cannot be saved.",
    what: [
      "An extraction is the removal of a tooth. Some teeth, such as a trapped wisdom tooth, need a small surgical procedure."
    ],
    why: [
      "Some teeth are too decayed, broken or loose to save.",
      "A wisdom tooth may need to come out if it keeps causing pain or infection."
    ],
    who: "People with a tooth that cannot be repaired. The dentist will look at ways to save it first.",
    steps: [
      {
        title: "Check",
        text: "The dentist examines the tooth and may take an X-ray."
      },
      {
        title: "Numb",
        text: "A local anaesthetic numbs the area. You may feel pressure, but should not feel pain."
      },
      {
        title: "Remove the tooth",
        text: "The tooth is loosened and taken out. You may need stitches."
      }
    ],
    before: [
      "Tell the dentist about blood thinners, heart problems and all your medicines.",
      "Do not stop any medicine on your own."
    ],
    after: [
      "Bite on the pad to stop bleeding.",
      "Do not smoke, and avoid alcohol and hot drinks at first.",
      "Eat soft food until chewing is comfortable.",
      "Call the clinic if bleeding does not stop or the pain gets worse."
    ],
    faq: [
      {
        question: "Should I replace the tooth?",
        answer: "Often it helps, but not always. Ask about an implant, bridge or denture."
      }
    ]
  },
  {
    slug: "check-up-and-cleaning",
    name: "Check-up and cleaning",
    category: "Treat and repair",
    visits: "1 visit, 30 to 60 minutes",
    description: "Finds problems early and removes hard tartar.",
    what: [
      "The dentist checks your teeth and gums, then removes plaque and hard tartar and polishes the teeth."
    ],
    why: [
      "Brushing cannot remove tartar once it has hardened.",
      "Early decay and gum disease are easier to treat."
    ],
    who: "Everyone, including children. Ask the dentist how often you should come.",
    steps: [
      {
        title: "Check",
        text: "The dentist looks at your teeth, gums and any sore spots."
      },
      {
        title: "Clean",
        text: "Plaque and tartar are removed from the teeth and along the gums."
      },
      {
        title: "Polish and advice",
        text: "The teeth are polished and you learn how to care for problem areas."
      }
    ],
    before: [
      "Brush as usual.",
      "Tell the dentist about bleeding gums or sensitive teeth."
    ],
    after: [
      "Teeth or gums can be sensitive for a few days.",
      "Keep brushing twice a day with fluoride toothpaste."
    ],
    faq: [
      {
        question: "How often should I have a cleaning?",
        answer: "Many dentists suggest every six months. You may need it more often if you have gum disease."
      }
    ]
  }
];

// Names were read from coats in the clinic's public photos and are not confirmed by the clinic.
// Days and times are samples. Every dentist is linked to every service until the clinic says otherwise.
export const doctors = [
  {
    slug: "kamal-pandey",
    name: "Dr. Kamal Pandey",
    specialty: "Dentist",
    about: "Qualifications, photo and a short introduction will be added by the clinic.",
    days: [
      0,
      1,
      2,
      3,
      4,
      5
    ],
    times: [
      "10:00",
      "11:00",
      "12:00",
      "14:00",
      "15:30",
      "17:00"
    ]
  },
  {
    slug: "ujjwal-ratna-tamrakar",
    name: "Dr. Ujjwal Ratna Tamrakar",
    specialty: "Dentist",
    about: "Qualifications, photo and a short introduction will be added by the clinic.",
    days: [
      0,
      2,
      4,
      5
    ],
    times: [
      "10:30",
      "12:30",
      "14:00",
      "16:00",
      "17:30"
    ]
  }
];

export const posts = [
  {
    slug: "toothache-when-to-see-a-dentist",
    title: "Toothache: when to see a dentist",
    excerpt: "What causes a toothache, and when it needs a dentist quickly.",
    publishedAt: "2026-12-14",
    body: [
      "A toothache is often caused by decay, a cracked tooth, a broken filling or gum disease. Rinsing with warm salt water can ease mild pain, but it does not fix the cause.",
      "See a dentist if the pain lasts more than two days, or if it hurts to bite or open your mouth.",
      "Get urgent help if you have fever, swelling in your face or jaw, or trouble breathing or swallowing."
    ]
  },
  {
    slug: "look-after-your-childs-teeth",
    title: "How to look after your child's teeth",
    excerpt: "How to brush, how much toothpaste to use and when to start dental visits.",
    publishedAt: "2026-11-23",
    body: [
      "Brush twice a day for about two minutes, and always before bed. Under 3, use only a smear of fluoride toothpaste. From 3 to 6, use a pea-sized amount.",
      "Teach your child to spit out the toothpaste and not to rinse with water, so the fluoride keeps working.",
      "Bring your child to the dentist when the first teeth appear, or before their first birthday."
    ]
  },
  {
    slug: "implant-bridge-or-denture",
    title: "Implant, bridge or denture?",
    excerpt: "Three ways to replace a missing tooth, and how they differ.",
    publishedAt: "2026-10-30",
    body: [
      "An implant is fixed in the jawbone and does not depend on the teeth beside it. It takes months to heal, but can last the longest.",
      "A bridge is quicker, usually two visits, but the teeth beside the gap have to be trimmed to hold it.",
      "A denture can replace many teeth at once and comes out for cleaning. A dentist can tell you which choices suit your mouth."
    ]
  }
];
