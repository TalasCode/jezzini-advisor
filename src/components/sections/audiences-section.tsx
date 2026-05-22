"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

import { Reveal, itemVariants } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { audienceItems } from "@/lib/site-data";

export function AudiencesSection() {
  const t = useTranslations("Audiences");

  return (
    <Reveal id="audiences" className="section-shell bg-cloud/50">
      <SectionHeading
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
      />

      <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {audienceItems.map((audience) => (
          <motion.article key={audience.key} variants={itemVariants} className="surface-card p-7">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-midnight text-white shadow-soft">
              <audience.icon className="h-6 w-6" />
            </div>
            <h3 className="mt-7 text-2xl font-semibold text-ink">
              {t(`items.${audience.key}.title`)}
            </h3>
            <p className="mt-4 text-base leading-7 text-steel">
              {t(`items.${audience.key}.description`)}
            </p>
          </motion.article>
        ))}
      </div>
    </Reveal>
  );
}
