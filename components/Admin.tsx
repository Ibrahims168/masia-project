"use client";
// /admin: Masia's own CRM. Sign-in = the info@masiaofficials.com account in the CRM database (Supabase Auth,
// e-mail + password). The database only lets that account read leads and site activity (db/crm.sql, RLS).
// Refreshes every 15 s: who is on the site now, today's numbers, every lead with its heat and status.
import { Fragment, useCallback, useEffect, useMemo, useState } from "react";
import { CRM_URL, CRM_KEY } from "@/lib/crm";

type Session = { access_token: string; refresh_token: string; expires_at: number; email: string };
type Visitor = { session: string; first_seen: string; last_seen: string; pages: number; visits: number; source: string | null; campaign: string | null; device: string | null; path: string | null };
type Ev = { session: string; kind: "whatsapp" | "visa_check" | "planner_done" | "lead"; detail: string | null; at: string };
type Lead = {
  id: number; created_at: string; ref: string | null; session: string | null; kind: string | null; name: string | null; phone: string | null; email: string | null;
  dest: string | null; dates: string | null; travellers: string | null; budget: string | null; message: string | null; src: string | null;
  details: Record<string, string>; source: string | null; campaign: string | null; status: Status; notes: string | null; next_followup: string | null; booked_value: number | null;
  meta_sent?: Record<string, string>;
};
type Status = "new" | "no_answer" | "interested" | "offer_sent" | "booked" | "ghosted" | "not_relevant";

const ADMIN_EMAIL = "info@masiaofficials.com";
const STORE = "masia_admin_session";
const STATUS: { k: Status; he: string; cls: string; follow?: number }[] = [
  { k: "new", he: "חדש", cls: "bg-sky-500/20 text-sky-200 border-sky-400/40", follow: 0 },
  { k: "no_answer", he: "לא ענה", cls: "bg-amber-500/20 text-amber-200 border-amber-400/40", follow: 1 },
  { k: "interested", he: "מתעניין", cls: "bg-emerald-500/20 text-emerald-200 border-emerald-400/40", follow: 2 },
  { k: "offer_sent", he: "נשלחה הצעה", cls: "bg-violet-500/20 text-violet-200 border-violet-400/40", follow: 2 },
  { k: "booked", he: "סגר 🎉", cls: "bg-[#E2B65F]/25 text-[#F3D28E] border-[#E2B65F]/60" },
  { k: "ghosted", he: "נעלם", cls: "bg-slate-500/20 text-slate-300 border-slate-400/40" },
  { k: "not_relevant", he: "לא רלוונטי", cls: "bg-rose-500/15 text-rose-200 border-rose-400/30" },
];
const ADD_SRC: { k: string; he: string; campaign?: string }[] = [
  { k: "facebook", he: "ממודעה בפייסבוק / אינסטגרם", campaign: "whatsapp" },
  { k: "instagram", he: "אינסטגרם (לא ממודעה)" },
  { k: "referral", he: "המלצה / חבר" },
  { k: "whatsapp", he: "אחר" },
];
const ACTIVE: Status[] = ["new", "no_answer", "interested", "offer_sent"];
const SIG_HE: Record<Ev["kind"], string> = { whatsapp: "לחץ וואטסאפ", visa_check: "בדק ויזה", planner_done: "סיים מתכנן טיול", lead: "שלח טופס" };
const SRC_HE: Record<string, string> = { facebook: "פייסבוק / אינסטגרם", fb: "פייסבוק", ig: "אינסטגרם", instagram: "אינסטגרם", google: "גוגל", direct: "ישיר", whatsapp: "וואטסאפ", referral: "המלצה", "l.instagram.com": "אינסטגרם", "l.facebook.com": "פייסבוק", "m.facebook.com": "פייסבוק" };
// Meta ad ids arrive in utm_content; show the ad's name instead.
const AD_NAMES: Record<string, string> = { "120250384964530650": "מודעה 1 · Tabs", "120250385438500650": "מודעה 2 · ויזה", "120250385438490650": "מודעה 3 · מתכנן" };
const adName = (c: string | null) => (c ? c.split(" · ").map((p) => AD_NAMES[p] ?? p).join(" · ") : "");
const srcName = (s: string | null) => (s ? SRC_HE[s.toLowerCase()] ?? s : "לא ידוע");

// ---------- tiny REST client (no extra packages) ----------
const H = (s?: Session) => ({ apikey: CRM_KEY, "Content-Type": "application/json", ...(s ? { Authorization: `Bearer ${s.access_token}` } : {}) });
async function auth(body: Record<string, string>, grant: "password" | "refresh_token"): Promise<Session> {
  const r = await fetch(`${CRM_URL}/auth/v1/token?grant_type=${grant}`, { method: "POST", headers: H(), body: JSON.stringify(body) });
  const d = await r.json().catch(() => ({}));
  if (!r.ok || !d.access_token) throw new Error(d.error_description || d.msg || "login");
  return { access_token: d.access_token, refresh_token: d.refresh_token, expires_at: Date.now() + (d.expires_in ?? 3600) * 1000, email: d.user?.email ?? "" };
}
const iso = (ms: number) => new Date(ms).toISOString();
const dayStart = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); };
const fmt = (s: string) => new Date(s).toLocaleString("he-IL", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Jerusalem" });
const ago = (s: string) => { const m = Math.round((Date.now() - new Date(s).getTime()) / 60000); return m < 1 ? "עכשיו" : m < 60 ? `לפני ${m} דק׳` : m < 1440 ? `לפני ${Math.round(m / 60)} שע׳` : `לפני ${Math.round(m / 1440)} ימים`; };
const waLink = (phone: string | null, name: string | null) => {
  let d = (phone ?? "").replace(/\D/g, "");
  if (d.startsWith("0")) d = "972" + d.slice(1);
  return d.length >= 9 ? `https://wa.me/${d}?text=${encodeURIComponent(`היי ${name ?? ""}, כאן Masia לגבי הבקשה שלך לטיול 🙂`)}` : "";
};

function heat(l: Lead, sig: Ev[], v?: Visitor) {
  let s = 0; const why: string[] = [];
  if (l.dates) { s += 1; why.push("תאריכים"); }
  if (l.budget) { s += 1; why.push("תקציב"); }
  if (l.travellers) s += 0.5;
  for (const k of ["visa_check", "planner_done", "whatsapp"] as const) if (sig.some((e) => e.kind === k)) { s += 1; why.push(SIG_HE[k]); }
  if (v && v.visits > 1) { s += 1; why.push(`${v.visits} ביקורים`); }
  return { s, why, label: s >= 3 ? "🔥 חם" : s >= 1.5 ? "🟠 פושר" : "🔵 קר", cls: s >= 3 ? "text-orange-300" : s >= 1.5 ? "text-amber-200" : "text-sky-300" };
}

export function Admin() {
  const [ses, setSes] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  const [email, setEmail] = useState(ADMIN_EMAIL);
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [live, setLive] = useState<Visitor[]>([]);
  const [visitors, setVisitors] = useState<Visitor[]>([]);
  const [events, setEvents] = useState<Ev[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [tab, setTab] = useState<"todo" | "all" | Status>("todo");
  const [updated, setUpdated] = useState("");
  const [loadErr, setLoadErr] = useState("");
  const [adding, setAdding] = useState(false);
  const [nl, setNl] = useState({ name: "", phone: "", dest: "", src: "facebook", notes: "" });
  const [addErr, setAddErr] = useState("");

  useEffect(() => {
    document.documentElement.dir = "rtl"; document.documentElement.lang = "he";
    try { const s = JSON.parse(localStorage.getItem(STORE) || "null") as Session | null; if (s?.refresh_token) setSes(s); } catch {}
    setReady(true);
  }, []);
  const save = (s: Session | null) => { setSes(s); try { if (s) localStorage.setItem(STORE, JSON.stringify(s)); else localStorage.removeItem(STORE); } catch {} };

  const fresh = useCallback(async (): Promise<Session | null> => {
    if (!ses) return null;
    if (ses.expires_at - Date.now() > 120_000) return ses;
    try { const n = await auth({ refresh_token: ses.refresh_token }, "refresh_token"); save(n); return n; } catch { save(null); return null; }
  }, [ses]);

  const get = useCallback(async <T,>(path: string): Promise<T> => {
    const s = await fresh(); if (!s) throw new Error("auth");
    const r = await fetch(`${CRM_URL}/rest/v1/${path}`, { headers: H(s), cache: "no-store" });
    if (r.status === 401) { save(null); throw new Error("auth"); }
    if (!r.ok) throw new Error(String(r.status));
    return r.json() as Promise<T>;
  }, [fresh]);

  const load = useCallback(async () => {
    try {
      const now = Date.now();
      const [lv, vs, ev, ld] = await Promise.all([
        get<Visitor[]>(`visitors?select=*&last_seen=gte.${iso(now - 75_000)}&order=last_seen.desc`),
        get<Visitor[]>(`visitors?select=*&last_seen=gte.${iso(now - 30 * 86400_000)}&order=last_seen.desc&limit=20000`),
        get<Ev[]>(`events?select=session,kind,detail,at&at=gte.${iso(now - 60 * 86400_000)}&order=at.desc&limit=20000`),
        get<Lead[]>(`leads?select=*&order=created_at.desc&limit=1000`),
      ]);
      setLive(lv); setVisitors(vs); setEvents(ev); setLeads(ld); setLoadErr("");
      setUpdated(new Date().toLocaleTimeString("he-IL", { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
      try { const k = "masia_admin_cleanup", d = new Date().toDateString(); if (localStorage.getItem(k) !== d) { const s = await fresh(); if (s) await fetch(`${CRM_URL}/rest/v1/rpc/crm_cleanup`, { method: "POST", headers: H(s), body: "{}" }); localStorage.setItem(k, d); } } catch {}
    } catch (e) { if ((e as Error).message !== "auth") setLoadErr("לא הצלחנו לטעון נתונים. ננסה שוב בעוד רגע."); }
  }, [get, fresh]);

  useEffect(() => {
    if (!ses) return;
    load();
    const t = setInterval(() => { if (document.visibilityState === "visible") load(); }, 15_000);
    return () => clearInterval(t);
  }, [ses, load]);

  async function login(e: React.FormEvent) {
    e.preventDefault(); setErr(""); setBusy(true);
    try { save(await auth({ email: email.trim(), password: pw }, "password")); setPw(""); }
    catch { setErr("המייל או הסיסמה לא נכונים."); }
    finally { setBusy(false); }
  }

  async function patch(l: Lead, change: Partial<Lead>) {
    const s = await fresh(); if (!s) return;
    const body = { ...change, updated_at: new Date().toISOString() };
    setLeads((xs) => xs.map((x) => (x.id === l.id ? { ...x, ...body } : x)));
    const r = await fetch(`${CRM_URL}/rest/v1/leads?id=eq.${l.id}`, { method: "PATCH", headers: { ...H(s), Prefer: "return=minimal" }, body: JSON.stringify(body) });
    if (!r.ok) { setLoadErr("השינוי לא נשמר, נסו שוב."); load(); }
  }
  async function addLead(e: React.FormEvent) {
    e.preventDefault(); setAddErr("");
    if (!nl.name.trim() && !nl.phone.trim()) { setAddErr("צריך לפחות שם או טלפון."); return; }
    const s = await fresh(); if (!s) return;
    const src = ADD_SRC.find((x) => x.k === nl.src) ?? ADD_SRC[0];
    setBusy(true);
    try {
      const r = await fetch(`${CRM_URL}/rest/v1/rpc/crm_add_lead`, { method: "POST", headers: H(s),
        body: JSON.stringify({ p_name: nl.name, p_phone: nl.phone, p_dest: nl.dest, p_source: src.k, p_campaign: src.campaign ?? null, p_notes: nl.notes }) });
      if (!r.ok) throw new Error(String(r.status));
      setNl({ name: "", phone: "", dest: "", src: nl.src, notes: "" }); setAdding(false); setTab("todo"); load();
    } catch { setAddErr("הליד לא נשמר, נסו שוב."); }
    finally { setBusy(false); }
  }
  const setStatus = (l: Lead, k: Status) => {
    const f = STATUS.find((x) => x.k === k)?.follow;
    patch(l, { status: k, next_followup: f === undefined ? null : new Date(Date.now() + f * 86400_000).toISOString() });
  };

  // ---------- numbers ----------
  const bySession = useMemo(() => { const m = new Map<string, Ev[]>(); for (const e of events) { const a = m.get(e.session) ?? []; a.push(e); m.set(e.session, a); } return m; }, [events]);
  const visBy = useMemo(() => new Map(visitors.map((v) => [v.session, v])), [visitors]);
  const stats = useMemo(() => {
    const t0 = dayStart(), w0 = Date.now() - 7 * 86400_000, m0 = Date.now() - 30 * 86400_000;
    const seenSince = (t: number) => visitors.filter((v) => new Date(v.last_seen).getTime() >= t).length;
    const evSince = (k: Ev["kind"], t: number) => events.filter((e) => e.kind === k && new Date(e.at).getTime() >= t).length;
    const leadsSince = (t: number) => leads.filter((l) => new Date(l.created_at).getTime() >= t).length;
    const booked = leads.filter((l) => l.status === "booked" && new Date(l.created_at).getTime() >= m0);
    const srcRows = new Map<string, { v: number; wa: number; leads: number; booked: number }>();
    const row = (k: string) => { const r = srcRows.get(k) ?? { v: 0, wa: 0, leads: 0, booked: 0 }; srcRows.set(k, r); return r; };
    const key = (src: string | null, camp: string | null) => { const ad = (camp ?? "").split(" · ").find((p) => AD_NAMES[p]); return ad ? `${srcName(src)} · ${AD_NAMES[ad]}` : srcName(src); };
    for (const v of visitors) if (new Date(v.last_seen).getTime() >= w0) row(key(v.source, v.campaign)).v++;
    for (const e of events) if (e.kind === "whatsapp" && new Date(e.at).getTime() >= w0) { const vv = visBy.get(e.session); row(key(vv?.source ?? null, vv?.campaign ?? null)).wa++; }
    for (const l of leads) if (new Date(l.created_at).getTime() >= w0) { const r = row(key(l.source, l.campaign)); r.leads++; if (l.status === "booked") r.booked++; }
    return {
      today: seenSince(t0), week: seenSince(w0), waToday: evSince("whatsapp", t0), waWeek: evSince("whatsapp", w0),
      leadsToday: leadsSince(t0), leadsWeek: leadsSince(w0), booked: booked.length, bookedValue: booked.reduce((a, l) => a + (Number(l.booked_value) || 0), 0),
      todo: leads.filter((l) => l.status === "new" || (ACTIVE.includes(l.status) && l.next_followup && new Date(l.next_followup).getTime() <= Date.now())).length,
      sources: [...srcRows.entries()].sort((a, b) => b[1].v - a[1].v),
    };
  }, [visitors, events, leads, visBy]);

  const shown = leads.filter((l) =>
    tab === "all" ? true : tab === "todo" ? l.status === "new" || (ACTIVE.includes(l.status) && !!l.next_followup && new Date(l.next_followup).getTime() <= Date.now()) : l.status === tab);

  // ---------- UI ----------
  const shell = "min-h-screen bg-[#0B1426] text-[#F6F1E9] font-[Heebo,system-ui,sans-serif]";
  if (!ready) return <main className={shell} />;
  if (!ses) return (
    <main className={`${shell} flex items-center justify-center p-6`} dir="rtl">
      <form onSubmit={login} className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#24304A]/70 p-6 space-y-4">
        <div className="text-center"><div className="text-2xl font-extrabold tracking-wide">masia</div><div className="text-xs text-[#E2B65F] tracking-[.3em] mt-1">CRM</div></div>
        <label className="block text-sm">מייל<input dir="ltr" className="mt-1 w-full rounded-lg bg-black/30 border border-white/15 px-3 py-2" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" /></label>
        <label className="block text-sm">סיסמה<input dir="ltr" type="password" className="mt-1 w-full rounded-lg bg-black/30 border border-white/15 px-3 py-2" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="current-password" /></label>
        {err && <p className="text-rose-300 text-sm">{err}</p>}
        <button disabled={busy || !pw} className="w-full rounded-lg bg-[#E2B65F] text-[#0B1426] font-bold py-2 disabled:opacity-50">{busy ? "נכנס…" : "כניסה"}</button>
      </form>
    </main>
  );

  const Card = ({ t, v, sub, gold }: { t: string; v: string | number; sub?: string; gold?: boolean }) => (
    <div className={`rounded-2xl border p-4 ${gold ? "border-[#E2B65F]/50 bg-[#E2B65F]/10" : "border-white/10 bg-[#24304A]/60"}`}>
      <div className="text-xs text-white/60">{t}</div><div className="text-3xl font-extrabold mt-1">{v}</div>{sub && <div className="text-xs text-white/50 mt-1">{sub}</div>}
    </div>
  );

  return (
    <main className={`${shell} p-4 md:p-8`} dir="rtl">
      <header className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div><div className="text-2xl font-extrabold">masia <span className="text-[#E2B65F] text-sm align-middle tracking-[.3em]">CRM</span></div>
          <div className="text-xs text-white/50">מתעדכן כל 15 שניות · עודכן {updated || "…"}</div></div>
        <button onClick={() => save(null)} className="text-xs rounded-lg border border-white/15 px-3 py-1.5 text-white/70">יציאה</button>
      </header>
      {loadErr && <div className="mb-4 rounded-lg bg-rose-500/15 border border-rose-400/30 px-3 py-2 text-sm">{loadErr}</div>}

      <section className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        <div className="col-span-2 md:col-span-1 rounded-2xl border border-emerald-400/40 bg-emerald-500/10 p-4">
          <div className="text-xs text-emerald-200 flex items-center gap-2"><span className="inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />באתר עכשיו</div>
          <div className="text-5xl font-extrabold mt-1">{live.length}</div>
          <div className="text-xs text-white/60 mt-1">{live.length ? [...new Set(live.map((v) => srcName(v.source)))].join(" · ") : "אין גולשים כרגע"}</div>
        </div>
        <Card t="גולשים היום" v={stats.today} sub={`${stats.week} ב-7 ימים`} />
        <Card t="לחיצות וואטסאפ היום" v={stats.waToday} sub={`${stats.waWeek} ב-7 ימים`} />
        <Card t="לידים היום" v={stats.leadsToday} sub={`${stats.leadsWeek} ב-7 ימים`} />
        <Card t="לטיפול עכשיו" v={stats.todo} sub="חדשים + תזכורות שהגיע זמנן" gold />
        <Card t="סגירות (30 יום)" v={stats.booked} sub={stats.bookedValue ? `₪${stats.bookedValue.toLocaleString("he-IL")}` : undefined} gold />
      </section>

      {live.length > 0 && (
        <section className="mb-6 rounded-2xl border border-white/10 bg-[#24304A]/40 p-4">
          <h2 className="text-sm font-bold mb-2">מי באתר עכשיו</h2>
          <ul className="text-sm space-y-1">{live.map((v) => (
            <li key={v.session} className="flex flex-wrap gap-x-3 text-white/80"><span>{v.device === "mobile" ? "📱" : "💻"} {srcName(v.source)}</span><span dir="ltr" className="text-white/50">{v.path}</span>
              <span className="text-white/50">{v.visits > 1 ? `ביקור ${v.visits}` : "ביקור ראשון"} · {v.pages} עמודים</span>
              {(bySession.get(v.session) ?? []).filter((e) => e.kind !== "lead").slice(0, 3).map((e, i) => <span key={i} className="text-[#E2B65F]">{SIG_HE[e.kind]}</span>)}</li>))}</ul>
        </section>
      )}

      <section className="mb-6 rounded-2xl border border-white/10 bg-[#24304A]/40 p-4 overflow-x-auto">
        <h2 className="text-sm font-bold mb-2">מאיפה מגיעים (7 ימים)</h2>
        <table className="w-full text-sm"><thead className="text-white/50 text-xs"><tr><th className="text-right font-normal py-1">מקור</th><th className="font-normal">גולשים</th><th className="font-normal">וואטסאפ</th><th className="font-normal">לידים</th><th className="font-normal">סגירות</th></tr></thead>
          <tbody>{stats.sources.map(([k, r]) => <tr key={k} className="border-t border-white/5"><td className="py-1.5">{k}</td><td className="text-center">{r.v}</td><td className="text-center">{r.wa}</td><td className="text-center">{r.leads}</td><td className="text-center">{r.booked}</td></tr>)}
            {!stats.sources.length && <tr><td colSpan={5} className="py-2 text-white/50">עדיין אין נתונים</td></tr>}</tbody></table>
      </section>

      <div className="mb-4">
        {!adding ? (
          <button onClick={() => { setAdding(true); setAddErr(""); }} className="rounded-xl bg-emerald-500 text-white font-bold px-4 py-2 text-sm">➕ ליד מוואטסאפ / טלפון</button>
        ) : (
          <form onSubmit={addLead} className="rounded-2xl border border-emerald-400/40 bg-emerald-500/10 p-4 grid gap-2 md:grid-cols-2 max-w-3xl">
            <div className="md:col-span-2 text-sm font-bold">ליד חדש שפנה בוואטסאפ או בטלפון</div>
            <input autoFocus placeholder="שם" value={nl.name} onChange={(e) => setNl({ ...nl, name: e.target.value })} className="rounded-lg bg-black/30 border border-white/15 px-3 py-2 text-sm" />
            <input placeholder="טלפון" dir="ltr" inputMode="tel" value={nl.phone} onChange={(e) => setNl({ ...nl, phone: e.target.value })} className="rounded-lg bg-black/30 border border-white/15 px-3 py-2 text-sm text-right" />
            <input placeholder="יעד (למשל גאורגיה)" value={nl.dest} onChange={(e) => setNl({ ...nl, dest: e.target.value })} className="rounded-lg bg-black/30 border border-white/15 px-3 py-2 text-sm" />
            <select value={nl.src} onChange={(e) => setNl({ ...nl, src: e.target.value })} className="rounded-lg bg-black/30 border border-white/15 px-3 py-2 text-sm">
              {ADD_SRC.map((x) => <option key={x.k} value={x.k} className="bg-[#0B1426]">{x.he}</option>)}
            </select>
            <textarea placeholder="מה ביקש? (תאריכים, כמה אנשים, תקציב…)" value={nl.notes} onChange={(e) => setNl({ ...nl, notes: e.target.value })} className="md:col-span-2 rounded-lg bg-black/30 border border-white/15 px-3 py-2 text-sm min-h-[3rem]" />
            {addErr && <p className="md:col-span-2 text-rose-300 text-sm">{addErr}</p>}
            <div className="md:col-span-2 flex gap-2">
              <button disabled={busy} className="rounded-lg bg-emerald-500 text-white font-bold px-4 py-2 text-sm disabled:opacity-50">{busy ? "שומר…" : "שמירה"}</button>
              <button type="button" onClick={() => setAdding(false)} className="rounded-lg border border-white/15 px-4 py-2 text-sm text-white/70">ביטול</button>
            </div>
          </form>
        )}
      </div>

      <nav className="flex flex-wrap gap-2 mb-4 text-sm">
        {([["todo", `לטיפול (${stats.todo})`], ["all", `כל הלידים (${leads.length})`], ...STATUS.map((s) => [s.k, `${s.he} (${leads.filter((l) => l.status === s.k).length})`])] as [typeof tab, string][]).map(([k, t]) =>
          <button key={k} onClick={() => setTab(k)} className={`rounded-full px-3 py-1 border ${tab === k ? "bg-[#E2B65F] text-[#0B1426] border-[#E2B65F] font-bold" : "border-white/15 text-white/70"}`}>{t}</button>)}
      </nav>

      <section className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {shown.map((l) => {
          const sig = l.session ? bySession.get(l.session) ?? [] : [];
          const h = heat(l, sig, l.session ? visBy.get(l.session) : undefined);
          const st = STATUS.find((s) => s.k === l.status)!;
          const wa = waLink(l.phone, l.name);
          const due = l.next_followup && ACTIVE.includes(l.status) && new Date(l.next_followup).getTime() <= Date.now();
          const extra = Object.entries(l.details || {}).filter(([k, v]) => v && !["kind", "lang", "src", "rid", "page", "landing", "elapsed", "dest", "dates", "travellers", "budget", "match", "entered"].includes(k)).slice(0, 6);
          return (
            <article key={l.id} className={`rounded-2xl border p-4 bg-[#24304A]/60 ${due ? "border-[#E2B65F]/70" : "border-white/10"}`}>
              <div className="flex items-start justify-between gap-2">
                <div><div className="font-bold text-lg">{l.name || "ללא שם"}</div><div className="text-xs text-white/50">{fmt(l.created_at)} · {ago(l.created_at)} · {l.kind === "whatsapp" ? "💬 וואטסאפ · " : ""}{srcName(l.source)}{l.campaign && l.campaign !== "whatsapp" ? ` · ${adName(l.campaign)}` : ""}</div></div>
                <div className="text-left"><div className={`text-sm font-bold ${h.cls}`}>{h.label}</div><span className={`inline-block mt-1 text-xs rounded-full border px-2 py-0.5 ${st.cls}`}>{st.he}</span></div>
              </div>
              <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1 text-sm">
                {l.dest && <><dt className="text-white/50">יעד</dt><dd>{l.dest}</dd></>}
                {l.dates && <><dt className="text-white/50">תאריכים</dt><dd>{l.dates}</dd></>}
                {l.travellers && <><dt className="text-white/50">נוסעים</dt><dd>{l.travellers}</dd></>}
                {l.budget && <><dt className="text-white/50">תקציב</dt><dd>{l.budget}</dd></>}
                {extra.map(([k, v]) => <Fragment key={k}><dt className="text-white/50">{k}</dt><dd className="truncate">{String(v)}</dd></Fragment>)}
              </dl>
              {l.message && <p className="mt-2 text-sm text-white/80 whitespace-pre-wrap">“{l.message}”</p>}
              {h.why.length > 0 && <div className="mt-2 flex flex-wrap gap-1">{h.why.map((w) => <span key={w} className="text-[11px] rounded-full bg-white/5 border border-white/10 px-2 py-0.5 text-white/70">{w}</span>)}</div>}
              <div className="mt-3 flex flex-wrap gap-2">
                {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-emerald-500 text-white text-sm font-bold px-3 py-1.5">וואטסאפ</a>}
                {l.phone && <a href={`tel:${l.phone}`} dir="ltr" className="rounded-lg border border-white/15 text-sm px-3 py-1.5">{l.phone}</a>}
                {l.email && <a href={`mailto:${l.email}`} className="rounded-lg border border-white/15 text-sm px-3 py-1.5 truncate max-w-[12rem]" dir="ltr">{l.email}</a>}
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {STATUS.map((s) => <button key={s.k} onClick={() => setStatus(l, s.k)} className={`text-xs rounded-full border px-2.5 py-1 ${l.status === s.k ? s.cls + " font-bold" : "border-white/10 text-white/60"}`}>{s.he}</button>)}
              </div>
              {l.status === "booked" && (
                <label className="mt-2 flex items-center gap-2 text-sm">סכום העסקה ₪
                  <input type="number" defaultValue={l.booked_value ?? ""} onBlur={(e) => { const n = Number(e.target.value); if ((l.booked_value ?? 0) !== n) patch(l, { booked_value: n || null }); }} className="w-28 rounded-lg bg-black/30 border border-white/15 px-2 py-1" dir="ltr" />
                  {!l.booked_value && <span className="text-xs text-[#E2B65F]">הזינו סכום כדי לדווח לפייסבוק</span>}
                </label>)}
              {l.meta_sent && Object.keys(l.meta_sent).length > 0 && <div className="mt-1 text-[11px] text-emerald-300">✓ דווח לפייסבוק: {Object.keys(l.meta_sent).map((k) => (k === "Purchase" ? "סגירה" : "ליד איכותי")).join(" · ")}</div>}
              {l.next_followup && ACTIVE.includes(l.status) && <div className={`mt-2 text-xs ${due ? "text-[#E2B65F] font-bold" : "text-white/50"}`}>⏰ {due ? "הגיע הזמן לחזור אליו" : `לחזור אליו ב-${fmt(l.next_followup)}`}</div>}
              <textarea defaultValue={l.notes ?? ""} placeholder="הערות…" onBlur={(e) => { if ((l.notes ?? "") !== e.target.value) patch(l, { notes: e.target.value }); }}
                className="mt-2 w-full rounded-lg bg-black/25 border border-white/10 px-2 py-1.5 text-sm min-h-[2.5rem]" />
              {l.ref && <div className="mt-1 text-[10px] text-white/30" dir="ltr">{l.ref}</div>}
            </article>
          );
        })}
        {!shown.length && <p className="text-white/50 text-sm">{tab === "todo" ? "אין כרגע לידים לטיפול 👌" : "אין לידים כאן."}</p>}
      </section>
    </main>
  );
}
