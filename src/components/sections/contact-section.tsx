"use client";

import { motion } from "framer-motion";
import { Linkedin, Mail, MapPin, MessageCircleMore } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { type FormEvent, useState } from "react";

import { Reveal, itemVariants } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { contactDetails } from "@/lib/site-data";

type SubmitState = {
  type: "idle" | "success" | "error";
  message: string;
};

export function ContactSection() {
  const t = useTranslations("Contact");
  const locale = useLocale();
  const isRTL = locale === "ar";
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<SubmitState>({
    type: "idle",
    message: "",
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitState({ type: "idle", message: "" });

    const formData = new FormData(event.currentTarget);
    const payload = {
      locale,
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      message: String(formData.get("message") ?? ""),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message ?? "Unable to send your request.");
      }

      event.currentTarget.reset();
      setSubmitState({
        type: "success",
        message: result.message ?? "",
      });
    } catch (error) {
      setSubmitState({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "An unexpected error occurred. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Reveal id="contact" className="section-shell">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className={isRTL ? "lg:order-2" : ""}>
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={t("title")}
            description={t("description")}
          />

          <motion.div variants={itemVariants} className="mt-10 space-y-4">
            <div className="surface-card flex items-start gap-4 p-5">
              <div className="icon-chip">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.18em] text-steel">
                  {t("methods.email.label")}
                </p>
                <a
                  href={`mailto:${contactDetails.email}`}
                  className="mt-2 block text-lg font-semibold text-ink"
                >
                  {t("methods.email.value")}
                </a>
              </div>
            </div>

            <div className="surface-card flex items-start gap-4 p-5">
              <div className="icon-chip">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.18em] text-steel">
                  {t("methods.location.label")}
                </p>
                <p className="mt-2 text-lg font-semibold text-ink">
                  {locale === "ar" ? contactDetails.location.ar : contactDetails.location.en}
                </p>
              </div>
            </div>

            <div className="surface-card flex items-start gap-4 p-5">
              <div className="icon-chip">
                <MessageCircleMore className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.18em] text-steel">
                  {t("methods.response.label")}
                </p>
                <p className="mt-2 text-base leading-7 text-ink">{t("methods.response.value")}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className={`mt-8 flex flex-wrap gap-3 ${isRTL ? "justify-start" : ""}`}
          >
            <a
              href={contactDetails.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="button-ink px-5 py-3"
            >
              <MessageCircleMore className="h-5 w-5" />
              {t("whatsapp")}
            </a>
            <a
              href={contactDetails.linkedInUrl}
              target="_blank"
              rel="noreferrer"
              className="button-secondary px-5 py-3"
            >
              <Linkedin className="h-5 w-5" />
              {t("linkedin")}
            </a>
          </motion.div>

          <motion.div variants={itemVariants} className="mt-6 surface-card p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-steel">
              {t("fitEyebrow")}
            </p>
            <p className="mt-3 text-base leading-7 text-ink">{t("fitText")}</p>
          </motion.div>
        </div>

        <motion.div variants={itemVariants} className={`surface-card p-7 sm:p-8 ${isRTL ? "lg:order-1" : ""}`}>
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-steel">
              {t("formEyebrow")}
            </p>
            <p className="mt-3 text-base leading-7 text-ink">{t("formIntro")}</p>
          </div>

          <form className="grid gap-5" onSubmit={handleSubmit}>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2">
                <span className="text-sm font-medium text-ink">{t("fields.name")}</span>
                <input
                  required
                  name="name"
                  type="text"
                  className="input-field"
                  placeholder={t("placeholders.name")}
                />
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-medium text-ink">{t("fields.email")}</span>
                <input
                  required
                  name="email"
                  type="email"
                  className="input-field"
                  placeholder={t("placeholders.email")}
                />
              </label>
            </div>

            <label className="grid gap-2">
              <span className="text-sm font-medium text-ink">{t("fields.phone")}</span>
              <input
                required
                name="phone"
                type="tel"
                className="input-field"
                placeholder={t("placeholders.phone")}
              />
            </label>

            <label className="grid gap-2">
              <span className="text-sm font-medium text-ink">{t("fields.message")}</span>
              <textarea
                required
                name="message"
                rows={6}
                className="input-field min-h-[160px] resize-none"
                placeholder={t("placeholders.message")}
              />
            </label>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={isSubmitting}
                className="button-ink justify-center px-6 py-4 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? t("submitting") : t("submit")}
              </button>

              {submitState.type !== "idle" ? (
                <p
                  className={`text-sm ${
                    submitState.type === "success" ? "text-emerald-700" : "text-rose-700"
                  }`}
                >
                  {submitState.message}
                </p>
              ) : null}
            </div>
          </form>
        </motion.div>
      </div>
    </Reveal>
  );
}
