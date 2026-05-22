"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { Reveal, itemVariants } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { faqKeys } from "@/lib/site-data";

export function FaqSection() {
  const t = useTranslations("Faq");
  const locale = useLocale();
  const isRTL = locale === "ar";

  return (
    <Reveal id="faq" className="section-shell bg-cloud/50">
      <SectionHeading
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
      />

      <div className="mt-14 grid gap-4">
        {faqKeys.map((key) => (
          <motion.div key={key} variants={itemVariants} className="surface-card overflow-hidden">
            <details className="group">
              <summary
                className={`flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-lg font-semibold text-ink marker:hidden ${
                  isRTL ? "text-right" : ""
                }`}
              >
                <span>{t(`items.${key}.question`)}</span>
                <ChevronDown className="h-5 w-5 shrink-0 text-steel transition group-open:rotate-180" />
              </summary>
              <div
                className={`border-t border-line px-6 py-5 text-base leading-8 text-steel ${
                  isRTL ? "text-right" : ""
                }`}
              >
                {t(`items.${key}.answer`)}
              </div>
            </details>
          </motion.div>
        ))}
      </div>
    </Reveal>
  );
}
