"use client";

import { motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";

import { Reveal, itemVariants } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { corporatePillarKeys, corporateSegments } from "@/lib/site-data";

export function CorporateSection() {
  const t = useTranslations("Corporate");
  const locale = useLocale();
  const isRTL = locale === "ar";

  return (
    <Reveal
      id="corporate"
      className="section-shell bg-[linear-gradient(180deg,_#0b1628_0%,_#07111f_100%)] text-white"
    >
      <div className="grid gap-14 lg:grid-cols-[1fr_1fr]">
        <div className={isRTL ? "lg:order-2" : ""}>
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={t("title")}
            description={t("description")}
            theme="dark"
          />

          <motion.div variants={itemVariants} className="mt-10 flex flex-wrap gap-3">
            {corporateSegments.map((segment) => (
              <span
                key={segment}
                className="rounded-full border border-white/10 bg-white/6 px-4 py-2 text-sm text-white/76"
              >
                {t(`segments.${segment}`)}
              </span>
            ))}
          </motion.div>
        </div>

        <div className={`grid gap-4 ${isRTL ? "lg:order-1" : ""}`}>
          {corporatePillarKeys.map((key) => (
            <motion.div
              key={key}
              variants={itemVariants}
              className="rounded-[2rem] border border-white/10 bg-white/6 p-7 backdrop-blur-sm"
            >
              <h3 className="text-2xl font-semibold text-white">{t(`items.${key}.title`)}</h3>
              <p className="mt-4 text-base leading-7 text-white/70">
                {t(`items.${key}.description`)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
