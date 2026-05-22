"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { Reveal, itemVariants } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { trustPointKeys } from "@/lib/site-data";

export function WhyChooseUsSection() {
  const t = useTranslations("WhyChooseUs");
  const locale = useLocale();
  const isRTL = locale === "ar";

  return (
    <Reveal id="why-us" className="section-shell">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className={isRTL ? "lg:order-2" : ""}>
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={t("title")}
            description={t("description")}
          />
        </div>

        <div className={`grid gap-4 ${isRTL ? "lg:order-1" : ""}`}>
          {trustPointKeys.map((key) => (
            <motion.div key={key} variants={itemVariants} className="surface-card flex gap-5 p-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cloud text-midnight">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-ink">{t(`items.${key}.title`)}</h3>
                <p className="mt-3 text-base leading-7 text-steel">
                  {t(`items.${key}.description`)}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
