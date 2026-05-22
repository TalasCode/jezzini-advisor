import type { LucideIcon } from "lucide-react";
import {
  BadgeCheck,
  BriefcaseBusiness,
  Building2,
  HeartPulse,
  Landmark,
  LifeBuoy,
  MessageCircleMore,
  School,
  ShieldCheck,
  ShieldPlus,
  Stethoscope,
  Store,
  UsersRound,
} from "lucide-react";

export const locales = ["en", "ar"] as const;
export type AppLocale = (typeof locales)[number];

export const navItems = [
  { href: "#about", key: "about" },
  { href: "#process", key: "process" },
  { href: "#audiences", key: "audiences" },
  { href: "#services", key: "services" },
  { href: "#corporate", key: "corporate" },
  { href: "#faq", key: "faq" },
  { href: "#contact", key: "contact" },
] as const;

export const heroHighlightKeys = [
  "banking",
  "review",
  "claims",
] as const;

export const founderCredentials: Array<{
  key: "banking" | "compliance" | "vip" | "insurance";
  icon: LucideIcon;
}> = [
  { key: "banking", icon: BriefcaseBusiness },
  { key: "compliance", icon: ShieldCheck },
  { key: "vip", icon: BadgeCheck },
  { key: "insurance", icon: HeartPulse },
];

export const aboutStats = ["experience", "clients", "advisory"] as const;

export const processSteps = [
  { key: "review", step: "01" },
  { key: "gaps", step: "02" },
  { key: "recommend", step: "03" },
  { key: "support", step: "04" },
] as const;

export const audienceItems: Array<{
  key:
    | "smes"
    | "schools"
    | "clinics"
    | "restaurants"
    | "professionals";
  icon: LucideIcon;
}> = [
  { key: "smes", icon: Building2 },
  { key: "schools", icon: School },
  { key: "clinics", icon: Stethoscope },
  { key: "restaurants", icon: Store },
  { key: "professionals", icon: UsersRound },
];

export const advisoryAreas: Array<{
  key:
    | "review"
    | "employee"
    | "medical"
    | "corporate"
    | "claims"
    | "planning";
  icon: LucideIcon;
}> = [
  { key: "review", icon: ShieldPlus },
  { key: "employee", icon: UsersRound },
  { key: "medical", icon: HeartPulse },
  { key: "corporate", icon: Building2 },
  { key: "claims", icon: LifeBuoy },
  { key: "planning", icon: Landmark },
];

export const trustPointKeys = [
  "advisory",
  "communication",
  "responsiveness",
  "relationships",
] as const;

export const corporateSegments = [
  "smes",
  "schools",
  "clinics",
  "restaurants",
  "companies",
  "institutions",
] as const;

export const corporatePillarKeys = [
  "employee",
  "structure",
  "continuity",
] as const;

export const outcomeKeys = [
  "clarity",
  "employee",
  "claims",
] as const;

export const policyReviewBenefits = [
  "clarity",
  "comparison",
  "support",
] as const;

export const faqKeys = [
  "existing",
  "businesses",
  "claims",
  "response",
  "referrals",
] as const;

export const contactMethods: Array<{
  key: "email" | "location" | "response";
  icon: LucideIcon;
}> = [
  { key: "email", icon: BadgeCheck },
  { key: "location", icon: Landmark },
  { key: "response", icon: MessageCircleMore },
];

export const contactDetails = {
  email: "contact@jezziniriskadvisory.com",
  whatsappUrl: "https://wa.me/96100000000",
  linkedInUrl: "https://www.linkedin.com/company/jezzini-risk-advisory",
  location: {
    en: "Beirut, Lebanon",
    ar: "بيروت، لبنان",
  },
};
