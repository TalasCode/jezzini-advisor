"use client";

import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";

import { usePathname, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

const options = [
  { value: "en", label: "EN" },
  { value: "ar", label: "AR" },
] as const;

type LanguageSwitcherProps = {
  className?: string;
  theme?: "dark" | "light";
};

export function LanguageSwitcher({
  className,
  theme = "dark",
}: LanguageSwitcherProps) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("Common");
  const [isPending, startTransition] = useTransition();
  const isLight = theme === "light";

  return (
    <div
      aria-label={t("language")}
      className={cn(
        "inline-flex rounded-full p-1 shadow-soft backdrop-blur-sm",
        isLight
          ? "border border-midnight/10 bg-white/92"
          : "border border-white/14 bg-white/8",
        className,
      )}
      role="group"
    >
      {options.map((option) => {
        const isActive = locale === option.value;

        return (
          <button
            key={option.value}
            type="button"
            disabled={isPending || isActive}
            onClick={() =>
              startTransition(() => {
                router.replace(pathname, { locale: option.value });
              })
            }
            className={cn(
              "rounded-full px-3 py-2 text-xs font-semibold tracking-[0.18em] transition",
              isActive
                ? isLight
                  ? "bg-midnight text-white"
                  : "bg-white text-midnight"
                : isLight
                  ? "text-midnight/75 hover:bg-midnight/5 hover:text-midnight"
                  : "text-white/85 hover:bg-white/6 hover:text-white",
              isPending && "opacity-70",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
