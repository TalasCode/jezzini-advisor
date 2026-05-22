"use client";

import { motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";

import { Reveal, itemVariants } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { aboutStats, founderCredentials } from "@/lib/site-data";

export function AboutSection() {
  const t = useTranslations("About");
  const locale = useLocale();
  const isRTL = locale === "ar";

  return (
    <Reveal id="about" className="section-shell">
      <div className="grid gap-14 lg:grid-cols-[1fr_0.9fr] lg:items-start">
        <div className={isRTL ? "lg:order-2" : ""}>
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={t("title")}
            description={t("description")}
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {founderCredentials.map((item) => (
              <motion.div key={item.key} variants={itemVariants} className="surface-card p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-midnight text-white shadow-soft">
                  <item.icon className="h-5 w-5" />
                </div>
                <p className="mt-5 text-lg font-semibold text-ink">
                  {t(`credentials.${item.key}.title`)}
                </p>
                <p className="mt-3 text-base leading-7 text-steel">
                  {t(`credentials.${item.key}.description`)}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className={`grid gap-4 lg:pt-16 ${isRTL ? "lg:order-1" : ""}`}>
          {aboutStats.map((statKey) => (
            <motion.div key={statKey} variants={itemVariants} className="surface-card p-8">
              <p className="font-display text-4xl leading-none text-midnight sm:text-5xl">
                {t(`stats.${statKey}.value`)}
              </p>
              <p className="mt-4 text-base font-medium leading-7 text-steel">
                {t(`stats.${statKey}.label`)}
              </p>
            </motion.div>
          ))}

          <motion.div variants={itemVariants} className="surface-card bg-midnight p-8 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/55">
              {t("perspectiveEyebrow")}
            </p>
            <p className="mt-4 text-xl leading-8 text-white">{t("perspectiveText")}</p>
          </motion.div>
        </div>
      </div>
    </Reveal>
  );
}
