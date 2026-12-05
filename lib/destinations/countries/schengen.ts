import { p, SCHENGEN_RULES, SCHENGEN_LINKS } from "@/lib/i18n";
import type { Pair } from "@/lib/i18n";
import type { Region, VisaDetail, VisaEntry } from "../types";
import { CHECKED, DOC_PASSPORT, DOC_RETURN, DOC_HOTEL, DOC_INSURANCE } from "./shared";

// Entry rules for Israeli passports in any Schengen country.
export const SCHENGEN_IL: VisaDetail = {
  checked: CHECKED, level: "secondary",
  auth: p("None today. ETIAS pre-registration is planned but not yet operating; the EU will announce it months ahead.", "لا شيء حالياً. التسجيل المسبق ETIAS مخطط له لكنه لم يبدأ بعد؛ وسيعلن عنه الاتحاد الأوروبي قبل أشهر.", "אין כרגע. רישום מוקדם ETIAS מתוכנן אך עוד לא פועל; האיחוד יודיע עליו חודשים מראש."),
  stay: p("90 days in any 180 days, across all Schengen countries together", "90 يوماً خلال أي 180 يوماً، في كل دول شنغن مجتمعة", "90 יום בכל 180 יום, בכל מדינות שנגן יחד"),
  passport: p("Issued within the last 10 years and valid at least 3 months after you leave the Schengen area.", "صادر خلال آخر 10 سنوات وصالح 3 أشهر على الأقل بعد مغادرة منطقة شنغن.", "הונפק ב-10 השנים האחרונות ובתוקף לפחות 3 חודשים אחרי היציאה מאזור שנגן."),
  docs: [DOC_PASSPORT, DOC_RETURN, DOC_HOTEL, p("Proof of sufficient funds", "إثبات وجود أموال كافية", "הוכחת אמצעים כספיים"), DOC_INSURANCE],
  processing: p("Nothing to apply for. At the border, the Entry/Exit System (EES) takes your fingerprints and photo on the first visit.", "لا حاجة لأي طلب. عند الحدود يسجّل نظام الدخول والخروج (EES) بصماتك وصورتك في الزيارة الأولى.", "אין צורך להגיש דבר. בגבול, מערכת הכניסה והיציאה (EES) סורקת טביעות אצבע ותמונה בביקור הראשון."),
  restrictions: [p("No work on visa-free entry. Overstaying the 90/180 rule can lead to fines and an entry ban.", "لا عمل مع الدخول بدون تأشيرة. تجاوز قاعدة 90/180 قد يؤدي إلى غرامات ومنع دخول.", "אין לעבוד בכניסה ללא ויזה. חריגה מכלל 90/180 עלולה להוביל לקנס ולאיסור כניסה.")],
  sources: SCHENGEN_LINKS,
};

export const schengenVisa = (k: string, img: string, flag: string, form: string, r: Region, n: Pair, extra: Pair): VisaEntry => ({
  k, img, flag, form, r, n, extra, links: SCHENGEN_LINKS, rules: SCHENGEN_RULES as VisaEntry["rules"], il: SCHENGEN_IL,
});
