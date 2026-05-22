import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { AboutSection } from "@/components/sections/about-section";
import { AudiencesSection } from "@/components/sections/audiences-section";
import { ContactSection } from "@/components/sections/contact-section";
import { CorporateSection } from "@/components/sections/corporate-section";
import { FaqSection } from "@/components/sections/faq-section";
import { HeroSection } from "@/components/sections/hero-section";
import { PolicyReviewSection } from "@/components/sections/policy-review-section";
import { ProcessSection } from "@/components/sections/process-section";
import { ServicesSection } from "@/components/sections/services-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { WhyChooseUsSection } from "@/components/sections/why-choose-us-section";
import { locales, type AppLocale } from "@/lib/site-data";

type LocalePageProps = {
  params: { locale: string };
};

export default async function LocalePage({ params }: LocalePageProps) {
  const locale = params.locale as AppLocale;

  if (!locales.includes(locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "Metadata" });

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name:
      locale === "ar"
        ? "جزيني للاستشارات التأمينية وإدارة المخاطر"
        : "Jezzini Risk Advisory",
    description: t("description"),
    areaServed: "Lebanon",
    availableLanguage: ["English", "Arabic"],
    email: "contact@jezziniriskadvisory.com",
    url: `https://www.jezziniriskadvisory.com/${locale}`,
    sameAs: ["https://www.linkedin.com/company/jezzini-risk-advisory"],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ProcessSection />
        <AudiencesSection />
        <ServicesSection />
        <WhyChooseUsSection />
        <CorporateSection />
        <TestimonialsSection />
        <PolicyReviewSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
