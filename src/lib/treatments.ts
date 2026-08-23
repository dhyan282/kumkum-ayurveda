/**
 * Treatment pages. Copy is written to be honest about what Ayurveda does and
 * does not do — no cure claims, and every page says when to see a specialist
 * or go to hospital instead. Edit freely; `body` accepts simple markup-free
 * paragraphs and the lists render with leaf bullets.
 */

export type IconName = "pulse" | "steam" | "mortar" | "leaf" | "clock" | "calendar";

export type Treatment = {
  slug: string;
  name: string;
  sanskrit: string;
  /** short line under the name in the grid */
  tagline: string;
  icon: IconName;
  duration: string;
  /** who this is usually for — shown as chips */
  suitedFor: string[];
  /** 2–3 paragraphs of overview */
  overview: string[];
  /** what a course of care actually involves */
  includes: string[];
  /** ordered — these are real stages, so they are numbered */
  stages: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
  /** honest boundary for this treatment */
  boundary: string;
};

export const treatments: Treatment[] = [
  {
    slug: "prakriti-consultation",
    name: "First consultation",
    sanskrit: "प्रकृति परीक्षा",
    tagline: "Pulse, prakriti and a plan you can actually keep.",
    icon: "pulse",
    duration: "45–60 minutes",
    suitedFor: ["First-time visitors", "Second opinions", "Preventive care", "Annual check-in"],
    overview: [
      "Everything starts here. Before any herb is prescribed, I need to know how your particular body runs: what digests easily, what disturbs your sleep, how your cycle behaves, what your work and weather demand of you. That picture is your prakriti — the constitution you were born with — and vikriti, the way it has drifted since.",
      "The examination is unhurried and hands-on. I read the pulse at the wrist (nadi pariksha), look at the tongue, eyes, nails and skin, ask about digestion and elimination in more detail than you may expect, and go through your history including any medicines and reports you bring.",
      "You leave with something written down: what I think is happening, what to eat and avoid for the next few weeks, a daily rhythm to try, and herbs only where they are genuinely needed.",
    ],
    includes: [
      "Nadi pariksha and full physical examination",
      "Prakriti and vikriti assessment, explained in plain language",
      "A written diet plan built around food you already eat",
      "A dinacharya — a realistic daily routine, not an ideal one",
      "Herbal prescription where indicated, with dosage and duration",
      "A follow-up date, usually three to four weeks out",
    ],
    stages: [
      {
        title: "History",
        body: "Twenty minutes of questions, plus any reports, prescriptions or previous investigations you bring along.",
      },
      {
        title: "Examination",
        body: "Pulse at both wrists, tongue, eyes, nails, abdomen, and blood pressure. I explain what I am finding as I go.",
      },
      {
        title: "Assessment",
        body: "Which dosha is disturbed, which tissue is involved, and how strong your digestive fire is right now.",
      },
      {
        title: "The plan",
        body: "Diet, routine, and herbs — written out, prioritised, with the two changes that matter most marked clearly.",
      },
      {
        title: "Follow-up",
        body: "Three to four weeks later we review what worked, what you could not sustain, and adjust rather than restart.",
      },
    ],
    faqs: [
      {
        q: "Should I stop my current medicines before coming?",
        a: "No. Never stop a prescribed medicine on your own. Bring the strips or a photo of them — Ayurvedic herbs and modern medicines can usually run together safely, but only if I know exactly what you are taking.",
      },
      {
        q: "Do I need to fast or prepare?",
        a: "Come without a heavy meal in the previous two hours if you can, and avoid coffee or paan just before — both change the pulse and the tongue. Otherwise, no preparation.",
      },
      {
        q: "Will you prescribe a long list of herbs?",
        a: "I try hard not to. Most first prescriptions are one to three formulations. Diet and routine do more of the work than people expect, and they cost nothing.",
      },
      {
        q: "How soon will I feel a difference?",
        a: "Digestive and sleep complaints often shift within two to three weeks. Skin, joints and cycle-related concerns usually need two to three months of consistency.",
      },
    ],
    boundary:
      "A consultation is not a substitute for investigation. If your history points to something that needs blood work, imaging or a specialist, I will tell you and, where I can, tell you who to see.",
  },
  {
    slug: "digestive-metabolic-care",
    name: "Digestion & metabolism",
    sanskrit: "अग्नि चिकित्सा",
    tagline: "Acidity, bloating, irregular bowels, sluggish metabolism.",
    icon: "mortar",
    duration: "6–12 weeks of care",
    suitedFor: ["Acidity & reflux", "Bloating & gas", "Constipation", "Irregular appetite", "Weight that will not shift"],
    overview: [
      "Ayurveda treats digestion as the hinge that everything else swings on. Agni — your digestive fire — decides whether food becomes nourishment or ama, the sticky residue behind heaviness, coating on the tongue, dull skin and afternoon fatigue.",
      "In practice this work is less about exotic herbs and more about sequence: settle the irritation, restore appetite and regular elimination, then rebuild strength. Doing those in the wrong order is why many people feel briefly better and then slide back.",
      "Most plans combine a short, unglamorous diet correction with two or three formulations, and a rule about meal timing that I will ask you to hold even on weekends.",
    ],
    includes: [
      "Assessment of agni and ama, with the signs shown to you",
      "A staged diet: settle, then restore, then strengthen",
      "Classical formulations for your presentation, not a generic churna",
      "Meal-timing and water-drinking corrections",
      "Simple home remedies from your kitchen shelf",
      "Review every three to four weeks",
    ],
    stages: [
      { title: "Settle", body: "Take the irritation down and stop the aggravating foods and habits. Usually one to two weeks." },
      { title: "Kindle", body: "Restore appetite and regular elimination with bitters, warm spices and timing discipline." },
      { title: "Clear", body: "Where ama is heavy, a gentle internal cleanse — sometimes light virechana under supervision." },
      { title: "Rebuild", body: "Nourishing food and rasayana herbs, so you are not left thin, tired and hungry." },
    ],
    faqs: [
      {
        q: "Do I have to give up all my favourite food?",
        a: "For a few weeks, some of it. After that we reintroduce carefully. A plan you abandon in ten days helps nobody, so tell me what you cannot live without and I will work around it.",
      },
      {
        q: "Is this the same as a detox tea?",
        a: "No. Long-term laxative use, including herbal ones, weakens the bowel. The aim is to make your digestion work on its own, then stop the herbs.",
      },
      {
        q: "I have been diagnosed with IBS. Can you help?",
        a: "Often, yes, alongside your gastroenterologist's care. Ayurveda has detailed thinking about grahani that maps well onto these patterns, but I will not ask you to leave a diagnosis behind to try it.",
      },
    ],
    boundary:
      "Blood in the stool, black stools, unexplained weight loss, difficulty swallowing, persistent vomiting or a new change in bowel habit after 45 needs endoscopy or a physician first. I will refer you and we can work in parallel afterwards.",
  },
  {
    slug: "womens-health",
    name: "Women's health",
    sanskrit: "स्त्री रोग",
    tagline: "Cycles, PCOS support, fertility, postpartum recovery.",
    icon: "leaf",
    duration: "3–6 months of care",
    suitedFor: ["Painful periods", "Irregular cycles", "PCOS support", "Preconception", "Postpartum care", "Perimenopause"],
    overview: [
      "The menstrual cycle is one of the clearest readouts of how a body is doing, and Ayurveda has an unusually detailed language for it: which dosha is disturbing the flow, whether the tissue is under-nourished, whether the problem is obstruction or depletion.",
      "This is slow, patient work measured in cycles rather than weeks. What changes it is consistency across a whole month — food, sleep, movement and herbs timed to the phase you are in.",
      "Postpartum care is a specialty of its own in Ayurveda, and a neglected one. If you are in the first six months after delivery, that window is worth using well.",
    ],
    includes: [
      "Cycle mapping across at least two months",
      "Phase-wise diet and herbs — follicular, ovulatory, luteal, menstrual",
      "Support alongside gynaecological treatment, including during IVF",
      "Postpartum recovery: diet, abhyanga, belly binding guidance, sleep strategy",
      "Perimenopause support for sleep, mood and heat",
      "Coordination with your gynaecologist's reports and prescriptions",
    ],
    stages: [
      { title: "Map", body: "Two cycles tracked properly — flow, pain, mood, digestion, sleep — before I commit to a plan." },
      { title: "Correct", body: "Diet and routine matched to each phase of the month, with herbs where the pattern is clear." },
      { title: "Nourish", body: "Rebuilding rasa and rakta dhatu, especially where there is anaemia, fatigue or low body weight." },
      { title: "Hold", body: "A maintenance plan you can carry alone, with a check-in every few months." },
    ],
    faqs: [
      {
        q: "Can Ayurveda cure PCOS?",
        a: "PCOS is managed rather than cured, in any system of medicine. What Ayurvedic care can realistically offer is more regular cycles, better insulin behaviour through diet, and relief from acne and hair concerns — usually over three to six months, alongside whatever your gynaecologist advises.",
      },
      {
        q: "We are trying to conceive. Should we both come?",
        a: "Yes, please. Half of what matters here is not in the woman's body, and Ayurveda's preconception care (garbhadhana) is designed for both partners. Bring semen analysis and any hormonal reports if you have them.",
      },
      {
        q: "Is it safe during pregnancy?",
        a: "Diet and routine guidance, yes, and it is genuinely useful. Most internal herbs, no — many are avoided in pregnancy, and I will not prescribe them without a clear reason and your obstetrician's knowledge.",
      },
    ],
    boundary:
      "Heavy bleeding with clots, bleeding between periods, severe one-sided pain, a positive pregnancy test with pain or bleeding, or any lump in the breast — see a gynaecologist first. These need examination and often a scan.",
  },
  {
    slug: "skin-and-hair",
    name: "Skin & hair",
    sanskrit: "त्वक् रोग",
    tagline: "Acne, eczema, pigmentation, hair fall and dandruff.",
    icon: "leaf",
    duration: "3–4 months of care",
    suitedFor: ["Acne", "Eczema & dermatitis", "Psoriasis support", "Pigmentation", "Hair fall", "Dandruff"],
    overview: [
      "Skin is read from the inside in Ayurveda. Almost every long-standing skin complaint traces back to some combination of disturbed digestion, heat in the blood, and habits that keep re-lighting the fire — which is why creams alone tend to hold a condition rather than change it.",
      "Treatment usually runs on two tracks at once: internal blood-cleansing and digestive correction, and external applications that are matched to your skin rather than to a shelf.",
      "It is honest work but slow work. Skin turns over on its own schedule, and hair follicles even more slowly, so I ask for three months before we judge the result.",
    ],
    includes: [
      "Assessment of digestion and rakta dhatu, not just the lesion",
      "Internal formulations for blood and digestion",
      "External applications and medicated oils chosen for your skin type",
      "Trigger audit: food, cosmetics, water, stress, sleep",
      "Nasya and shirodhara where hair fall is stress-driven",
      "Photographs each month, so progress is measured rather than remembered",
    ],
    stages: [
      { title: "Cool", body: "Reduce heat and inflammation, and remove the obvious aggravators from food and skincare." },
      { title: "Clear", body: "Blood-cleansing herbs and digestive correction — where most of the change actually comes from." },
      { title: "Restore", body: "Rebuild the skin barrier and scalp health with oils, diet and, if needed, gentle therapies." },
      { title: "Maintain", body: "A short routine you can keep, plus what to do at the first sign of a flare." },
    ],
    faqs: [
      {
        q: "Do I need to stop my dermatologist's treatment?",
        a: "No. Especially not steroids — stopping those abruptly causes a rebound flare. Tell me what you are using and we will plan around it, tapering only with your dermatologist.",
      },
      {
        q: "Will hair that has already gone grow back?",
        a: "Where the follicle is still alive, often some of it. Where it has closed, no — and I would rather say that at the first visit than at the fourth.",
      },
      {
        q: "How strict is the diet?",
        a: "For inflammatory skin, moderately strict for the first six weeks: less sour, fermented, very salty and deep-fried food, and a real reduction in dairy for some people. It loosens after that.",
      },
    ],
    boundary:
      "A rapidly spreading rash with fever, a mole that has changed shape or colour, blistering, or any skin change with breathing difficulty needs urgent medical attention, not Ayurvedic treatment.",
  },
  {
    slug: "joint-and-spine-care",
    name: "Joints & spine",
    sanskrit: "संधिवात",
    tagline: "Knee pain, back and neck pain, stiffness, early arthritis.",
    icon: "steam",
    duration: "6–10 weeks, often with therapies",
    suitedFor: ["Knee pain", "Low back pain", "Cervical stiffness", "Osteoarthritis", "Frozen shoulder", "Sciatica support"],
    overview: [
      "Joint pain is where Ayurveda's external therapies earn their reputation. Warm medicated oil, held heat and steam do something for stiffness and dryness that internal medicine alone struggles to reach.",
      "The first job is to work out which pattern you have: dry, cracking, cold-worsened pain behaves differently from hot, swollen, red joints, and treating one as if it were the other makes things worse.",
      "Alongside therapies you get the boring part that decides whether the relief lasts: specific strengthening, weight management where relevant, and a change to how you sit and sleep.",
    ],
    includes: [
      "Pattern diagnosis — dry and cold versus hot and swollen",
      "Therapy course: abhyanga, patra pinda sweda, janu basti or kati basti as indicated",
      "Internal formulations for pain, inflammation and tissue support",
      "Diet for the joints, including what to do about dairy and nightshades",
      "A short daily strengthening routine with photographs",
      "Ergonomic corrections for desk, driving and sleep posture",
    ],
    stages: [
      { title: "Relieve", body: "Bring the pain and stiffness down with oil, heat and internal medicine. One to two weeks." },
      { title: "Loosen", body: "A therapy course over ten to fourteen days, taken on consecutive days wherever possible." },
      { title: "Strengthen", body: "Progressive movement, because oil without strength gives relief that does not hold." },
      { title: "Protect", body: "Seasonal top-ups, usually before winter and the monsoon, when these complaints return." },
    ],
    faqs: [
      {
        q: "Are the therapies painful?",
        a: "No. Most people find them the most pleasant part. The oil is warm rather than hot, and pressure is adjusted continuously — tell the therapist immediately if anything is uncomfortable.",
      },
      {
        q: "Can I avoid knee replacement with this?",
        a: "Sometimes it can be postponed and pain managed well for years. If the joint space is already gone on X-ray, no amount of oil will rebuild it, and I will say so plainly.",
      },
      {
        q: "How many therapy sessions will I need?",
        a: "Typically seven to fourteen, on consecutive days. Scattered single sessions feel nice but do far less.",
      },
    ],
    boundary:
      "Pain after a fall, a joint that is hot and swollen with fever, weakness or numbness in a limb, or loss of bladder control with back pain needs imaging and an orthopaedic or neurological opinion the same day.",
  },
  {
    slug: "panchakarma",
    name: "Panchakarma",
    sanskrit: "पंचकर्म",
    tagline: "A supervised, staged cleanse — for the right person, at the right time.",
    icon: "steam",
    duration: "7–21 days",
    suitedFor: ["Chronic skin disease", "Long-standing joint pain", "Sluggish digestion", "Seasonal reset", "Preventive care"],
    overview: [
      "Panchakarma is not a spa week and not a juice cleanse. It is a staged medical procedure: the body is first oiled and warmed for days so that accumulated waste loosens and moves to the digestive tract, then that waste is expelled through one of five defined routes, and then you are rebuilt slowly.",
      "The preparation and the recovery matter more than the dramatic middle part. Skipping snehana and swedana, or going straight back to normal life afterwards, is how people end up feeling depleted and blaming the treatment.",
      "It also is not for everyone. Pregnancy, very low strength, uncontrolled diabetes or blood pressure, acute infection and old age each change what is appropriate — sometimes to a gentler version, sometimes to nothing at all. That decision comes out of a proper consultation.",
    ],
    includes: [
      "Fitness assessment before anything is scheduled",
      "Purva karma: internal ghee, abhyanga and steam, usually three to seven days",
      "Pradhana karma: the indicated procedure — virechana, vamana, basti, nasya or raktamokshana",
      "Paschat karma: a graded diet back to normal food, which is not optional",
      "Daily monitoring through the course",
      "A written aftercare plan for the following month",
    ],
    stages: [
      { title: "Assess", body: "Strength, digestion, current medicines and season decide whether, when and which procedure." },
      { title: "Prepare", body: "Internal ghee, daily oil massage and steam to loosen and mobilise what has accumulated." },
      { title: "Cleanse", body: "The main procedure, done under supervision on a planned day, with rest arranged around it." },
      { title: "Recover", body: "Samsarjana krama — a step-by-step return to normal food over several days." },
      { title: "Rebuild", body: "Rasayana herbs and a lighter routine for a few weeks while strength returns." },
    ],
    faqs: [
      {
        q: "Can I work during Panchakarma?",
        a: "During preparation, usually yes, at a reduced pace. On procedure day and the two days after, no — plan leave. This is the single most common reason a course goes badly.",
      },
      {
        q: "Will I lose weight?",
        a: "Some, mostly water and retained waste, and some of it returns. Panchakarma is not a weight-loss programme; if that is your main goal, we should talk about diet and metabolism instead.",
      },
      {
        q: "Is it safe?",
        a: "When the person is assessed properly, the procedure is chosen correctly and it is supervised daily, yes. The risk in Panchakarma comes almost entirely from skipping those three things.",
      },
      {
        q: "Which season is best?",
        a: "Traditionally the turn of a season — spring for vamana, autumn for virechana, and the monsoon for basti. But an unwell person is treated when they need it, not when the calendar prefers.",
      },
    ],
    boundary:
      "I will decline to schedule Panchakarma if you are pregnant, acutely unwell, very weak, or if your diabetes or blood pressure is not yet controlled. Declining is part of doing this properly.",
  },
];

export function getTreatment(slug: string) {
  return treatments.find((t) => t.slug === slug);
}

export function relatedTreatments(slug: string, count = 3) {
  return treatments.filter((t) => t.slug !== slug).slice(0, count);
}
