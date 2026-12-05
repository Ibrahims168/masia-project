"use client";
// Last-resort fallback when the root layout itself fails: it replaces the whole document, so it carries its own
// <html>/<body> and plain inline styles (no app providers or CSS are guaranteed to be available here).
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="he" dir="rtl">
      <body style={{ margin: 0, minHeight: "100vh", display: "grid", placeItems: "center", background: "#051127", color: "#fff", fontFamily: "system-ui, sans-serif", textAlign: "center", padding: 24 }}>
        <div>
          <h1 style={{ fontSize: 28, margin: "0 0 8px" }}>משהו השתבש</h1>
          <p style={{ opacity: 0.75, margin: "0 0 4px" }}>Something went wrong. Please try again.</p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 20, flexWrap: "wrap" }}>
            <button type="button" onClick={reset} style={{ minHeight: 48, padding: "0 24px", borderRadius: 999, border: 0, background: "#D7B576", color: "#051127", fontWeight: 700, fontSize: 15, cursor: "pointer" }}>נסו שוב · Try again</button>
            <a href="/" style={{ minHeight: 48, padding: "0 24px", borderRadius: 999, border: "1px solid rgba(255,255,255,.3)", color: "#fff", fontWeight: 700, fontSize: 15, display: "inline-flex", alignItems: "center", textDecoration: "none" }}>דף הבית · Home</a>
          </div>
        </div>
      </body>
    </html>
  );
}
