"use client";

import { motion, type Variants } from "framer-motion";
import type { PropsWithChildren } from "react";

import { cn } from "@/lib/utils";

const containerVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.12,
    },
  },
};

export const itemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

type RevealProps = PropsWithChildren<
  {
    as?: "section" | "div";
    className?: string;
    id?: string;
  }
>;

export function Reveal({
  as = "section",
  children,
  className,
  ...props
}: RevealProps) {
  const Component = as === "div" ? motion.div : motion.section;

  return (
    <Component
      className={cn(className)}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      {...props}
    >
      {children}
    </Component>
  );
}
