"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, MessageCircleMore } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { Reveal, itemVariants } from "@/components/ui/reveal";
import { contactDetails, policyReviewBenefits } from "@/lib/site-data";

export function PolicyReviewSection() {
  const t = useTranslations("PolicyReview");
  const locale = useLocale();
  const isRTL = locale === "ar";

  return (
    <Reveal id="review" className="section-shell">
      <div className="surface-card bg-midnight p-8 text-white shadow-panel sm:p-10">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className={isRTL ? "lg:order-2 lg:text-right" : ""}>
            <motion.span variants={itemVariants} className="eyebrow border-white/10 bg-white/6 text-white/72">
              {t("eyebrow")}
            </motion.span>
            <motion.h2 variants={itemVariants} className="section-title mt-6 text-white">
              {t("title")}
            </motion.h2>
            <motion.p variants={itemVariants} className="mt-6 text-base leading-8 text-white/70 sm:text-lg">
              {t("description")}
            </motion.p>

            <motion.div
              variants={itemVariants}
              className={`mt-8 flex flex-col gap-4 sm:flex-row ${isRTL ? "sm:flex-row-reverse" : ""}`}
            >
              <a href="#contact" className="button-primary px-6 py-4">
                {t("primaryCta")}
                <ArrowRight className={`h-5 w-5 ${isRTL ? "rotate-180" : ""}`} />
              </a>
              <a
                href={contactDetails.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="button-secondary-dark px-6 py-4"
              >
                {t("secondaryCta")}
                <MessageCircleMore className="h-5 w-5" />
              </a>
            </motion.div>
          </div>

          <div className={`grid gap-4 ${isRTL ? "lg:order-1" : ""}`}>
            {policyReviewBenefits.map((key) => (
              <motion.div
                key={key}
                variants={itemVariants}
                className="rounded-[1.6rem] border border-white/10 bg-white/6 p-5"
              >
                <div className="flex items-start gap-4">
                  <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/10">
                    <CheckCircle2 className="h-5 w-5 text-gold" />
                  </div>
                  <p className="text-base leading-7 text-white/78">{t(`benefits.${key}`)}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
