/**
 * The journal. Four seeded articles — replace or add to them freely.
 * Body is a small block format so posts stay plain data (no MDX toolchain):
 *   p       paragraph
 *   h3      sub-heading
 *   ul      bulleted list (items)
 *   quote   pull quote (optional attribution)
 *   verse   Sanskrit line with a translation underneath
 */

export type Block =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string; attribution?: string }
  | { type: "verse"; sa: string; en: string; source?: string };

export type Post = {
  slug: string;
  title: string;
  dek: string;
  /** ISO date */
  date: string;
  readingTime: string;
  tag: string;
  body: Block[];
};

export const posts: Post[] = [
  {
    slug: "dinacharya-without-the-4am-wake-up",
    title: "Dinacharya without the 4 am wake-up",
    dek: "A daily routine you can keep on a working week, and the three parts of it that actually do the work.",
    date: "2026-08-12",
    readingTime: "6 min",
    tag: "Daily routine",
    body: [
      {
        type: "p",
        text: "Ask about dinacharya and you will usually be handed a schedule that begins at brahma muhurta, around 4:30 in the morning, and continues through oil massage, tongue scraping, nasal drops, yoga and a bath — all before breakfast. It is a beautiful routine. Almost nobody with a commute and a family keeps it past week two.",
      },
      {
        type: "p",
        text: "What I have learned watching patients try is that the routine is not the point. Regularity is the point. Vata — the principle of movement — is disturbed by irregularity more than by lateness. A body that eats, sleeps and wakes at roughly the same times every day is already doing most of what dinacharya is for.",
      },
      { type: "h3", text: "The three that matter most" },
      {
        type: "p",
        text: "If you only adopt three habits, adopt these. They are cheap, they take about eight minutes in total, and between them they cover digestion, elimination and sleep.",
      },
      {
        type: "ul",
        items: [
          "Wake within the same 45-minute window every day, weekends included. Not early — consistent. The body times digestion and hormone release off this.",
          "Scrape your tongue before you drink anything, then drink one glass of warm water. The coating you scrape off is the clearest daily feedback you have about last night's digestion.",
          "Eat your largest meal in the middle of the day and your lightest at night, at least two hours before bed. This single change resolves more reflux and broken sleep than any herb I prescribe.",
        ],
      },
      { type: "h3", text: "Why lunch, not dinner" },
      {
        type: "p",
        text: "Classical texts map the doshas onto the day: kapha in the morning, pitta at midday, vata in the late afternoon, then the cycle repeats through the night. Pitta governs digestion, and it peaks when the sun does. Your digestive capacity at 1 pm is not the same as at 10 pm, which is why the same plate of food sits differently.",
      },
      {
        type: "verse",
        sa: "हितभुक् मितभुक् ऋतभुक्",
        en: "Eat what suits you, eat in measure, eat in season.",
        source: "a summary of Ayurvedic dietetics",
      },
      {
        type: "p",
        text: "Three words, and they outrank almost every diet trend of the last decade. Note the order: suitability first — a food that is excellent for your colleague may not suit you — then quantity, then season.",
      },
      { type: "h3", text: "Add oil when the rest is steady" },
      {
        type: "p",
        text: "Abhyanga, self-massage with warm oil, is genuinely valuable: it settles the nervous system, helps dry skin and eases stiff joints. It is also the habit most likely to collapse, because it needs fifteen minutes and a shower afterwards. So start with twice a week, on days you would wash your hair anyway, and use sesame oil in winter and coconut in summer. Add days once it stops feeling like a project.",
      },
      {
        type: "p",
        text: "One caution: skip abhyanga when you have a fever, indigestion, or during the days you are actively menstruating. Oil is for a body that is ready to move waste outward, not one already busy.",
      },
      { type: "h3", text: "What to do when you break the routine" },
      {
        type: "p",
        text: "You will. A wedding, a deadline, a night flight. The recovery is simple and it is not punishment: the next day, eat lighter than usual, keep to warm cooked food, sleep at your normal time rather than sleeping in, and resume. Ayurveda's word for the sticky residue of a badly digested day is ama, and one deliberately light day clears most of it. Guilt clears none.",
      },
    ],
  },
  {
    slug: "what-a-pulse-reading-can-and-cannot-tell-you",
    title: "What a pulse reading can and cannot tell you",
    dek: "Nadi pariksha is a real clinical skill with real limits. Here is what I am actually feeling for at your wrist.",
    date: "2026-07-28",
    readingTime: "5 min",
    tag: "How care works",
    body: [
      {
        type: "p",
        text: "People arrive at nadi pariksha with two opposite expectations. Some think it is mystical — that three fingers on a wrist will announce a diagnosis without a single question. Others think it is theatre. Both are wrong, and the truth in between is more interesting.",
      },
      { type: "h3", text: "What I am feeling for" },
      {
        type: "p",
        text: "Three fingers rest on the radial artery. The index finger reads vata, the middle pitta, the ring finger kapha. I am not counting beats — a machine does that better. I am reading quality: whether the pulse is thin and irregular like a leech moving, sharp and jumping like a frog, or slow and rolling like a swan. Those are the classical similes, and once you have felt a few hundred wrists they stop being poetry and become recognisable.",
      },
      {
        type: "p",
        text: "Beyond quality I note force, depth, rhythm, and how it differs between wrists and after light pressure. From that I can usually tell which dosha is currently disturbed, roughly how strong your digestion is, and whether the disturbance is recent or long-standing.",
      },
      { type: "h3", text: "What it cannot do" },
      {
        type: "ul",
        items: [
          "It cannot name a modern disease. The pulse does not say 'hypothyroidism' or 'gallstones'. It describes a state, not a pathology.",
          "It cannot replace investigation. If your history suggests anaemia, we test for anaemia.",
          "It is not reliable straight after coffee, a cigarette, a heavy meal, a fight, or a rushed walk up the stairs. All of those change the pulse for a while.",
          "It varies with the season and time of day, which is why one reading is a snapshot and three across months is a pattern.",
        ],
      },
      {
        type: "quote",
        text: "The pulse tells me how you are running. Your history tells me what you are running from. I need both.",
      },
      { type: "h3", text: "Why I still spend the time on it" },
      {
        type: "p",
        text: "Because it catches things a questionnaire misses. A patient who insists she sleeps well but shows an unmistakably vata-disturbed pulse usually turns out, on the third question, to be waking at 3 am and scrolling. A pulse that stays sharp and forceful while someone describes a calm month is worth asking about again.",
      },
      {
        type: "p",
        text: "It is also the moment in the consultation where nothing is being typed and nobody is talking. Four quiet minutes with a hand on a wrist changes the conversation that follows. That is not nothing in medicine.",
      },
      { type: "h3", text: "How to give me a useful reading" },
      {
        type: "p",
        text: "Come rested if you can. Avoid coffee, tobacco and heavy food for two hours beforehand, sit for five minutes before we start, and mention if you have exercised, travelled or been unwell in the last day. If you are menstruating, say so — the pulse legitimately reads differently and I will interpret it accordingly rather than treating it as your baseline.",
      },
    ],
  },
  {
    slug: "eating-with-the-monsoon",
    title: "Eating with the monsoon",
    dek: "Why appetite drops and joints ache when the rain arrives, and the small kitchen changes that answer it.",
    date: "2026-07-06",
    readingTime: "5 min",
    tag: "Ritucharya",
    body: [
      {
        type: "p",
        text: "Every year, within a week or two of the first serious rain, my consultations shift. Digestion complaints climb, old joint pain returns, skin conditions flare, and people who felt fine in May describe a heaviness they cannot place. This is not coincidence and it is not weakness. Ayurveda has a name for the season's effect and a plan for it: ritucharya, seasonal conduct.",
      },
      { type: "h3", text: "What the rain does" },
      {
        type: "p",
        text: "Two things happen at once. Vata rises with the wind, the cold and the sudden atmospheric change, and agni — digestive fire — drops to its weakest point of the year. Damp air and standing water add kapha. So you have a weakened digestion being asked to handle heavier, damper conditions, which is exactly the recipe for ama.",
      },
      {
        type: "p",
        text: "This is why the monsoon is traditionally the season for basti, the medicated enema therapy, and why a light, warm, sour-and-salty diet is advised rather than the cooling foods that suited summer.",
      },
      { type: "h3", text: "The kitchen changes" },
      {
        type: "ul",
        items: [
          "Cook everything. This is the one season to be strict about raw salads, cut fruit from outside, and cold drinks.",
          "Favour old grains over new — last year's rice and wheat digest more easily than the fresh harvest.",
          "Use ginger, black pepper, ajwain, hing and rock salt generously. They are digestive support, not just flavour.",
          "Warm water, ideally boiled, sipped through the day. Cold water in the monsoon is a small, daily insult to your digestion.",
          "Reduce heavy dairy, especially curd at night. Buttermilk with roasted cumin is the better monsoon form of dairy.",
          "Skip leafy greens if you bloat. They are cooling and rough, and this is not their season.",
        ],
      },
      { type: "h3", text: "If your joints hurt every monsoon" },
      {
        type: "p",
        text: "Do not wait for the pain. Start warm oil on the affected joints two weeks before the rain usually arrives, keep those joints covered, avoid sitting in damp clothes, and keep moving — stiffness in this season worsens faster with rest than with gentle activity. A short course of external therapy before the season, rather than a rescue course during it, is the single most effective thing I can offer people with recurring monsoon joint pain.",
      },
      {
        type: "verse",
        sa: "ऋतुसात्म्यं",
        en: "Suitability to the season — the practice of matching food and conduct to the time of year.",
      },
      {
        type: "p",
        text: "One caution worth repeating every year: monsoon fevers deserve real diagnosis. Dengue, malaria, leptospirosis and typhoid all circulate now, and none of them should be treated at home with kadha while you wait to see. If a fever crosses three days, or comes with severe body ache, rash, breathlessness or vomiting, get tested first. Ayurvedic care during recovery is genuinely useful — but after the diagnosis, not instead of it.",
      },
    ],
  },
  {
    slug: "before-you-book-a-panchakarma-package",
    title: "Before you book a Panchakarma package",
    dek: "Seven questions worth asking any centre, from someone who would rather you had a good experience than a booking.",
    date: "2026-06-18",
    readingTime: "7 min",
    tag: "Panchakarma",
    body: [
      {
        type: "p",
        text: "Panchakarma has become a holiday category. Some of what is sold under the name is excellent, some is a pleasant oil massage with a Sanskrit label, and a little of it is actively unwise. Since the word covers all three, here are the questions I would ask before paying for any of it.",
      },
      { type: "h3", text: "1. Who assesses me, and before or after I pay?" },
      {
        type: "p",
        text: "A qualified physician should examine you and decide whether Panchakarma is appropriate at all, and which procedure — before a package is sold to you. If the treatment plan arrived with the tariff card, that is the wrong order.",
      },
      { type: "h3", text: "2. How many days of preparation are included?" },
      {
        type: "p",
        text: "Purva karma — internal ghee, oil massage, steam — usually needs three to seven days. A three-day package cannot contain both preparation and a genuine cleanse. Ask how the days are divided.",
      },
      { type: "h3", text: "3. What happens in the days after?" },
      {
        type: "p",
        text: "Samsarjana krama, the graded return to normal food, is not optional and not a formality. If nobody can describe your diet for the four days after the procedure, they are planning to hand you back to a restaurant buffet, and you will feel it.",
      },
      { type: "h3", text: "4. Which procedure, and why that one?" },
      {
        type: "p",
        text: "There are five: vamana, virechana, basti, nasya and raktamokshana. They are chosen by your condition, your dosha, your strength and the season. 'Full Panchakarma' as a single product, identical for every guest, is a marketing phrase.",
      },
      { type: "h3", text: "5. Who is in the therapy room?" },
      {
        type: "p",
        text: "Trained therapists, same gender as the patient, with a physician available on site. Ask how many years the therapists have worked and who supervises them daily.",
      },
      { type: "h3", text: "6. What are the exclusions?" },
      {
        type: "p",
        text: "A place that will treat anyone is a place that has not thought about it. Pregnancy, acute illness, very low strength, uncontrolled diabetes or blood pressure, recent surgery and advanced age all change the answer. A good centre says no sometimes.",
      },
      { type: "h3", text: "7. Can I take leave for this?" },
      {
        type: "p",
        text: "Be honest with yourself here. Trying to hold video calls through virechana day is the most common reason a course goes badly. If you cannot take the time, a shorter, gentler plan done properly will serve you better than a full course done around a work schedule.",
      },
      {
        type: "quote",
        text: "The measure of a good Panchakarma is not how dramatic the middle week felt. It is how you feel six weeks later.",
      },
      {
        type: "p",
        text: "And one honest note about cost: internal ghee, medicated oils, therapist time and daily supervision are genuinely expensive, so unusually cheap packages are cutting something — normally the preparation, the oils, or the supervision. That is worth knowing before you compare two prices.",
      },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export const sortedPosts = [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));

export function formatPostDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
