import Image from "next/image";
import { ArrowUpRight, Linkedin, Mail, MessageCircleMore } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { advisoryAreas, contactDetails, navItems } from "@/lib/site-data";

export function Footer() {
  const t = useTranslations("Footer");
  const common = useTranslations("Common");
  const services = useTranslations("Services");
  const nav = useTranslations("Navbar");
  const contact = useTranslations("Contact");
  const locale = useLocale();
  const isRTL = locale === "ar";

  return (
    <footer className="border-t border-line bg-[#050d19]">
      <div className="mx-auto grid max-w-8xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.2fr_0.8fr_0.9fr_0.9fr] lg:px-8">
        <div className={isRTL ? "text-right" : ""}>
          <div className={`flex items-center gap-4 ${isRTL ? "flex-row-reverse justify-end" : ""}`}>
            <Image
              src="/jra-monogram-light.svg"
              alt="Jezzini Risk Advisory logo"
              width={86}
              height={40}
              className="h-auto w-[76px] shrink-0 object-contain"
            />
            <div className="min-w-0">
              <p
                className={`text-sm font-semibold leading-tight text-white ${
                  isRTL ? "tracking-normal" : "uppercase tracking-[0.16em]"
                }`}
              >
                {common("brand")}
              </p>
              <p className="mt-1 text-xs leading-tight text-white/52">{common("tagline")}</p>
            </div>
          </div>
          <p className="mt-6 max-w-md text-sm leading-7 text-steel">
            {t("description")}
          </p>
        </div>

        <div className={isRTL ? "text-right" : ""}>
          <h3
            className={`text-sm font-semibold text-white ${
              isRTL ? "" : "uppercase tracking-[0.18em]"
            }`}
          >
            {t("quickLinks")}
          </h3>
          <div className="mt-5 grid gap-3 text-sm">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="footer-link">
                {nav(item.key)}
              </a>
            ))}
          </div>
        </div>

        <div className={isRTL ? "text-right" : ""}>
          <h3
            className={`text-sm font-semibold text-white ${
              isRTL ? "" : "uppercase tracking-[0.18em]"
            }`}
          >
            {t("advisoryAreas")}
          </h3>
          <div className="mt-5 grid gap-3 text-sm">
            {advisoryAreas.slice(0, 4).map((service) => (
              <a key={service.key} href="#services" className="footer-link">
                {services(`items.${service.key}.title`)}
              </a>
            ))}
          </div>
        </div>

        <div className={isRTL ? "text-right" : ""}>
          <h3
            className={`text-sm font-semibold text-white ${
              isRTL ? "" : "uppercase tracking-[0.18em]"
            }`}
          >
            {t("connect")}
          </h3>
          <div className="mt-5 grid gap-4 text-sm text-steel">
            <a href={`mailto:${contactDetails.email}`} className="footer-link">
              <Mail className="h-4 w-4" />
              {contactDetails.email}
            </a>
            <a
              href={contactDetails.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="footer-link"
            >
              <MessageCircleMore className="h-4 w-4" />
              {contact("whatsapp")}
            </a>
            <a
              href={contactDetails.linkedInUrl}
              target="_blank"
              rel="noreferrer"
              className="footer-link"
            >
              <Linkedin className="h-4 w-4" />
              {contact("linkedin")}
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/6">
        <div className="mx-auto flex max-w-8xl flex-col gap-4 px-4 py-6 text-sm text-steel sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>{t("copyright", { year: new Date().getFullYear() })}</p>
          <a href="#top" className="footer-link">
            {t("backToTop")}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
