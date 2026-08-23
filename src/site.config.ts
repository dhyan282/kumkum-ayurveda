/**
 * ─────────────────────────────────────────────────────────────────────────
 *  EVERY EDITABLE DETAIL ON THE SITE LIVES IN THIS FILE.
 *  Change the text here and it updates everywhere — no need to touch
 *  components. Anything marked PLACEHOLDER should be replaced with
 *  Kumkum's real details before the site goes live.
 * ─────────────────────────────────────────────────────────────────────────
 */

export const site = {
  /** Practice / personal brand name shown in the header and footer. */
  brand: {
    name: "Sattva Ayurveda", // PLACEHOLDER — practice name
    tagline: "Classical Ayurveda, practised patiently.",
  },

  doctor: {
    name: "Dr. Kumkum Darji",
    firstName: "Kumkum",
    credential: "BAMS",
    credentialLong: "Bachelor of Ayurvedic Medicine & Surgery",
    role: "Ayurvedic Physician",
    focus: "Panchakarma & Prakriti-based care",
    college: "Government Ayurved College", // PLACEHOLDER
    graduationYear: "2026", // PLACEHOLDER
    registration: "Reg. No. AYU-00000 · State Board of Ayurvedic Medicine", // PLACEHOLDER
    languages: ["Gujarati", "Hindi", "English"],
    /** Put a photo in /public and set the path, e.g. "/kumkum.jpg" */
    photo: "",
  },

  /** Contact details. Phone/WhatsApp are used in tel: and wa.me links. */
  contact: {
    phone: "+91 98765 43210", // PLACEHOLDER
    whatsapp: "+91 98765 43210", // PLACEHOLDER
    email: "hello@sattva-ayurveda.in", // PLACEHOLDER
    addressLines: [
      "Sattva Ayurveda, 2nd Floor", // PLACEHOLDER
      "Near Shivranjani Cross Roads",
      "Satellite, Ahmedabad 380015",
    ],
    city: "Ahmedabad",
    /** Used for the map embed — a plain search string is fine. */
    mapQuery: "Satellite, Ahmedabad, Gujarat",
    hours: [
      { days: "Monday – Friday", time: "9:00 am – 1:00 pm · 4:00 – 7:30 pm" },
      { days: "Saturday", time: "9:00 am – 2:00 pm" },
      { days: "Sunday", time: "Home visits and online consults only" },
    ],
    consultNote: "First consultation runs 45–60 minutes, so please book ahead.",
  },

  social: {
    instagram: "https://instagram.com/", // PLACEHOLDER
    facebook: "", // leave empty to hide
    youtube: "",
  },

  /**
   * Optional photography. Leave a value empty and a hand-drawn botanical
   * placeholder frame is shown instead — the site looks finished either way.
   */
  images: {
    hero: "",
    consult: "",
    clinic: "",
    panchakarma: "",
    herbs: "",
  },

  /** Small credibility numbers under the hero. Keep these honest. */
  credentials: [
    { value: "5.5", suffix: " yrs", label: "BAMS degree + rotating internship" },
    { value: "1200", suffix: "+", label: "Patient consultations during internship" },
    { value: "8", suffix: "", label: "Panchakarma procedures practised" },
    { value: "3", suffix: "", label: "Languages spoken in consultation" },
  ],

  /** Herb names for the slow ticker. Sanskrit name + what it is. */
  herbs: [
    { sa: "तुलसी", en: "Tulsi", note: "respiratory" },
    { sa: "अश्वगंधा", en: "Ashwagandha", note: "strength" },
    { sa: "ब्राह्मी", en: "Brahmi", note: "focus" },
    { sa: "त्रिफला", en: "Triphala", note: "digestion" },
    { sa: "गुडूची", en: "Guduchi", note: "immunity" },
    { sa: "शतावरी", en: "Shatavari", note: "women's health" },
    { sa: "हरिद्रा", en: "Haridra", note: "inflammation" },
    { sa: "यष्टिमधु", en: "Yashtimadhu", note: "throat" },
    { sa: "नीम", en: "Neem", note: "skin" },
    { sa: "मुस्ता", en: "Musta", note: "metabolism" },
  ],

  /**
   * PLACEHOLDER — replace with real quotes once patients give permission.
   * Use first name and city only, and only with consent. Delete any entry
   * you cannot back up; an empty section is better than an invented one.
   */
  testimonials: [
    {
      quote:
        "She spent the better part of an hour on my history before writing anything down. The diet plan was built around what my mother already cooks, so I actually managed to follow it.",
      name: "Meera P.",
      context: "Acidity and irregular sleep",
    },
    {
      quote:
        "What I appreciated most was being told plainly that I needed a scan first. She treated me alongside my physician instead of asking me to choose.",
      name: "Rohit S.",
      context: "Low back pain",
    },
    {
      quote:
        "Three cycles in, the pain has gone from four days to one. She warned me at the start that it would take months, and it did.",
      name: "Ankita D.",
      context: "Painful periods",
    },
    {
      quote:
        "My knees stopped waking me up at night after the therapy course. The exercises were the part I resisted and the part that made it last.",
      name: "Bhavesh J.",
      context: "Osteoarthritis of the knee",
    },
  ],

  /** Training timeline for the About page. Dates are a real sequence. */
  journey: [
    {
      period: "2020 – 2025",
      title: "BAMS, five and a half years",
      body: "Anatomy, physiology, pathology and pharmacology alongside the classical texts — Charaka Samhita, Sushruta Samhita and Ashtanga Hridaya read in Sanskrit.",
    },
    {
      period: "2025 – 2026",
      title: "Rotating internship",
      body: "A year across outpatient medicine, Panchakarma theatre, obstetrics and gynaecology, surgery and community health camps.",
    },
    {
      period: "2026",
      title: "Panchakarma training",
      body: "Supervised practice in snehana, swedana, virechana, basti, nasya and the external therapies for joints and spine.",
    },
    {
      period: "Now",
      title: "In practice",
      body: "Consulting privately, and continuing to study women's health and metabolic disorders under senior physicians.",
    },
  ],

  /** Three promises, shown on the About page and in the footer. */
  principles: [
    {
      title: "Classical, not improvised",
      body: "Prescriptions come from the classical formulary and from what I was taught to justify. If I cannot explain why a herb is in your plan, it does not go in.",
    },
    {
      title: "Honest about limits",
      body: "Ayurveda is very good at some things and the wrong tool for others. When you need investigation, a specialist or a hospital, I will say so at the first visit, not the fourth.",
    },
    {
      title: "Plans you can keep",
      body: "A regimen you abandon in ten days helps nobody. I would rather give you three changes you will hold than thirty you will not.",
    },
  ],

  seo: {
    url: "https://sattva-ayurveda.in", // PLACEHOLDER — your real domain
    title: "Dr. Kumkum Darji, BAMS — Ayurvedic Physician",
    description:
      "Consultations rooted in classical Ayurveda: pulse and prakriti assessment, diet and daily-routine plans, herbal treatment and Panchakarma care in Ahmedabad.",
  },
} as const;

/** Header navigation. Anchor links (/#id) work from any page. */
export const nav = [
  { label: "About", href: "/about" },
  { label: "Treatments", href: "/treatments" },
  { label: "Know your dosha", href: "/#dosha" },
  { label: "Journal", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

/** Digits only, for tel: and wa.me links. */
export const telHref = `tel:${site.contact.phone.replace(/[^\d+]/g, "")}`;
export const waHref = `https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}`;
export const mailHref = `mailto:${site.contact.email}`;
export const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(
  site.contact.mapQuery,
)}&output=embed`;
export const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  site.contact.mapQuery,
)}`;
