"use client";
import Image from "next/image";
import { Photo, imgKey } from "@/components/Photo";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Instagram, Heart, MessageCircle, Send, Bookmark, MapPin, BadgeCheck, ChevronLeft, ChevronRight, ArrowUpRight, X, Star, Hotel, CarFront, Plane } from "lucide-react";
import { p, t } from "@/lib/i18n";
import { useLang } from "@/lib/lang";
import { SOCIAL } from "@/lib/config";
import { useDragToClose } from "@/lib/useDragToClose";
import { useFocusTrap } from "@/lib/useFocusTrap";

// Photos live in public/img/insta/ (or give a full `src`). Add or swap posts here (portrait photos look best).
// Each post is also a story bubble; `short` is the label under the bubble.
type Post = { img: string; src?: string; short: ReturnType<typeof p>; place: ReturnType<typeof p>; cap: ReturnType<typeof p> };
const POSTS: Post[] = [
  { img: "phiphi-boats", short: p("Phi Phi", "في في", "פי פי"), place: p("Phi Phi Islands, Thailand", "جزر في في، تايلاند", "איי פי פי, תאילנד"),
    cap: p("Longtail boats waiting for the next island hop 🌴", "قوارب الذيل الطويل بانتظار الجولة القادمة بين الجزر 🌴", "סירות הזנב הארוך מחכות לקפיצה הבאה בין האיים 🌴") },
  { img: "phuket-street", short: p("Phuket", "بوكيت", "פוקט"), place: p("Phuket, Thailand", "بوكيت، تايلاند", "פוקט, תאילנד"),
    cap: p("Golden hour, arches and good food. Every corner is a story ✨", "الساعة الذهبية وأقواس وأكل رائع. كل زاوية حكاية ✨", "שעת זהב, קשתות ואוכל טוב. כל פינה היא סיפור ✨") },
  { img: "songthaew", short: p("Patong", "باتونغ", "פטונג"), place: p("Patong, Phuket", "باتونغ، بوكيت", "פטונג, פוקט"),
    cap: p("Hop on a red songthaew and let the sunset do the rest 🧡", "اركب السونغثاو الأحمر ودع الغروب يكمل الباقي 🧡", "עולים על סונגטאו אדום ונותנים לשקיעה לעשות את השאר 🧡") },
  { img: "santorini", short: p("Santorini", "سانتوريني", "סנטוריני"), place: p("Santorini, Greece", "سانتوريني، اليونان", "סנטוריני, יוון"),
    cap: p("White houses, blue domes and the best sunset in the Aegean 🌅", "بيوت بيضاء وقباب زرقاء وأجمل غروب في بحر إيجه 🌅", "בתים לבנים, כיפות כחולות והשקיעה הכי יפה בים האגאי 🌅") },
  { img: "venice", src: "/img/eu/venice.jpg", short: p("Venice", "البندقية", "ונציה"), place: p("Venice, Italy", "البندقية، إيطاليا", "ונציה, איטליה"),
    cap: p("Getting lost in the canals is the whole plan 🛶", "الضياع بين القنوات هو الخطة كلها 🛶", "ללכת לאיבוד בין התעלות, זאת כל התוכנית 🛶") },
  { img: "bali-temple", short: p("Bali", "بالي", "באלי"), place: p("Bali, Indonesia", "بالي، إندونيسيا", "באלי, אינדונזיה"),
    cap: p("Rice terraces, temples and slow mornings 🌿", "مدرجات الأرز والمعابد وصباحات هادئة 🌿", "טרסות אורז, מקדשים ובקרים איטיים 🌿") },
];
const srcOf = (post: Post) => post.src ?? `/img/insta/${post.img}.jpg`;

// Story HIGHLIGHTS (the round bubbles): our customers' photos by theme. Each highlight holds several slides.
// PLACEHOLDERS: swap each `src` for a real customer photo (portrait, ~1080x1920 looks best) and edit the captions.
type Pair = ReturnType<typeof p>;
type Slide = { src: string; cap: Pair; who?: Pair };
const HIGHLIGHTS: { k: string; label: Pair; Icon: typeof Star; slides: Slide[] }[] = [
  { k: "hotels", label: p("Hotels", "الفنادق", "מלונות"), Icon: Hotel, slides: [
    { src: "/img/insta/ht-lobby.jpg", cap: p("Lobbies that feel like a palace ✨", "ردهات تشعركم وكأنكم في قصر ✨", "לובי שמרגיש כמו ארמון ✨") },
    { src: "/img/insta/ht-corridor.jpg", cap: p("Every detail chosen with care 🤍", "كل تفصيل مختار بعناية 🤍", "כל פרט נבחר בקפידה 🤍") },
    { src: "/img/insta/ht-atrium.jpg", cap: p("Green, bright and calm 🌿", "أخضر ومشرق وهادئ 🌿", "ירוק, מואר ורגוע 🌿") },
    { src: "/img/insta/ht-dubai.jpg", cap: p("City towers with a beach at the door 🌴", "أبراج المدينة والشاطئ على بعد خطوات 🌴", "מגדלי העיר עם חוף ליד הדלת 🌴") },
    { src: "/img/insta/ht-hill.jpg", cap: p("Hotels picked for the view and the location 📍", "فنادق مختارة للإطلالة والموقع 📍", "מלונות שנבחרו בגלל הנוף והמיקום 📍") },
  ] },
  { k: "transfers", label: p("Transfers", "التنقلات", "העברות"), Icon: CarFront, slides: [
    { src: "/img/insta/tr-chauffeur.jpg", cap: p("Your driver is waiting, door open 🚘", "سائقكم بانتظاركم والباب مفتوح 🚘", "הנהג כבר מחכה, הדלת פתוחה 🚘") },
    { src: "/img/insta/tr-van.jpg", cap: p("Room for the whole family and the suitcases 🧳", "مكان للعائلة كلها وللحقائب 🧳", "מקום לכל המשפחה ולמזוודות 🧳") },
    { src: "/img/insta/tr-champagne.jpg", cap: p("Arrive in style 🥂", "وصول بأناقة 🥂", "מגיעים בסטייל 🥂") },
    { src: "/img/insta/tr-tuktuk.jpg", cap: p("…or a tuk-tuk through Bangkok 🛺", "…أو توك توك في شوارع بانكوك 🛺", "…או טוק טוק ברחובות בנגקוק 🛺") },
  ] },
  { k: "flights", label: p("Flights", "الرحلات", "טיסות"), Icon: Plane, slides: [
    { src: "/img/insta/fl-wing.jpg", cap: p("On the way to the holiday ✈️", "في الطريق إلى العطلة ✈️", "בדרך לחופשה ✈️") },
    { src: "/img/insta/fl-window.jpg", cap: p("A window seat, of course 🪟", "مقعد بجانب النافذة طبعاً 🪟", "מושב ליד החלון, ברור 🪟") },
    { src: "/img/insta/fl-business.jpg", cap: p("Business class? We'll find the best deal 💺", "درجة رجال الأعمال؟ نجد لكم أفضل سعر 💺", "מחלקת עסקים? נמצא את הדיל הכי טוב 💺") },
    { src: "/img/insta/fl-private.jpg", cap: p("And for the big occasions, a private jet 🛩️", "وللمناسبات الكبيرة، طائرة خاصة 🛩️", "ולאירועים הגדולים, מטוס פרטי 🛩️") },
  ] },
];
// every slide in order, with its highlight (hi) and position inside it (si)
const FLAT = HIGHLIGHTS.flatMap((h, hi) => h.slides.map((sl, si) => ({ ...sl, hi, si, n: h.slides.length })));
const firstOf = (hi: number) => FLAT.findIndex((x) => x.hi === hi);

const tx = {
  tag: p("Instagram", "إنستغرام", "אינסטגרם"),
  h: p("Follow the journey", "تابعوا الرحلة معنا", "עקבו אחרי המסע"),
  l: p("Destinations we love, new ideas and travel tips. Follow along on Instagram.", "وجهات نحبها وأفكار جديدة ونصائح سفر. تابعونا على إنستغرام.", "יעדים שאנחנו אוהבים, רעיונות חדשים וטיפים לטיול. עקבו אחרינו באינסטגרם."),
  follow: p("Follow us", "تابعونا", "עקבו אחרינו"),
  stories: p("Tap a story", "اضغطوا على قصة", "לחצו על סטורי"),
  view: p("View on Instagram", "شاهدوا على إنستغرام", "לצפייה באינסטגרם"),
  story: p("story", "قصة", "סטורי"),
  like: p("Like", "إعجاب", "לייק"),
  comment: p("Comment on Instagram (opens in a new tab)", "التعليق على إنستغرام (يفتح في نافذة جديدة)", "תגובה באינסטגרם (נפתח בכרטיסייה חדשה)"),
  share: p("Share from Instagram (opens in a new tab)", "المشاركة من إنستغرام (يفتح في نافذة جديدة)", "שיתוף מאינסטגרם (נפתח בכרטיסייה חדשה)"),
};

const IG_GRADIENT = "bg-[linear-gradient(45deg,#F58529,#DD2A7B_45%,#8134AF_75%,#515BD4)]";
const STORY_MS = 5000;

export function InstaFeed() {
  const { lang } = useLang();
  const [liked, setLiked] = useState<Record<number, boolean>>({});
  const [burst, setBurst] = useState<number | null>(null);
  const [story, setStory] = useState<number | null>(null); // open story index
  const [seen, setSeen] = useState<Record<number, boolean>>({});
  const row = useRef<HTMLUListElement>(null);
  const step = () => {
    const el = row.current, first = el?.children[0] as HTMLElement | undefined;
    return first ? first.offsetWidth + parseFloat(getComputedStyle(el!).columnGap || "16") : 0;
  };
  // arrows: move one post; dir 1 = forward in the reading direction
  const scrollBy = (dir: 1 | -1) => row.current?.scrollBy({ left: dir * step() * (lang === "en" ? 1 : -1), behavior: "smooth" });
  const url = SOCIAL.instagram;
  const openStory = useCallback((i: number) => setStory(i), []);
  const markSeen = useCallback((i: number) => setSeen((s) => (s[i] ? s : { ...s, [i]: true })), []);
  const closeStory = useCallback(() => setStory(null), []);
  if (!url) return null;
  const handle = url.replace(/\/+$/, "").split("/").pop()!;
  const like = (i: number, on?: boolean) => {
    setLiked((s) => ({ ...s, [i]: on ?? !s[i] }));
    if (on !== false) { setBurst(i); setTimeout(() => setBurst((b) => (b === i ? null : b)), 700); }
  };

  return (
    <section id="instagram" className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 sm:pt-24 short:pt-14">
      {/* Header: title + follow pill | stories (one row from lg, so the posts fit a laptop screen) */}
      <div className="mb-6 grid gap-5 short:mb-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-10">
        <div data-reveal className="text-center sm:text-start">
          <span className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold text-white ${IG_GRADIENT}`}><Instagram size={14} />{tx.tag[lang]}</span>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-5xl short:mt-3 short:text-4xl">{tx.h[lang]}</h2>
          <p className="mx-auto mt-3 max-w-xl text-[15.5px] text-ink-soft sm:mx-0 sm:text-lg short:mt-2 short:text-base">{tx.l[lang]}</p>
          <a href={url} target="_blank" rel="noopener noreferrer"
            className="group mt-4 inline-flex max-w-full items-center gap-2.5 rounded-full bg-white py-1.5 pe-1.5 ps-1.5 shadow-soft ring-1 ring-sand-300 transition hover:shadow-card short:mt-3">
            <span className={`rounded-full p-[2px] ${IG_GRADIENT}`}>
              <span className="block rounded-full bg-white p-[1.5px]">
                <Image src="/brand/masia-logo.jpg" alt="Masia" width={36} height={36} className="size-8 rounded-full object-cover sm:size-9" />
              </span>
            </span>
            <span dir="ltr" className="flex min-w-0 items-center gap-1 text-[14px] font-bold text-ink"><span className="truncate">@{handle}</span><BadgeCheck size={14} className="shrink-0 text-[#3897F0]" /></span>
            <span className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-extrabold text-white transition group-hover:brightness-110 ${IG_GRADIENT}`}>
              <Instagram size={15} />{tx.follow[lang]}
            </span>
          </a>
        </div>

        {/* Story highlights: our customers' photos by theme (ring turns grey once seen). Tap to open the story viewer. */}
        <ul data-reveal className="no-scrollbar mx-auto flex w-fit max-w-full gap-3 overflow-x-auto px-1 pb-1 pt-1 sm:gap-4 lg:mx-0 lg:max-w-[34rem]">
          {HIGHLIGHTS.map((h, i) => (
            <li key={h.k} className="shrink-0">
              <button type="button" onClick={() => openStory(firstOf(i))} aria-label={`${h.label[lang]} · ${tx.story[lang]}`}
                className="group flex w-[70px] flex-col items-center gap-1.5 sm:w-[76px]">
                <span className={`relative rounded-full p-[2.5px] transition duration-300 group-hover:scale-105 group-active:scale-95 ${seen[i] ? "bg-sand-300" : IG_GRADIENT}`}>
                  <span className="block rounded-full bg-[#F8F6F1] p-[2.5px]">
                    <span className="relative block size-[60px] overflow-hidden rounded-full sm:size-[66px] short:size-[58px]">
                      <Photo img={imgKey(h.slides[0].src)} alt="" fill sizes="70px" className="object-cover transition duration-700 group-hover:scale-110" />
                    </span>
                  </span>
                  {/* theme icon badge */}
                  <span className="absolute -bottom-0.5 -end-0.5 grid size-6 place-items-center rounded-full bg-gradient-to-br from-[#F3E6C9] to-[#D7B576] text-ink shadow-soft ring-2 ring-[#F8F6F1]"><h.Icon size={12} strokeWidth={2.4} /></span>
                </span>
                <span className="w-full truncate text-center text-[12px] font-bold text-ink">{h.label[lang]}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Posts in Instagram frames: one swipeable row (big cards on phones, 3 on tablets, 4 on laptops+); arrows on desktop */}
      <div className="relative">
      {/* soft Instagram-coloured glow behind the posts */}
      <div aria-hidden className="pointer-events-none absolute inset-x-[10%] top-1/4 -z-10 h-1/2 rounded-full bg-[linear-gradient(90deg,#F58529,#DD2A7B,#8134AF,#515BD4)] opacity-[.18] blur-3xl" />
      <ul ref={row}
        className="no-scrollbar -mx-4 -mb-12 flex snap-x snap-mandatory scroll-px-4 gap-3.5 overflow-x-auto overscroll-x-contain px-4 pb-16 pt-2 md:-mx-6 md:gap-5 md:px-6 md:scroll-px-6 md:[mask-image:linear-gradient(90deg,transparent,#000_28px,#000_calc(100%-28px),transparent)]">
        {POSTS.map((post, i) => {
          const on = !!liked[i];
          return (
            <li key={post.img} className="w-[74%] shrink-0 snap-start sm:w-[55%] md:w-[calc((100%-2.5rem)/3)] lg:w-[calc((100%-3.75rem)/4)]">
              {/* gradient frame that lights up on hover */}
              <div className="group/post relative rounded-[1.75rem] p-[2px] transition duration-500 md:hover:-translate-y-1.5">
              <span aria-hidden className={`absolute inset-0 rounded-[1.75rem] opacity-0 transition duration-500 group-hover/post:opacity-100 ${IG_GRADIENT}`} />
              <article dir="ltr" className="relative overflow-hidden rounded-[1.6rem] bg-white text-ink shadow-card ring-1 ring-sand-300 transition group-hover/post:ring-transparent">
                {/* photo with the post header laid over its top; double-tap to like, like the real app */}
                <div className="relative aspect-square cursor-pointer select-none overflow-hidden bg-sand-100" onDoubleClick={() => like(i, true)}>
                  <Photo img={imgKey(srcOf(post))} alt={post.place[lang]} fill sizes="(max-width:640px) 75vw, (max-width:768px) 55vw, (max-width:1024px) 33vw, 320px" className="object-cover transition duration-700 group-hover/post:scale-[1.05]" />
                  <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/55 to-transparent" />
                  <div className="absolute inset-x-0 top-0 flex items-center gap-2.5 p-3 text-white">
                    <span className={`shrink-0 rounded-full p-[2px] ${IG_GRADIENT}`}>
                      <span className="block rounded-full bg-white p-[1.5px]">
                        <Image src="/brand/masia-logo.jpg" alt="" width={28} height={28} className="size-7 rounded-full object-cover" />
                      </span>
                    </span>
                    <div className="min-w-0 flex-1 leading-tight drop-shadow">
                      <p className="flex items-center gap-1 text-[13px] font-bold">{handle}<BadgeCheck size={13} className="text-[#7cc4ff]" /></p>
                      <p dir={lang === "en" ? "ltr" : "rtl"} className="flex items-center gap-1 truncate text-[11.5px] text-white/85"><MapPin size={11} className="shrink-0" />{post.place[lang]}</p>
                    </div>
                  </div>
                  <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 transition duration-500 group-hover/post:opacity-100" />
                  <a href={url} target="_blank" rel="noopener noreferrer" onDoubleClick={(e) => e.stopPropagation()}
                    className="absolute bottom-3 left-1/2 inline-flex -translate-x-1/2 translate-y-2 items-center gap-1.5 whitespace-nowrap rounded-full bg-white/95 px-3.5 py-1.5 text-[12.5px] font-bold text-ink opacity-0 shadow-soft transition duration-300 group-hover/post:translate-y-0 group-hover/post:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100">
                    <Instagram size={14} />Instagram<ArrowUpRight size={13} />
                  </a>
                  {burst === i && (
                    <Heart aria-hidden size={96} className="insta-burst absolute left-1/2 top-1/2 fill-white text-white drop-shadow-[0_6px_20px_rgba(0,0,0,.35)]" />
                  )}
                </div>
                {/* actions + caption */}
                <div className="px-3.5 pb-3.5 pt-3">
                  <div className="flex items-center gap-3.5">
                    {/* each icon sits in a 36px tap area; the negative margin keeps the row looking exactly the same */}
                    <button type="button" onClick={() => like(i)} aria-pressed={on} aria-label={tx.like[lang]} className="-m-[7px] grid size-9 place-items-center transition active:scale-90">
                      <Heart size={22} className={`transition ${on ? "fill-[#ED4956] text-[#ED4956] insta-pop" : "hover:text-ink-soft"}`} />
                    </button>
                    <a href={url} target="_blank" rel="noopener noreferrer" aria-label={tx.comment[lang]} className="-m-[7px] grid size-9 place-items-center transition hover:text-ink-soft"><MessageCircle size={22} className="-scale-x-100" /></a>
                    <a href={url} target="_blank" rel="noopener noreferrer" aria-label={tx.share[lang]} className="-m-[7px] grid size-9 place-items-center transition hover:text-ink-soft"><Send size={21} /></a>
                    <Bookmark size={21} aria-hidden className="ms-auto" />
                  </div>
                  <p dir={lang === "en" ? "ltr" : "rtl"} className="mt-2 line-clamp-2 text-[13px] leading-snug">
                    <bdi className="font-bold">{handle}</bdi> {post.cap[lang]}
                  </p>
                </div>
              </article>
              </div>
            </li>
          );
        })}
      </ul>
      {/* desktop arrows */}
      {[{ d: -1 as const, I: lang === "en" ? ChevronLeft : ChevronRight, side: "-start-5", l: t.prev[lang] }, { d: 1 as const, I: lang === "en" ? ChevronRight : ChevronLeft, side: "-end-5", l: t.next[lang] }].map(({ d, I, side, l }) => (
        <button key={l} type="button" onClick={() => scrollBy(d)} aria-label={l}
          className={`absolute top-1/2 z-10 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-white text-ink shadow-card ring-1 ring-sand-300 transition hover:bg-gold md:grid ${side}`}>
          <I size={20} />
        </button>
      ))}
      </div>

      {story !== null && (
        <StoryViewer start={story} handle={handle} url={url} onSeen={markSeen} onClose={closeStory} />
      )}
    </section>
  );
}

// Full-screen story viewer: progress bars, auto-advance, tap sides to go back/forward, hold to pause,
// arrow keys / Esc, swipe down to close on phones.
function StoryViewer({ start, handle, url, onSeen, onClose }: { start: number; handle: string; url: string; onSeen: (i: number) => void; onClose: () => void }) {
  const { lang } = useLang();
  const [i, setI] = useState(start);
  const [prog, setProg] = useState(0); // 0..1 of the current story
  const [paused, setPaused] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  useDragToClose(panel, onClose, { media: "(max-width: 639px)" });
  const dlg = useRef<HTMLDivElement>(null);
  useFocusTrap(dlg);
  const slide = FLAT[i];
  const hl = HIGHLIGHTS[slide.hi];

  const cur = useRef(start);
  cur.current = i;
  const go = useCallback((d: 1 | -1) => {
    const n = cur.current + d;
    if (n >= FLAT.length) { onClose(); return; } // after the last slide: close
    setProg(0);
    setI(Math.max(0, n));
  }, [onClose]);
  useEffect(() => { onSeen(FLAT[i].hi); }, [i, onSeen]);
  // holding to pause should not also count as a tap when released
  const downAt = useRef(0);

  // Sideways swipe = jump to the next / previous highlight (like Instagram moving between accounts).
  // Hebrew/Arabic: swipe right = next; English: swipe left = next. The story follows the finger while dragging.
  const goGroup = useCallback((d: 1 | -1) => {
    const hi = FLAT[cur.current].hi + d;
    if (hi >= HIGHLIGHTS.length) { onClose(); return; }
    const n = FLAT.findIndex((x) => x.hi === Math.max(0, hi));
    setProg(0);
    setI(n < 0 ? 0 : n);
  }, [onClose]);
  const sw = useRef({ x: 0, y: 0, on: false, horiz: false });
  const swiped = useRef(false);
  const [dragX, setDragX] = useState(0);
  const onTouchStart = (e: React.TouchEvent) => { const t = e.touches[0]; sw.current = { x: t.clientX, y: t.clientY, on: true, horiz: false }; swiped.current = false; };
  const onTouchMove = (e: React.TouchEvent) => {
    const st = sw.current; if (!st.on) return;
    const t = e.touches[0], dx = t.clientX - st.x, dy = t.clientY - st.y;
    if (!st.horiz) { if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) st.horiz = true; else if (Math.abs(dy) > 10) { st.on = false; return; } }
    if (st.horiz) { setPaused(true); setDragX(dx); }
  };
  const onTouchEnd = () => {
    const st = sw.current; st.on = false;
    if (!st.horiz) return;
    swiped.current = true;
    const dx = dragX;
    setDragX(0); setPaused(false);
    if (Math.abs(dx) > 60) goGroup((lang === "en" ? dx < 0 : dx > 0) ? 1 : -1);
  };

  // timer: grows the bar, moves on when full
  useEffect(() => {
    if (paused) return;
    const t0 = performance.now() - prog * STORY_MS;
    let raf = 0;
    const tick = (now: number) => {
      const v = (now - t0) / STORY_MS;
      if (v >= 1) { go(1); return; }
      setProg(v);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, paused, go]);

  // lock the page, keyboard
  useEffect(() => {
    const html = document.documentElement, body = document.body;
    const prev = [html.style.overflow, body.style.overflow];
    html.style.overflow = body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      const fwd = lang === "en" ? "ArrowRight" : "ArrowLeft", back = lang === "en" ? "ArrowLeft" : "ArrowRight";
      if (e.key === fwd) go(1);
      if (e.key === back) go(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => { [html.style.overflow, body.style.overflow] = prev; document.removeEventListener("keydown", onKey); };
  }, [go, onClose, lang]);

  // tap zones follow the reading direction: the "start" third goes back, the rest goes forward
  const tap = (e: React.MouseEvent<HTMLDivElement>) => {
    if (swiped.current) { swiped.current = false; return; } // it was a swipe
    if (performance.now() - downAt.current > 300) return; // it was a hold, not a tap
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const back = lang === "en" ? x < 1 / 3 : x > 2 / 3;
    go(back ? -1 : 1);
  };

  return createPortal(
    <div ref={dlg} style={{ outline: "none" }} className="fixed inset-0 z-[90] flex items-center justify-center bg-[#051127]/90 backdrop-blur-md" role="dialog" aria-modal="true" aria-label={hl.label[lang]}>
      <div className="fade-in absolute inset-0" onClick={onClose} />
      <button type="button" onClick={onClose} aria-label={t.close[lang]}
        className="absolute end-4 top-4 z-20 hidden size-11 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/25 transition hover:rotate-90 hover:bg-white hover:text-ink sm:grid"><X size={20} /></button>
      {/* desktop arrows beside the story */}
      {[{ d: -1 as const, I: lang === "en" ? ChevronLeft : ChevronRight, side: "start-[max(1rem,calc(50%-15rem))]", l: t.prev[lang] }, { d: 1 as const, I: lang === "en" ? ChevronRight : ChevronLeft, side: "end-[max(1rem,calc(50%-15rem))]", l: t.next[lang] }].map(({ d, I, side, l }) => (
        <button key={l} type="button" onClick={() => go(d)} aria-label={l} disabled={d === -1 && i === 0}
          className={`absolute top-1/2 z-20 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow-card transition hover:scale-105 disabled:opacity-0 sm:grid ${side}`}><I size={22} /></button>
      ))}

      <div ref={panel} className="sheet-in relative h-[100dvh] w-full overflow-hidden bg-black sm:h-[min(88vh,820px)] sm:w-auto sm:aspect-[9/16] sm:rounded-[1.75rem] sm:shadow-[0_40px_120px_-30px_rgba(0,0,0,.8)]"
        onTouchStart={onTouchStart} onTouchMove={onTouchMove} onTouchEnd={onTouchEnd} onTouchCancel={onTouchEnd}>
        <div className="absolute inset-0" style={{ transform: dragX ? `translate3d(${dragX}px,0,0) rotate(${dragX / 40}deg)` : undefined, opacity: dragX ? 1 - Math.min(Math.abs(dragX) / 600, 0.35) : 1, transition: dragX ? "none" : "transform .3s cubic-bezier(.22,1,.36,1), opacity .3s" }}>
        {/* photo (tap area) */}
        <div className="absolute inset-0 cursor-pointer select-none" onClick={tap}
          onPointerDown={() => { downAt.current = performance.now(); setPaused(true); }} onPointerUp={() => setPaused(false)} onPointerLeave={() => setPaused(false)}>
          <Photo key={i} img={imgKey(slide.src)} alt={hl.label[lang]} fill sizes="(max-width:640px) 100vw, 480px" className="fade-in object-cover" priority />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/75" />
        </div>

        {/* progress bars */}
        <div className="pointer-events-none absolute inset-x-3 top-3 z-10 flex gap-1" dir="ltr">
          {hl.slides.map((_, k) => (
            <span key={k} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/35">
              <span className="block h-full rounded-full bg-white" style={{ width: `${k < slide.si ? 100 : k === slide.si ? prog * 100 : 0}%` }} />
            </span>
          ))}
        </div>

        {/* header */}
        <div className="pointer-events-none absolute inset-x-3 top-6 z-10 flex items-center gap-2.5 text-white" dir="ltr">
          <span className={`shrink-0 rounded-full p-[2px] ${IG_GRADIENT}`}>
            <span className="block rounded-full bg-black p-[1.5px]">
              <Image src="/brand/masia-logo.jpg" alt="" width={32} height={32} className="h-8 w-8 rounded-full object-cover" />
            </span>
          </span>
          <span className="min-w-0 flex-1 leading-tight">
            <span className="flex items-center gap-1 text-[13.5px] font-bold">{handle}<BadgeCheck size={13} className="text-[#3897F0]" /></span>
            <span dir={lang === "en" ? "ltr" : "rtl"} className="flex items-center gap-1 text-[11.5px] font-semibold text-[#F3E6C9]"><hl.Icon size={11} />{hl.label[lang]}</span>
          </span>
          <button type="button" onClick={onClose} aria-label={t.close[lang]} className="pointer-events-auto grid size-9 place-items-center rounded-full text-white sm:hidden"><X size={22} /></button>
        </div>

        {/* caption + CTA */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-white">
          <p key={i} dir={lang === "en" ? "ltr" : "rtl"} className="fade-up text-[18px] font-extrabold leading-snug drop-shadow">{slide.cap[lang]}</p>
          {slide.who && <p dir={lang === "en" ? "ltr" : "rtl"} className="mt-1.5 text-[13px] font-semibold text-white/75 drop-shadow">{slide.who[lang]}</p>}
          <a href={url} target="_blank" rel="noopener noreferrer"
            className="pointer-events-auto mt-4 flex items-center justify-center gap-2 rounded-full bg-white py-3 text-[14.5px] font-extrabold text-ink shadow-card transition hover:-translate-y-0.5">
            <Instagram size={17} className="text-[#DD2A7B]" />{tx.view[lang]}<ArrowUpRight size={15} className="rtl:-scale-x-100" />
          </a>
        </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
