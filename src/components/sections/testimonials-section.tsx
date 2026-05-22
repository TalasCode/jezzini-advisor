"use client";

import { motion } from "framer-motion";
import { BriefcaseBusiness } from "lucide-react";
import { useTranslations } from "next-intl";

import { Reveal, itemVariants } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { outcomeKeys } from "@/lib/site-data";

export function TestimonialsSection() {
  const t = useTranslations("Outcomes");

  return (
    <Reveal id="testimonials" className="section-shell bg-cloud/50">
      <SectionHeading
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
        align="center"
      />

      <div className="mt-14 grid gap-5 lg:grid-cols-3">
        {outcomeKeys.map((key) => (
          <motion.article key={key} variants={itemVariants} className="surface-card p-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cloud text-midnight">
              <BriefcaseBusiness className="h-5 w-5" />
            </div>
            <p className="mt-7 text-xs font-semibold uppercase tracking-[0.24em] text-steel">
              {t(`items.${key}.context`)}
            </p>
            <h3 className="mt-4 text-2xl font-semibold text-ink">{t(`items.${key}.title`)}</h3>
            <p className="mt-4 text-base leading-7 text-steel">
              {t(`items.${key}.description`)}
            </p>
          </motion.article>
        ))}
      </div>
    </Reveal>
  );
}
