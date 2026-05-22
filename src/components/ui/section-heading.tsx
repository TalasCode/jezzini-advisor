"use client";

import { motion } from "framer-motion";
import { useLocale } from "next-intl";

import { itemVariants } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
}: SectionHeadingProps) {
  const locale = useLocale();
  const isRTL = locale === "ar";

  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center"
          ? "mx-auto text-center"
          : isRTL
            ? "text-right"
            : "text-left",
      )}
    >
      <motion.span
        variants={itemVariants}
        className={cn(
          "eyebrow",
          theme === "dark" && "border-white/10 bg-white/6 text-white/72",
        )}
      >
        {eyebrow}
      </motion.span>
      <motion.h2
        variants={itemVariants}
        className={cn("section-title mt-5", theme === "dark" && "text-white")}
      >
        {title}
      </motion.h2>
      <motion.p
        variants={itemVariants}
        className={cn(
          "mt-6 text-base leading-8 sm:text-lg",
          theme === "dark" ? "text-white/70" : "text-steel",
        )}
      >
        {description}
      </motion.p>
    </div>
  );
}
