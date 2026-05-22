"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

import { Reveal, itemVariants } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { processSteps } from "@/lib/site-data";

export function ProcessSection() {
  const t = useTranslations("Process");

  return (
    <Reveal id="process" className="section-shell">
      <SectionHeading
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
        align="center"
      />

      <div className="mt-14 grid gap-5 lg:grid-cols-4">
        {processSteps.map((step) => (
          <motion.article key={step.key} variants={itemVariants} className="surface-card p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-steel">
              {step.step}
            </p>
            <h3 className="mt-4 text-2xl font-semibold text-ink">
              {t(`steps.${step.key}.title`)}
            </h3>
            <p className="mt-4 text-base leading-7 text-steel">
              {t(`steps.${step.key}.description`)}
            </p>
          </motion.article>
        ))}
      </div>
    </Reveal>
  );
}
