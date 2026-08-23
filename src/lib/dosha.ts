/**
 * The tridosha system: content for both the hero dial and the self-assessment.
 * Wording is deliberately plain — a first-time visitor should understand it
 * without knowing any Sanskrit, and the quiz never claims to diagnose.
 */

export type DoshaKey = "vata" | "pitta" | "kapha";

export type Dosha = {
  key: DoshaKey;
  name: string;
  sanskrit: string;
  elements: string;
  /** one line, shown in the hero dial */
  gloss: string;
  /** what it governs in the body */
  governs: string;
  traits: string[];
  outOfBalance: string[];
  steadyWith: string[];
  hex: string;
  text: string;
  bg: string;
  border: string;
};

export const doshaOrder: DoshaKey[] = ["vata", "pitta", "kapha"];

export const doshas: Record<DoshaKey, Dosha> = {
  vata: {
    key: "vata",
    name: "Vata",
    sanskrit: "वात",
    elements: "Air + Ether",
    gloss: "Everything that moves — breath, circulation, thought, impulse.",
    governs: "Movement, nerve signals, breathing, elimination",
    traits: ["Quick, creative thinking", "Light sleeper", "Slim build", "Loves variety"],
    outOfBalance: ["Bloating and irregular digestion", "Anxious, racing thoughts", "Dry skin", "Broken sleep"],
    steadyWith: ["Warm, cooked, oily food", "A routine that repeats daily", "Sesame-oil self-massage", "Early, unhurried bedtime"],
    hex: "#6E7FA3",
    text: "text-vata",
    bg: "bg-vata",
    border: "border-vata",
  },
  pitta: {
    key: "pitta",
    name: "Pitta",
    sanskrit: "पित्त",
    elements: "Fire + Water",
    gloss: "Everything that transforms — digestion, metabolism, understanding.",
    governs: "Digestive fire, hormones, body temperature, comprehension",
    traits: ["Sharp appetite", "Decisive and driven", "Warm hands", "Sleeps short and sound"],
    outOfBalance: ["Acidity and heartburn", "Short temper", "Skin breakouts and rashes", "Inflammation"],
    steadyWith: ["Cooling, bitter and sweet tastes", "Meals on time, never skipped", "Coconut oil and ghee", "Exercise in the cool of the day"],
    hex: "#C2632B",
    text: "text-pitta",
    bg: "bg-pitta",
    border: "border-pitta",
  },
  kapha: {
    key: "kapha",
    name: "Kapha",
    sanskrit: "कफ",
    elements: "Earth + Water",
    gloss: "Everything that holds — structure, immunity, lubrication, calm.",
    governs: "Structure, joint lubrication, immunity, stability",
    traits: ["Steady stamina", "Calm temperament", "Smooth skin", "Deep sleeper"],
    outOfBalance: ["Heaviness and slow digestion", "Congestion and mucus", "Weight that will not shift", "Morning grogginess"],
    steadyWith: ["Warm, light, pungent food", "Waking before sunrise", "Daily brisk movement", "Dry massage with herbal powder"],
    hex: "#4F7A5B",
    text: "text-kapha",
    bg: "bg-kapha",
    border: "border-kapha",
  },
};

/* ── self-assessment ──────────────────────────────────────────────────── */

export type QuizQuestion = {
  id: string;
  prompt: string;
  /** mono label shown above the question */
  category: string;
  options: { dosha: DoshaKey; label: string }[];
};

export const quiz: QuizQuestion[] = [
  {
    id: "build",
    category: "Body",
    prompt: "How would you describe your build, most of your life?",
    options: [
      { dosha: "vata", label: "Slim and light — I find it hard to put on weight" },
      { dosha: "pitta", label: "Medium and toned — weight comes and goes easily" },
      { dosha: "kapha", label: "Solid and sturdy — I gain weight without trying" },
    ],
  },
  {
    id: "skin",
    category: "Skin",
    prompt: "Left alone, your skin tends to be",
    options: [
      { dosha: "vata", label: "Dry and cool, rough in winter" },
      { dosha: "pitta", label: "Warm and reactive, prone to redness or breakouts" },
      { dosha: "kapha", label: "Thick, smooth and a little oily" },
    ],
  },
  {
    id: "digestion",
    category: "Digestion",
    prompt: "After a normal meal you usually feel",
    options: [
      { dosha: "vata", label: "Unpredictable — sometimes gas or bloating" },
      { dosha: "pitta", label: "Hungry again soon, and irritable if a meal is late" },
      { dosha: "kapha", label: "Heavy and slow for a while" },
    ],
  },
  {
    id: "sleep",
    category: "Sleep",
    prompt: "Your sleep is",
    options: [
      { dosha: "vata", label: "Light — I wake at small sounds" },
      { dosha: "pitta", label: "Short but sound, and I wake alert" },
      { dosha: "kapha", label: "Long and deep, and I wake slowly" },
    ],
  },
  {
    id: "stress",
    category: "Mind",
    prompt: "Under real pressure, you first become",
    options: [
      { dosha: "vata", label: "Anxious and scattered" },
      { dosha: "pitta", label: "Sharp, impatient, critical" },
      { dosha: "kapha", label: "Quiet and withdrawn" },
    ],
  },
  {
    id: "weather",
    category: "Season",
    prompt: "The weather that troubles you most is",
    options: [
      { dosha: "vata", label: "Cold and windy" },
      { dosha: "pitta", label: "Hot and humid" },
      { dosha: "kapha", label: "Cold and damp" },
    ],
  },
  {
    id: "energy",
    category: "Energy",
    prompt: "Through the day your energy runs",
    options: [
      { dosha: "vata", label: "In bursts, then suddenly empty" },
      { dosha: "pitta", label: "Intense and goal-driven" },
      { dosha: "kapha", label: "Even and long-lasting once I start" },
    ],
  },
  {
    id: "speech",
    category: "Speech",
    prompt: "When you talk, you",
    options: [
      { dosha: "vata", label: "Talk quickly and jump between ideas" },
      { dosha: "pitta", label: "Speak precisely and like to convince" },
      { dosha: "kapha", label: "Speak slowly, and think before answering" },
    ],
  },
];

export type DoshaScores = Record<DoshaKey, number>;

export function scoreQuiz(answers: Record<string, DoshaKey>): {
  scores: DoshaScores;
  percent: DoshaScores;
  primary: DoshaKey;
  secondary: DoshaKey;
  dual: boolean;
} {
  const scores: DoshaScores = { vata: 0, pitta: 0, kapha: 0 };
  Object.values(answers).forEach((d) => {
    scores[d] += 1;
  });
  const total = Math.max(1, scores.vata + scores.pitta + scores.kapha);
  const percent: DoshaScores = {
    vata: Math.round((scores.vata / total) * 100),
    pitta: Math.round((scores.pitta / total) * 100),
    kapha: Math.round((scores.kapha / total) * 100),
  };
  const ranked = doshaOrder.slice().sort((a, b) => scores[b] - scores[a]);
  const primary = ranked[0];
  const secondary = ranked[1];
  return {
    scores,
    percent,
    primary,
    secondary,
    // within one answer of each other reads as a two-dosha constitution
    dual: scores[primary] - scores[secondary] <= 1,
  };
}

export const quizDisclaimer =
  "This is a starting point, not a diagnosis. Your true prakriti is read from the pulse, tongue, eyes and a proper case history — that takes a consultation, not eight questions.";
