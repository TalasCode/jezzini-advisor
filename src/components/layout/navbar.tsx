"use client";

import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { Link } from "@/i18n/navigation";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { navItems } from "@/lib/site-data";

export function Navbar() {
  const locale = useLocale();
  const t = useTranslations("Navbar");
  const common = useTranslations("Common");
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const isRTL = locale === "ar";
  const isLightSurface = isScrolled;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  function renderBrandLockup() {
    return (
      <Link href="/" className="flex min-w-0 items-center gap-3">
        <div className={`flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
          <div
            className={`flex items-center gap-3 shrink-0 ${isRTL ? "flex-row-reverse" : ""}`}
          >
            <span
              className={`font-display text-[2rem] leading-none tracking-[-0.04em] ${
                isLightSurface ? "text-midnight" : "text-white"
              }`}
            >
              JRA
            </span>
            <span className="h-px w-5 rounded-full bg-gold/85" />
          </div>
          <div className={`hidden min-w-0 xl:block ${isRTL ? "text-right" : ""}`}>
            <p
              className={`truncate text-[0.78rem] font-semibold leading-none ${
                isLightSurface ? "text-midnight/92" : "text-white/95"
              } ${isRTL ? "tracking-normal" : "uppercase tracking-[0.18em]"}`}
            >
              {common("brand")}
            </p>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-8xl px-4 pt-4 sm:px-6 lg:px-8">
        <motion.nav
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className={`rounded-full border px-4 py-3 transition-all duration-300 sm:px-6 ${
            isLightSurface
              ? "border-slate-200/90 bg-white/95 shadow-soft backdrop-blur-xl"
              : "border-white/10 bg-midnight/84 shadow-panel backdrop-blur-xl"
          }`}
        >
          <div
            className={`flex items-center justify-between gap-4 lg:hidden ${isRTL ? "flex-row-reverse" : ""}`}
          >
            {renderBrandLockup()}
            <button
              type="button"
              aria-label="Toggle navigation"
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full border lg:hidden ${
                isLightSurface
                  ? "border-midnight/10 bg-midnight/4 text-midnight"
                  : "border-white/12 bg-white/10 text-white"
              }`}
              onClick={() => setIsOpen((open) => !open)}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          <div
            className={`hidden lg:grid lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:items-center lg:gap-6 xl:gap-8 ${
              isRTL ? "lg:[direction:rtl]" : ""
            }`}
          >
            <div className="min-w-0">{renderBrandLockup()}</div>

            <div className="hidden min-w-0 items-center justify-center gap-6 xl:flex 2xl:gap-8">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap text-sm font-medium leading-none transition ${
                    isLightSurface
                      ? "text-midnight/84 hover:text-midnight"
                      : "text-white/74 hover:text-white"
                  }`}
                >
                  {t(item.key)}
                </a>
              ))}
            </div>

            <div
              className={`flex items-center gap-3 justify-self-end ${isRTL ? "flex-row-reverse justify-self-start" : ""}`}
            >
              <LanguageSwitcher
                className="shrink-0"
                theme={isLightSurface ? "light" : "dark"}
              />
              <a
                href="#contact"
                className={`inline-flex shrink-0 whitespace-nowrap rounded-full border px-5 py-3 text-sm font-semibold leading-none transition duration-300 hover:-translate-y-0.5 ${
                  isLightSurface
                    ? "border-midnight/12 bg-midnight text-white hover:bg-ink"
                    : "border-white/15 bg-white/5 text-white hover:border-white/25 hover:bg-white/10"
                }`}
              >
                {t("contactCta")}
              </a>
              <a
                href="#review"
                className={`inline-flex shrink-0 whitespace-nowrap rounded-full px-6 py-3 text-sm font-semibold leading-none transition duration-300 hover:-translate-y-0.5 ${
                  isLightSurface
                    ? "bg-cloud text-midnight hover:bg-white"
                    : "bg-white text-midnight hover:bg-gold"
                }`}
              >
                {t("reviewCta")}
              </a>
            </div>
          </div>
        </motion.nav>
      </div>

      {isOpen ? (
        <div className="px-4 pt-4 sm:px-6 lg:hidden">
          <div className="mx-auto max-w-8xl overflow-hidden rounded-[2rem] border border-white/12 bg-midnight/96 p-6 shadow-panel backdrop-blur-2xl">
            <div className={`flex ${isRTL ? "justify-end" : "justify-start"}`}>
              <LanguageSwitcher theme="dark" />
            </div>
            <div className="mt-4 flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`rounded-2xl border border-white/8 px-4 py-3 text-sm text-white/80 transition hover:bg-white/5 hover:text-white ${
                    isRTL ? "text-right" : ""
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {t(item.key)}
                </a>
              ))}
            </div>
            <div className="mt-6 grid gap-3">
              <a
                href="#contact"
                className="button-secondary-dark justify-center px-5 py-3 text-sm"
                onClick={() => setIsOpen(false)}
              >
                {t("contactCta")}
              </a>
              <a
                href="#review"
                className="button-primary justify-center px-5 py-3 text-sm"
                onClick={() => setIsOpen(false)}
              >
                {t("reviewCta")}
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
