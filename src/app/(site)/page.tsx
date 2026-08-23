import { AboutPreview } from "@/components/AboutPreview";
import { Appointment } from "@/components/Appointment";
import { ContactBlock } from "@/components/ContactBlock";
import { Credentials } from "@/components/Credentials";
import { DoshaQuiz } from "@/components/DoshaQuiz";
import { Hero } from "@/components/Hero";
import { JournalPreview } from "@/components/JournalPreview";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { Testimonials } from "@/components/Testimonials";
import { TreatmentsGrid } from "@/components/TreatmentsGrid";
import { site } from "@/site.config";

/** Structured data so search results show the practice properly. */
function StructuredData() {
  const json = {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: site.doctor.name,
    medicalSpecialty: "Ayurvedic Medicine",
    description: site.seo.description,
    url: site.seo.url,
    telephone: site.contact.phone,
    email: site.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.contact.addressLines.join(", "),
      addressLocality: site.contact.city,
      addressCountry: "IN",
    },
    availableLanguage: site.doctor.languages,
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}

export default function HomePage() {
  return (
    <>
      <StructuredData />
      <Hero />
      <Credentials />
      <AboutPreview />
      <TreatmentsGrid />
      <ProcessTimeline />
      <DoshaQuiz />
      <Testimonials />
      <JournalPreview />
      <Appointment />
      <ContactBlock />
    </>
  );
}
