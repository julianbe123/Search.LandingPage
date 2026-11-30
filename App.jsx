import { useState } from "react";

/* ════════════════════════════════════════════════════════════════
   EASY SETTINGS: Julian, you only need to change things in this box.
   Edit on GitHub (pencil icon), change the text between the quotes,
   then press "Commit changes". Vercel updates the site by itself.
   ════════════════════════════════════════════════════════════════ */
const SETTINGS = {
  // The YouTube video ID is the part after "watch?v=" in the link.
  // Example: https://www.youtube.com/watch?v=AbC123xyz  ->  "AbC123xyz"
  // Leave it as "" until the video is uploaded (a placeholder shows instead).
  youtubeVideoId: "",

  // Paste your payment link here (ToyyibPay, Billplz, Stripe, etc.).
  // Leave it as "" and the page says payment opens soon instead.
  paymentLink: "",

  price: "RM19",              // founding price per month
  normalPrice: "RM29",        // price after launch, for non-founders
  foundingSpots: 20,          // how many founding spots you offer
  launchDate: "1 January 2027",
  refundDays: 14,
  contactEmail: "",           // e.g. "hello@yourdomain.com" (shown in the FAQ if filled)
};
/* ════════════════════════════════════════════════════════════════ */

// Sign-ups go to Julian's existing Google Form (and its Google Sheet).
const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSdHx5kf3-OR-JKapnP14xWKzN9n3CLOsx22VkSuPGk1ydlAxA/formResponse";
const FORM_NAME_FIELD = "entry.2005620554";
const FORM_EMAIL_FIELD = "entry.1045781291";

const C = {
  bg: "#f5f9ff", ink: "#0e1a3a", body: "#56658a", muted: "#6b7898",
  primary: "#2563FF", tint: "#e3ecff", accent: "#FFD23F", line: "rgba(14,26,58,0.09)", white: "#ffffff",
};

const isValidEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

function SignupForm({ id, name, setName, email, setEmail, onSubmit, submitting, error }) {
  return (
    <form
      onSubmit={(e) => { e.preventDefault(); onSubmit(); }}
      style={{ maxWidth: 460, margin: "0 auto", display: "grid", gap: 10 }}
      aria-label="Reserve your founding spot"
    >
      <label htmlFor={`${id}-name`} className="sr-only">Your name</label>
      <input id={`${id}-name`} type="text" autoComplete="name" value={name}
        onChange={(e) => setName(e.target.value)} placeholder="Your name" className="field" />
      <label htmlFor={`${id}-email`} className="sr-only">Your email</label>
      <input id={`${id}-email`} type="email" autoComplete="email" value={email}
        onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" className="field" />
      <button type="submit" disabled={submitting} className="cta">
        {submitting ? "Saving..." : `Reserve my founding spot →`}
      </button>
      {error && <p style={{ color: "#c0262d", fontSize: 13, textAlign: "center" }}>{error}</p>}
      <p style={{ fontSize: 12, color: C.muted, textAlign: "center" }}>
        Step 1 of 2: save your spot with your email. Payment is step 2.
      </p>
    </form>
  );
}

function PayStep({ name }) {
  const hasLink = SETTINGS.paymentLink.trim() !== "";
  return (
    <div style={{ maxWidth: 520, margin: "0 auto", background: C.white, border: `2px solid ${C.primary}`, borderRadius: 16, padding: "24px 22px", textAlign: "center" }}>
      <p style={{ fontSize: 13, fontWeight: 700, color: C.primary, letterSpacing: 0.5, textTransform: "uppercase", marginBottom: 6 }}>Step 2 of 2</p>
      <h3 style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>
        Thanks{name ? `, ${name.split(" ")[0]}` : ""}! Your email is saved.
      </h3>
      {hasLink ? (
        <>
          <p style={{ fontSize: 15, color: C.body, lineHeight: 1.6, marginBottom: 18 }}>
            Lock in <b>{SETTINGS.price}/month for life</b> by paying your first month now.
            You won't be charged again until Search.IQ is live.
          </p>
          <a href={SETTINGS.paymentLink} target="_blank" rel="noopener noreferrer" className="cta" style={{ display: "inline-block", textDecoration: "none" }}>
            Pay {SETTINGS.price} and become a founding member
          </a>
          <p style={{ fontSize: 12, color: C.muted, marginTop: 12 }}>
            Full refund if we don't launch by {SETTINGS.launchDate}, or within {SETTINGS.refundDays} days of launch if it's not for you.
          </p>
        </>
      ) : (
        <p style={{ fontSize: 15, color: C.body, lineHeight: 1.6 }}>
          Founding member payments open very soon. We'll email you the payment link first,
          before anyone else, so you can lock in <b>{SETTINGS.price}/month for life</b>.
        </p>
      )}
    </div>
  );
}

function Video() {
  const id = SETTINGS.youtubeVideoId.trim();
  return (
    <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 9", borderRadius: 16, overflow: "hidden", background: C.ink, boxShadow: "0 20px 60px rgba(14,26,58,0.18)" }}>
      {id ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?rel=0&modestbranding=1`}
          title="Search.IQ: why I'm building it (video)"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
        />
      ) : (
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#fff", gap: 12, padding: 20, textAlign: "center" }}>
          <div style={{ width: 64, height: 64, borderRadius: "50%", background: C.primary, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
          </div>
          <p style={{ fontSize: 15, opacity: 0.85 }}>Video coming soon: a 3-minute walkthrough from the founder</p>
        </div>
      )}
    </div>
  );
}

export default function SearchIQLanding() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSignup = () => {
    if (!name.trim()) { setError("Please add your name."); return; }
    if (!isValidEmail(email)) { setError("Please check your email address."); return; }
    setError("");
    setSubmitting(true);
    // Send to Google Form via an image request (works without a server).
    const params = new URLSearchParams({ [FORM_NAME_FIELD]: name.trim(), [FORM_EMAIL_FIELD]: email.trim(), submit: "Submit" });
    const img = new Image();
    img.src = `${GOOGLE_FORM_URL}?${params.toString()}`;
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      document.getElementById("reserve")?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 900);
  };

  const formProps = { name, setName, email, setEmail, onSubmit: handleSignup, submitting, error };

  const steps = [
    { n: "1", title: "We watch Threads for you", desc: "Search.IQ checks Threads all day for casting calls, TVC jobs and modelling gigs posted in Malaysia." },
    { n: "2", title: "You get only the real gigs", desc: "No memes, no spam. Just posts where someone is hiring talent, with the pay and contact pulled out." },
    { n: "3", title: "You apply first", desc: "Open the gig, copy a ready-made message, and send it while others are still scrolling." },
  ];

  const faqs = [
    { q: "Why pay before it launches?", a: `Founding members help me build Search.IQ for real talents, not guesses. In return you get ${SETTINGS.price}/month for life (normal price will be ${SETTINGS.normalPrice}), and you shape what gets built first.` },
    { q: "What if it never launches?", a: `Then you get every sen back. If Search.IQ isn't live by ${SETTINGS.launchDate}, I refund you in full, no questions asked.` },
    { q: "What if I don't like it?", a: `Ask for a refund within ${SETTINGS.refundDays} days of launch and you get your money back.` },
    { q: "Who is it for?", a: "Models, TVC talents and actors in Malaysia who find work through Threads and are tired of scrolling for it." },
    { q: "Can I cancel later?", a: "Yes. It's month to month. Cancel any time. Your founding price stays locked only while you stay subscribed." },
    { q: "How do I pay?", a: "By FPX online banking, e-wallet or card, through a secure Malaysian payment page. Search.IQ never sees your card or bank details." },
  ];
  if (SETTINGS.contactEmail) {
    faqs.push({ q: "I have another question.", a: `Email me at ${SETTINGS.contactEmail} and I'll reply personally.` });
  }

  return (
    <div style={{ fontFamily: "'Outfit', system-ui, sans-serif", background: `linear-gradient(180deg,#dde8ff 0%,${C.bg} 520px)`, backgroundColor: C.bg, color: C.ink, minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&display=swap');
        * { box-sizing:border-box; margin:0; padding:0; }
        ::selection { background:rgba(37,99,255,0.25); }
        .sr-only { position:absolute; width:1px; height:1px; overflow:hidden; clip:rect(0 0 0 0); white-space:nowrap; }
        .field { width:100%; padding:14px 16px; background:#fff; border:1px solid rgba(14,26,58,0.16); border-radius:10px; color:${C.ink}; font-size:16px; font-family:inherit; }
        .field:focus { outline:none; border-color:${C.primary}; box-shadow:0 0 0 3px rgba(37,99,255,0.15); }
        .cta { padding:15px 26px; background:${C.primary}; color:#fff; border:none; border-radius:10px; font-size:16px; font-weight:700; cursor:pointer; font-family:inherit; transition:transform .15s, box-shadow .15s; }
        .cta:hover { transform:translateY(-1px); box-shadow:0 8px 24px rgba(37,99,255,0.35); }
        .cta:disabled { opacity:.7; cursor:default; }
        .wrap { max-width:960px; margin:0 auto; padding-left:20px; padding-right:20px; }
        section { padding:56px 0; }
        h2 { font-size:clamp(24px,4vw,34px); font-weight:800; letter-spacing:-0.5px; line-height:1.15; }
        details summary { cursor:pointer; list-style:none; font-weight:600; font-size:16px; padding:16px 0; }
        details summary::-webkit-details-marker { display:none; }
        details[open] summary { color:${C.primary}; }
      `}</style>

      {/* NAV */}
      <nav className="wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 20, paddingBottom: 20, gap: 12, flexWrap: "wrap" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true"><circle cx="14" cy="14" r="13" stroke={C.primary} strokeWidth="2" /><circle cx="14" cy="14" r="4" fill={C.primary} /></svg>
          <span style={{ fontSize: 18, fontWeight: 700 }}>Search<span style={{ color: C.primary }}>.IQ</span></span>
        </div>
        <span style={{ fontSize: 13, color: C.body, background: C.white, border: `1px solid ${C.line}`, borderRadius: 30, padding: "6px 14px" }}>
          🇲🇾 Launching {SETTINGS.launchDate}
        </span>
      </nav>

      {/* HERO + VIDEO */}
      <section className="wrap" style={{ paddingTop: 24, textAlign: "center" }}>
        <p style={{ display: "inline-block", fontSize: 13, fontWeight: 600, color: C.primary, background: C.tint, borderRadius: 30, padding: "6px 16px", marginBottom: 20 }}>
          For models & TVC talents in Malaysia
        </p>
        <h1 style={{ fontSize: "clamp(32px,6vw,56px)", fontWeight: 900, lineHeight: 1.05, letterSpacing: "-1.5px", maxWidth: 780, margin: "0 auto 18px" }}>
          Stop scrolling Threads for castings.<br />
          <span style={{ color: C.primary }}>Get the gigs sent to you.</span>
        </h1>
        <p style={{ fontSize: "clamp(16px,2.4vw,19px)", color: C.body, lineHeight: 1.6, maxWidth: 620, margin: "0 auto 32px" }}>
          Search.IQ finds TVC, modelling and casting jobs posted on Threads and puts them in one simple list, so you spend less time searching and more time booking.
        </p>

        <div style={{ maxWidth: 820, margin: "0 auto 32px" }}>
          <Video />
        </div>

        <div id="reserve">
          {submitted ? <PayStep name={name} /> : <SignupForm id="top" {...formProps} />}
        </div>
      </section>

      {/* THE PROBLEM (text version of the video, for people who don't press play) */}
      <section style={{ background: C.white, borderTop: `1px solid ${C.line}`, borderBottom: `1px solid ${C.line}` }}>
        <div className="wrap" style={{ maxWidth: 720 }}>
          <h2 style={{ marginBottom: 16 }}>Sound familiar?</h2>
          <div style={{ fontSize: 17, color: C.body, lineHeight: 1.75, display: "grid", gap: 14 }}>
            <p>Casting calls on Threads disappear fast. They're buried between memes, selfies and ads, and the good ones fill up within hours.</p>
            <p>So you scroll. Every morning, every night, sometimes for hours. And you still miss jobs that were perfect for you because you saw them a day late.</p>
            <p><b style={{ color: C.ink }}>Search.IQ does the scrolling for you.</b> It reads Threads, keeps only the posts where someone is hiring talent in Malaysia, and shows you the pay and how to apply.</p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="wrap">
        <h2 style={{ textAlign: "center", marginBottom: 32 }}>How it works</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
          {steps.map((s) => (
            <div key={s.n} style={{ background: C.white, border: `1px solid ${C.line}`, borderRadius: 14, padding: 24 }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: C.primary, color: "#fff", fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>{s.n}</div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 6 }}>{s.title}</h3>
              <p style={{ fontSize: 15, color: C.body, lineHeight: 1.6 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FOUNDING OFFER */}
      <section className="wrap" style={{ paddingTop: 0 }}>
        <div style={{ background: C.ink, color: "#fff", borderRadius: 20, padding: "36px 24px", textAlign: "center" }}>
          <p style={{ display: "inline-block", background: C.accent, color: C.ink, fontWeight: 800, fontSize: 12, letterSpacing: 0.5, textTransform: "uppercase", borderRadius: 6, padding: "4px 10px", marginBottom: 16 }}>
            Only {SETTINGS.foundingSpots} founding spots
          </p>
          <h2 style={{ color: "#fff", marginBottom: 10 }}>Become a founding member</h2>
          <p style={{ fontSize: 44, fontWeight: 900, margin: "8px 0 2px" }}>
            {SETTINGS.price}<span style={{ fontSize: 18, fontWeight: 500, opacity: 0.75 }}>/month</span>
          </p>
          <p style={{ fontSize: 14, opacity: 0.7, marginBottom: 22 }}>
            Locked in for life. Normal price after launch: <s>{SETTINGS.normalPrice}/month</s>
          </p>
          <ul style={{ listStyle: "none", display: "grid", gap: 10, maxWidth: 440, margin: "0 auto 26px", textAlign: "left", fontSize: 16 }}>
            {[
              "Every new casting and TVC gig from Threads, in one list",
              "First access on launch day, before the public",
              "A direct line to me to request features",
              `Full refund if we don't launch by ${SETTINGS.launchDate}`,
            ].map((t) => (
              <li key={t} style={{ display: "flex", gap: 10 }}><span style={{ color: C.accent, fontWeight: 800 }}>✓</span><span>{t}</span></li>
            ))}
          </ul>
          <a href="#reserve" className="cta" style={{ display: "inline-block", textDecoration: "none" }}>Reserve my spot</a>
        </div>
      </section>

      {/* FOUNDER NOTE */}
      <section className="wrap" style={{ paddingTop: 0, maxWidth: 720 }}>
        <div style={{ background: C.white, border: `1px solid ${C.line}`, borderRadius: 16, padding: 28 }}>
          <h2 style={{ fontSize: 22, marginBottom: 12 }}>Why I'm building this</h2>
          <p style={{ fontSize: 16, color: C.body, lineHeight: 1.7 }}>
            Hi, I'm Julian. I know talents who spend hours every week scrolling Threads, just to find the next job. I'm building Search.IQ to give that time back.
            It's a small, independent Malaysian project, and the first {SETTINGS.foundingSpots} members will help decide exactly how it works.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="wrap" style={{ paddingTop: 0, maxWidth: 720 }}>
        <h2 style={{ marginBottom: 12 }}>Questions</h2>
        <div>
          {faqs.map((f) => (
            <details key={f.q} style={{ borderBottom: `1px solid ${C.line}` }}>
              <summary>{f.q}</summary>
              <p style={{ fontSize: 15, color: C.body, lineHeight: 1.65, paddingBottom: 16 }}>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="wrap" style={{ textAlign: "center", paddingTop: 8 }}>
        <h2 style={{ marginBottom: 10 }}>Spend less time scrolling.<br /><span style={{ color: C.primary }}>More time booking.</span></h2>
        <p style={{ fontSize: 16, color: C.body, marginBottom: 24 }}>Save your founding spot. It takes 30 seconds.</p>
        {submitted ? <PayStep name={name} /> : <SignupForm id="bottom" {...formProps} />}
      </section>

      <footer style={{ textAlign: "center", padding: "24px 20px 32px", borderTop: `1px solid ${C.line}`, fontSize: 13, color: C.muted }}>
        Search.IQ © 2026 · Made in Malaysia for Malaysian talents
      </footer>
    </div>
  );
}
