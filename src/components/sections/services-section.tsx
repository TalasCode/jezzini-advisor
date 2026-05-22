"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";

import { Reveal, itemVariants } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { advisoryAreas } from "@/lib/site-data";

export function ServicesSection() {
  const t = useTranslations("Services");

  return (
    <Reveal id="services" className="section-shell bg-cloud/50">
      <SectionHeading
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
        align="center"
      />

      <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {advisoryAreas.map((service) => (
          <motion.article
            key={service.key}
            variants={itemVariants}
            whileHover={{ y: -8 }}
            className="group surface-card flex h-full flex-col p-7"
          >
            <div className="flex items-start justify-between">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-midnight text-white shadow-soft transition duration-300 group-hover:bg-ink">
                <service.icon className="h-6 w-6" />
              </div>
              <ArrowUpRight className="h-5 w-5 text-steel transition duration-300 group-hover:text-ink" />
            </div>
            <h3 className="mt-8 text-2xl font-semibold text-ink">
              {t(`items.${service.key}.title`)}
            </h3>
            <p className="mt-4 text-base leading-7 text-steel">
              {t(`items.${service.key}.description`)}
            </p>
          </motion.article>
        ))}
      </div>
    </Reveal>
  );
}
