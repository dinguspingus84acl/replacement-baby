// CUSTOMER SERVICE PAGE v4 — CRO rebuild for call-intent traffic.
//
// WHY v4: People landing here searched "[carrier] customer service" — they want
// a PHONE NUMBER, not a pitch. v3 hid the number behind generic "Call Now" buttons.
// v4 changes:
//   1. NUMBER-FIRST HERO — the actual phone number is the hero element, styled
//      like a help line. Availability status + hours visible above the fold.
//   2. ONE PRIMARY CTA COLOR — red everywhere (matches header + sticky bar).
//      Green is now status-only (open dot, checkmarks). No more red/green coin-flips.
//   3. ISSUE CARDS ARE TAPPABLE — all 4 "what we help with" cards are tel: links.
//      Four more call surfaces instead of four dead-end boxes.
//   4. 3-STEP "WHAT HAPPENS WHEN YOU CALL" — kills call anxiety, the #1 silent
//      objection on call lines ("am I going to get sold / put on hold / IVR hell?").
//   5. Number repeated as visible text at every CTA. Service searchers dial what
//      they can SEE.
//   6. A11y/CWV fixes: aria-labels on call links, lazy + dimensions on advisor
//      image (CLS), contrast bumped on sub-4.5:1 text.

import { useEffect, useState } from "react";
import { useParams } from "wouter";
import { getCarrier } from "@/lib/carriers";
import {
  Header, TrustStrip, StickyCallBar, PHONE_NUMBER, PHONE_HREF,
  SocialProof, ComparisonTable, Testimonials, FAQ, Footer
} from "@/components/LandingShared";
import { CheckCircle, Phone, Clock, HelpCircle, MessageSquare, ArrowRight } from "lucide-react";

const HERO_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663082830660/KQs4exYParN965iq9PPaYm/mpi-cancel-hero-gTavnn5WkWXWw94R7G22Y7.webp";
const ADVISOR_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663082830660/KQs4exYParN965iq9PPaYm/mpi-advisor-call-NvJhMp8SHCxYWuaawhG7oF.webp";

function useBusinessHours() {
  const [open, setOpen] = useState(true);
  useEffect(() => {
    const est = new Date(new Date().toLocaleString("en-US", { timeZone: "America/New_York" }));
    const day = est.getDay();
    const hour = est.getHours();
    if (day === 0) setOpen(false);
    else if (day === 6) setOpen(hour >= 9 && hour < 17);
    else setOpen(hour >= 8 && hour < 20);
  }, []);
  return open;
}

// ─── Help-Line Call Panel — the conversion engine of this page ────────────────
// Looks like a support line, not an ad. Big visible number, status, hours.
function HelpLinePanel({ open }: { open: boolean }) {
  return (
    <div className="bg-white rounded-sm shadow-xl border border-[#e0dbd0] overflow-hidden">
      {/* Status bar */}
      <div className={`flex items-center justify-center gap-2 py-2 text-xs font-bold ${open ? "bg-[#f0faf3] text-[#1e7e34]" : "bg-[#faf7f2] text-[#1a2332]/60"}`}>
        <span className={`w-2 h-2 rounded-full ${open ? "bg-[#1e7e34] animate-pulse" : "bg-[#1a2332]/30"}`} />
        {open ? "Advisors Available Now — No Hold Time" : "Closed Now — Leave a Message, We Call Back First"}
      </div>

      <div className="p-5 md:p-6 text-center">
        <p className="text-[#1a2332]/60 text-xs font-bold uppercase tracking-widest mb-2">
          Policy Help Line — Free Call
        </p>

        {/* THE NUMBER — biggest element on the page */}
        <a
          href={PHONE_HREF}
          aria-label={`Call our policy help line at ${PHONE_NUMBER}`}
          className="block text-[#c0392b] font-black text-3xl sm:text-4xl tracking-tight hover:text-[#a93226] transition-colors mb-3"
          style={{ fontFamily: "'DM Sans', sans-serif", minHeight: 44 }}
        >
          {PHONE_NUMBER}
        </a>

        <a
          href={PHONE_HREF}
          aria-label={`Tap to call ${PHONE_NUMBER} now`}
          className="flex items-center justify-center gap-3 bg-[#c0392b] hover:bg-[#a93226] text-white font-black text-lg rounded-sm transition-colors btn-press pulse-ring w-full"
          style={{ minHeight: 64, fontFamily: "'DM Sans', sans-serif" }}
        >
          <Phone className="w-6 h-6 fill-white flex-shrink-0" />
          Tap to Call Now
        </a>

        <p className="text-[#1a2332]/60 text-xs mt-3">
          Mon–Fri 8am–8pm · Sat 9am–5pm EST &nbsp;·&nbsp; Free · No obligation
        </p>
      </div>
    </div>
  );
}

// ─── Inline number CTA — used at every section close ──────────────────────────
function NumberCTA({ label }: { label: string }) {
  return (
    <div className="inline-flex flex-col items-center gap-2">
      <a
        href={PHONE_HREF}
        aria-label={`Call ${PHONE_NUMBER} — ${label}`}
        className="inline-flex items-center justify-center gap-3 bg-[#c0392b] hover:bg-[#a93226] text-white font-bold rounded-sm px-8 py-4 text-lg transition-colors btn-press pulse-ring shadow-md w-full sm:w-auto"
        style={{ fontFamily: "'DM Sans', sans-serif", minHeight: 56 }}
      >
        <Phone className="w-5 h-5 fill-white flex-shrink-0" />
        {label}
      </a>
      <a href={PHONE_HREF} className="text-[#c0392b] font-black text-lg hover:text-[#a93226] transition-colors" aria-label={`Or dial ${PHONE_NUMBER}`}>
        {PHONE_NUMBER}
      </a>
    </div>
  );
}

const faqItems = [
  { q: "Can you actually help me with my current policy?", a: "Yes. Our advisors are familiar with the policies sold by most major mortgage protection carriers and can help you understand your coverage, explain your billing, or walk you through the claims process." },
  { q: "I just need to update my billing information — can you help?", a: "For direct billing changes, you'll need to contact your carrier directly. However, if you're having trouble reaching them, we can help you understand your options — including whether switching to a policy with better service makes sense." },
  { q: "What if I just want to understand what my policy covers?", a: "That's exactly what we do. Call us and we'll review your policy in plain English — no jargon, no pressure. We'll tell you exactly what you have, what it pays, and any limitations you should know about." },
  { q: "Is there any cost?", a: "No. The review is completely free. We're paid by carriers when you choose to switch — no cost to you, no obligation to change anything." },
  { q: "How are you different from my carrier's customer service?", a: "We're independent — not tied to any single carrier. We can give you an honest assessment of your policy and compare it against 30+ other options. Your carrier can only tell you about their own products." }
];

const commonIssues = [
  { icon: MessageSquare, title: "Policy Questions", desc: "What does my policy actually cover?" },
  { icon: Clock, title: "Billing Issues", desc: "Premium increases or payment questions" },
  { icon: HelpCircle, title: "Claims Help", desc: "Understanding the claims process" },
  { icon: Phone, title: "Can't Get Through", desc: "Struggling to reach your carrier" }
];

const callSteps = [
  { step: "1", title: "Tell us what's going on", desc: "Billing problem, coverage question, can't reach your carrier — whatever it is. A licensed advisor picks up, not a menu." },
  { step: "2", title: "We pull up your policy type", desc: "We know how these policies work. We'll explain what you have in plain English — coverage, payout, limitations." },
  { step: "3", title: "You decide what's next", desc: "Most calls take under 10 minutes. If a better policy exists for you, we'll show it. If yours is fine, we'll tell you that too." }
];

export default function CustomerServicePage() {
  const params = useParams<{ carrier?: string }>();
  const carrier = getCarrier(params.carrier);
  const open = useBusinessHours();

  useEffect(() => {
    document.title = `${carrier.name} Customer Service Help | HomeGuard Insurance Advisors`;
  }, [carrier.name]);

  return (
    <div className="min-h-screen bg-[#faf7f2]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <TrustStrip />
      <Header />

      {/* ── HERO — help line layout, number above the fold on every device ── */}
      <section className="relative bg-[#1a2332] overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${HERO_IMG})`, opacity: 0.25 }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(110deg, #1a2332 55%, rgba(26,35,50,0.7) 100%)" }} />

        <div className="relative container py-8 md:py-14">
          <div className="grid md:grid-cols-2 gap-8 items-center">

            {/* Copy column */}
            <div className="order-2 md:order-1">
              <div className="inline-flex items-center gap-1.5 bg-white/10 border border-white/20 text-white/90 text-xs font-bold px-3 py-1.5 rounded-sm mb-4">
                <CheckCircle className="w-3.5 h-3.5 text-[#6fcf97]" />
                Independent Licensed Advisors — Here to Help With Your Policy
              </div>

              <h1 className="text-3xl md:text-4xl font-black text-white leading-tight mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                {carrier.serviceHeadline}
              </h1>

              <p className="text-white/80 leading-relaxed mb-5 text-sm md:text-base">
                {carrier.serviceSubheadline}
              </p>

              {/* Quick-help bullets — answer "can they help ME" instantly */}
              <ul className="space-y-2 mb-5">
                {[
                  "A real licensed advisor answers — no hold music, no phone tree",
                  `We explain your ${carrier.name} policy in plain English`,
                  "Free call, free review, zero obligation to change anything"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-white/85 text-sm">
                    <CheckCircle className="w-4 h-4 text-[#6fcf97] flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="hidden md:block">
                <SocialProof />
              </div>
            </div>

            {/* Call panel column — FIRST on mobile (number above the fold) */}
            <div className="order-1 md:order-2">
              <HelpLinePanel open={open} />
            </div>
          </div>
        </div>
      </section>

      {/* ── WHAT HAPPENS WHEN YOU CALL — anxiety killer ───────────────────── */}
      <section className="py-10 bg-white border-b border-[#e0dbd0]">
        <div className="container">
          <h2 className="text-2xl font-black text-[#1a2332] text-center mb-7" style={{ fontFamily: "'Playfair Display', serif" }}>
            What Happens When You Call
          </h2>
          <div className="grid md:grid-cols-3 gap-5 max-w-4xl mx-auto">
            {callSteps.map((s, i) => (
              <div key={i} className="relative bg-[#faf7f2] border border-[#e0dbd0] rounded-sm p-5">
                <div className="flex items-center gap-3 mb-2">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#1a2332] text-white font-black text-sm flex-shrink-0">
                    {s.step}
                  </span>
                  <p className="font-bold text-[#1a2332] text-sm">{s.title}</p>
                </div>
                <p className="text-[#1a2332]/65 text-sm leading-relaxed">{s.desc}</p>
                {i < 2 && (
                  <ArrowRight className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#1a2332]/30" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMMON ISSUES — every card is a call surface ──────────────────── */}
      <section className="py-12 bg-white">
        <div className="container">
          <h2 className="text-2xl font-black text-[#1a2332] text-center mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
            What Can We Help You With?
          </h2>
          <p className="text-center text-[#1a2332]/60 text-sm mb-7">
            We help {carrier.name} policyholders with these every day. Tap your issue to call.
          </p>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {commonIssues.map((issue, i) => (
              <a
                key={i}
                href={PHONE_HREF}
                aria-label={`Call ${PHONE_NUMBER} about ${issue.title}`}
                className="group bg-[#faf7f2] border border-[#e0dbd0] rounded-sm p-5 text-center hover:border-[#c0392b]/50 hover:shadow-md transition-all btn-press"
                style={{ minHeight: 44 }}
              >
                <issue.icon className="w-6 h-6 text-[#1a2332] mx-auto mb-2" aria-hidden="true" />
                <p className="font-bold text-[#1a2332] text-sm mb-1">{issue.title}</p>
                <p className="text-[#1a2332]/60 text-xs mb-3">{issue.desc}</p>
                <span className="inline-flex items-center gap-1.5 text-[#c0392b] font-bold text-xs group-hover:underline">
                  <Phone className="w-3 h-3 fill-current" aria-hidden="true" />
                  Call About This
                </span>
              </a>
            ))}
          </div>
          <div className="text-center">
            <NumberCTA label="Speak to an Advisor Now" />
            <p className="text-[#1a2332]/60 text-xs mt-3">Free · No obligation · Licensed all 50 states</p>
          </div>
        </div>
      </section>

      {/* ── ADVISOR ───────────────────────────────────────────────────────── */}
      <section className="py-12 bg-[#faf7f2]">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <img
              src={ADVISOR_IMG}
              alt="Independent insurance advisor ready to help"
              className="rounded-sm shadow-lg w-full object-cover"
              style={{ maxHeight: 380, aspectRatio: "4 / 3" }}
              width={760}
              height={570}
              loading="lazy"
            />
            <div>
              <p className="text-[#c0392b] font-bold text-xs uppercase tracking-widest mb-2">Why Call Us</p>
              <h2 className="text-2xl font-black text-[#1a2332] mb-3 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                Real Advisors. Real Answers. No Hold Music.
              </h2>
              <p className="text-[#1a2332]/70 text-sm leading-relaxed mb-4">
                We pick up the phone. Our licensed advisors can answer your questions about your {carrier.name} policy — and show you whether there's a better option available.
              </p>
              <ul className="space-y-2 mb-6">
                {["Licensed in all 50 states", "No hold times — we answer immediately", "Plain English explanations", "Compare 30+ carriers if you want alternatives", "No pressure — we help whether you switch or not"].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-[#1a2332]/75 text-sm">
                    <CheckCircle className="w-4 h-4 text-[#1e7e34] flex-shrink-0" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href={PHONE_HREF}
                aria-label={`Call ${PHONE_NUMBER}`}
                className="inline-flex items-center gap-2 text-[#c0392b] font-black text-xl hover:text-[#a93226] transition-colors"
              >
                <Phone className="w-5 h-5 fill-current" aria-hidden="true" />
                {PHONE_NUMBER}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── SOFT PIVOT — the revenue driver ───────────────────────────────── */}
      <section className="py-12 bg-[#1a2332] text-white">
        <div className="container max-w-2xl text-center">
          <p className="text-[#d4a017] font-bold text-xs uppercase tracking-widest mb-2">While We Have You</p>
          <h2 className="text-2xl font-black mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
            When's the Last Time You Reviewed Your Policy?
          </h2>
          <p className="text-white/75 text-sm leading-relaxed mb-7">
            Most homeowners who call us for help end up discovering their policy has limitations they didn't know about — a decreasing benefit, a graded payout, or a premium about to increase. A free 10-minute review could save you hundreds per year.
          </p>
          <div className="grid sm:grid-cols-3 gap-4 mb-7">
            {[
              { stat: "47%", label: "of policyholders are overpaying" },
              { stat: "$47/mo", label: "average savings when switching" },
              { stat: "10 min", label: "is all it takes to know" }
            ].map((s, i) => (
              <div key={i} className="bg-white/10 border border-white/10 rounded-sm p-4">
                <p className="text-2xl font-black text-[#d4a017]" style={{ fontFamily: "'Playfair Display', serif" }}>{s.stat}</p>
                <p className="text-white/70 text-xs mt-1">{s.label}</p>
              </div>
            ))}
          </div>
          <NumberCTA label="Get a Free Policy Review" />
        </div>
      </section>

      {/* ── COMPARISON ────────────────────────────────────────────────────── */}
      <section className="py-12 bg-[#faf7f2]">
        <div className="container">
          <h2 className="text-2xl font-black text-[#1a2332] text-center mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
            How Does Your {carrier.name} Policy Stack Up?
          </h2>
          <p className="text-center text-[#1a2332]/60 text-sm mb-7">Most policyholders are surprised by this comparison.</p>
          <ComparisonTable carrierName={carrier.name} whyBad={carrier.whyBad} />
          <div className="text-center mt-8">
            <NumberCTA label="See What Better Coverage Costs" />
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ──────────────────────────────────────────────────── */}
      <section className="py-12 bg-white">
        <div className="container">
          <h2 className="text-2xl font-black text-[#1a2332] text-center mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
            "I Just Called for Help — And Ended Up Saving $44/Month"
          </h2>
          <Testimonials variant="service" />
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────────────────────────── */}
      <section className="py-12 bg-[#faf7f2]">
        <div className="container max-w-2xl">
          <h2 className="text-2xl font-black text-[#1a2332] text-center mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>Common Questions</h2>
          <FAQ items={faqItems} />
          <div className="text-center mt-7">
            <p className="text-[#1a2332]/60 text-sm mb-4">Still have questions? Just call — we'll answer everything.</p>
            <NumberCTA label="Call Now — Speak to an Advisor" />
          </div>
        </div>
      </section>

      {/* ── FINAL CTA — full help-line panel again ────────────────────────── */}
      <section className="py-12" style={{ background: "linear-gradient(135deg, #1a2332 0%, #2c3e50 100%)" }}>
        <div className="container max-w-lg">
          <h2 className="text-2xl md:text-3xl font-black text-white text-center mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
            We're Ready to Help Right Now
          </h2>
          <p className="text-white/75 text-sm text-center mb-6">Real answers from a licensed advisor — no hold music, no runaround.</p>
          <HelpLinePanel open={open} />
        </div>
      </section>

      <Footer />
      <StickyCallBar />
    </div>
  );
}
