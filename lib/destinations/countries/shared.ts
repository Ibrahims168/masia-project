import { p } from "@/lib/i18n";
import type { Link } from "../types";

// Date the new-country data was researched. Update it when you re-check a country.
export const CHECKED = "2026-12-04";

export const NSC: Link = { l: "Israel NSC · Travel warnings", href: "https://www.gov.il/he/departments/dynamiccollectors/travel-warnings-nsc" };
export const fcdo = (slug: string, name: string): Link => ({ l: `UK FCDO · ${name}`, href: `https://www.gov.uk/foreign-travel-advice/${slug}` });
export const CHABAD: Link = { l: "Chabad.org", href: "https://www.chabad.org/" };

// Sentences reused by several countries
export const PASS_6M = p(
  "Valid for your whole stay; we recommend at least 6 months left.",
  "صالح طوال مدة الإقامة؛ ننصح بأن تتبقى 6 أشهر على الأقل.",
  "בתוקף לכל תקופת השהייה; מומלץ שיישארו לפחות 6 חודשים.",
);
export const DOC_PASSPORT = p("Israeli passport", "جواز سفر إسرائيلي", "דרכון ישראלי");
export const DOC_RETURN = p("Return or onward ticket", "تذكرة عودة أو متابعة", "כרטיס חזור או המשך");
export const DOC_HOTEL = p("Hotel booking or address of stay", "حجز الفندق أو عنوان الإقامة", "הזמנת מלון או כתובת שהייה");
export const DOC_INSURANCE = p("Travel health insurance", "تأمين صحي للسفر", "ביטוח בריאות לנסיעות");

export const NO_TIP_SERVICE = p("10% in restaurants, if service isn't on the bill", "10% في المطاعم إن لم تكن الخدمة مشمولة", "10% במסעדות, אם השירות לא כלול בחשבון");
