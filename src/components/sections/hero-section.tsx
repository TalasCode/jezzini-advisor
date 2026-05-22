"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageCircleMore, ShieldCheck } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { itemVariants, Reveal } from "@/components/ui/reveal";
import { contactDetails, heroHighlightKeys } from "@/lib/site-data";

export function HeroSection() {
  const t = useTranslations("Hero");
  const locale = useLocale();
  const isRTL = locale === "ar";

  return (
    <Reveal
      id="top"
      className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_top_left,_rgba(201,176,122,0.18),_transparent_24%),linear-gradient(180deg,_#0c172a_0%,_#07111f_100%)] pt-32 text-white sm:pt-36"
    >
      <div className="absolute inset-0 bg-grid bg-[size:72px_72px] opacity-25" />
      <motion.div
        aria-hidden
        className="absolute left-[-12%] top-24 h-64 w-64 rounded-full bg-white/10 blur-3xl"
        animate={{ y: [0, -24, 0], opacity: [0.35, 0.5, 0.35] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute bottom-12 right-[-8%] h-72 w-72 rounded-full bg-[#7E8A9E]/20 blur-3xl"
        animate={{ y: [0, 22, 0], opacity: [0.35, 0.55, 0.35] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative mx-auto grid max-w-8xl gap-14 px-4 pb-24 pt-8 sm:px-6 lg:grid-cols-[1.25fr_0.75fr] lg:px-8 lg:pb-28">
        <div className={`max-w-3xl ${isRTL ? "lg:order-2 lg:text-right" : ""}`}>
          <motion.span
            variants={itemVariants}
            className="eyebrow border-white/10 bg-white/6 text-white/72"
          >
            {t("eyebrow")}
          </motion.span>
          <motion.h1 variants={itemVariants} className="display-title mt-8 text-white">
            {t("title")}
          </motion.h1>
          <motion.p
            variants={itemVariants}
            className="mt-8 max-w-2xl text-lg leading-8 text-white/72 sm:text-xl"
          >
            {t("subtitle")}
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="mt-5 max-w-2xl text-base leading-7 text-white/58 sm:text-lg"
          >
            {t("supporting")}
          </motion.p>

          <motion.div
            variants={itemVariants}
            className={`mt-10 flex flex-col gap-4 sm:flex-row ${isRTL ? "sm:flex-row-reverse" : ""}`}
          >
            <a href="#review" className="button-primary px-7 py-4">
              {t("primaryCta")}
              <ArrowRight className={`h-5 w-5 ${isRTL ? "rotate-180" : ""}`} />
            </a>
            <a
              href={contactDetails.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="button-secondary-dark px-7 py-4"
            >
              {t("secondaryCta")}
              <MessageCircleMore className="h-5 w-5" />
            </a>
          </motion.div>

          <motion.p variants={itemVariants} className="mt-5 text-sm text-white/50">
            {t("supportLine")}
          </motion.p>

          <motion.div variants={itemVariants} className="mt-12 grid gap-3 sm:grid-cols-3">
            {heroHighlightKeys.map((key) => (
              <div
                key={key}
                className="rounded-2xl border border-white/10 bg-white/6 px-4 py-4 text-sm text-white/70 backdrop-blur-sm"
              >
                {t(`highlights.${key}`)}
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          variants={itemVariants}
          className={isRTL ? "lg:order-1 lg:justify-self-start" : "lg:justify-self-end"}
        >
          <div className="surface-card-dark p-8 text-white">
            <div className={`flex items-center justify-between gap-6 ${isRTL ? "flex-row-reverse text-right" : ""}`}>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/55">
                  {t("card.eyebrow")}
                </p>
                <p className="mt-4 text-3xl font-semibold">{t("card.title")}</p>
              </div>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/8">
                <ShieldCheck className="h-7 w-7 text-gold" />
              </div>
            </div>

            <div className="mt-10 grid gap-6 border-t border-white/10 pt-8">
              <div className={`grid gap-2 ${isRTL ? "text-right" : ""}`}>
                <span className="text-sm uppercase tracking-[0.22em] text-white/48">
                  {t("card.backgroundTitle")}
                </span>
                <p className="text-sm leading-7 text-white/72">{t("card.backgroundText")}</p>
              </div>
              <div className={`grid gap-2 ${isRTL ? "text-right" : ""}`}>
                <span className="text-sm uppercase tracking-[0.22em] text-white/48">
                  {t("card.positioningTitle")}
                </span>
                <p className="text-sm leading-7 text-white/72">{t("card.positioningText")}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </Reveal>
  );
}
