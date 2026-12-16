import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Mail,
  ShieldCheck,
  X,
} from "lucide-react";
import { EnquiryForm } from "../components/EnquiryForm";
import { COMPANY, IAA_ADVISER, OFFICIAL_NZ, SERVICE_FEE } from "../company";
import { OTHER_COMMON, WAIVER_COUNTRIES } from "../lib/waiver";

const whoNeeds = [
  {
    title: "Holidays & family visits",
    body: "Sightseeing, leisure trips, or staying with friends and relatives for up to 3 months (6 months for UK citizens).",
  },
  {
    title: "Business visits",
    body: "Meetings, conferences, trade shows and negotiations (no paid work).",
  },
  {
    title: "Cruise ship passengers",
    body: "Every passenger arriving by cruise ship, whatever their nationality.",
  },
  {
    title: "Transit through Auckland",
    body: "Passing through Auckland International Airport between flights, even without leaving the transit area.",
  },
] as const;

const needItems = [
  {
    title: "A visa-waiver passport",
    body: "A current passport from one of the visa-waiver countries, valid for at least three months beyond your departure from New Zealand. Your NZeTA is bound to this exact document.",
  },
  {
    title: "A photo of your face",
    body: "A recent, clear photo of your face — no glasses, plain background — plus honest answers to health and character questions.",
  },
  {
    title: "A way to pay",
    body: "Major credit or debit cards. Government fees and our service fee are shown clearly before you pay.",
  },
  {
    title: "A valid email address",
    body: "Progress updates and the final decision land here. Approval is linked to your passport electronically — nothing to print.",
  },
] as const;

const steps = [
  {
    n: "1",
    title: "Confirm you qualify",
    body: "Check your nationality against the visa-waiver list and make sure your passport is valid far enough past departure.",
  },
  {
    n: "2",
    title: "Complete the guided form",
    body: "Passport details, photo, health and character questions. Every field must match your passport character for character.",
  },
  {
    n: "3",
    title: "Receive approval by email",
    body: "Most decisions arrive within hours; Immigration New Zealand advises allowing up to 72 hours. It’s linked to your passport automatically.",
  },
] as const;

const included = [
  "Passport data verification before lodging",
  "Human error review on visa / NZeTA files",
  "Photo check against Immigration New Zealand standards",
  "Clear fee breakdown before you pay",
  "Email support until you’re approved",
  "Official DIY path always available",
] as const;

const compareRows = [
  { feature: "Guided form with live checks", us: true, alone: false },
  { feature: "Human review before submission", us: true, alone: false },
  { feature: "IAA-licensed advice on visa files", us: true, alone: false },
  { feature: "Email support from a real person", us: true, alone: false },
  { feature: "Government fees only (no service fee)", us: false, alone: true },
] as const;

const faqs = [
  {
    q: "Do I need an NZeTA or a visa?",
    a: "Citizens of visa-waiver countries usually need an NZeTA to visit or transit New Zealand. Others need a Visitor Visa — unless they arrive by cruise ship, when every passenger needs an NZeTA. Australian citizens, New Zealand citizens and residents, and anyone with a New Zealand visa generally need neither. Use the checker above for a quick answer.",
  },
  {
    q: "How long does approval take?",
    a: "Most NZeTAs are decided within hours. Immigration New Zealand advises allowing up to 72 hours; referred cases can take longer.",
  },
  {
    q: "How long is an NZeTA valid?",
    a: "Usually two years, or until your passport expires if that is sooner. It covers multiple short visits (typically up to 3 months each; 6 months for UK citizens).",
  },
  {
    q: "I'm only connecting through Auckland. Do I still need one?",
    a: "Yes — transit through Auckland generally still requires an NZeTA for visa-waiver travellers.",
  },
  {
    q: "Are you part of the New Zealand Government?",
    a: `No. ${COMPANY.dba} is operated by ${COMPANY.legalName}, an independent private business. We are not affiliated with Immigration New Zealand. You can always apply directly at ${OFFICIAL_NZ.host}.`,
  },
  {
    q: "Who holds the New Zealand immigration licence?",
    a: `${IAA_ADVISER.name} (${IAA_ADVISER.role}) holds IAA licence ${IAA_ADVISER.licenceNumber} for ${COMPANY.legalName}. Immigration advice on files we handle is provided under that licence.`,
  },
] as const;

function flagCode(name: string) {
  const map: Record<string, string> = {
    "United States": "us",
    "United Kingdom": "gb",
    "Czech Republic": "cz",
    "Hong Kong": "hk",
    "South Korea": "kr",
    "Seoul / South Korea": "kr",
    "United Arab Emirates": "ae",
    "Vatican City": "va",
    Taiwan: "tw",
    Macau: "mo",
  };
  if (map[name]) return map[name];
  return name.slice(0, 2).toLowerCase();
}

export function HomePage() {
  const [passport, setPassport] = useState("");
  const [showAllFlags, setShowAllFlags] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const checkResult = useMemo(() => {
    if (!passport) return null;
    if (passport === "New Zealand" || passport === "Australia") {
      return {
        tone: "ok" as const,
        title: "Usually exempt",
        text: `${passport} citizens (and New Zealand residents / current NZ visa holders) generally do not need an NZeTA for ordinary travel. Confirm against your exact travel plans.`,
      };
    }
    if ((WAIVER_COUNTRIES as readonly string[]).includes(passport)) {
      return {
        tone: "need" as const,
        title: "NZeTA usually required",
        text: `A ${passport} passport is on the visa-waiver list, so an approved NZeTA is typically required before boarding — including for Auckland transit.`,
      };
    }
    return {
      tone: "visa" as const,
      title: "Visitor visa likely",
      text: `A ${passport} passport is typically outside the waiver list for short visits, so a Visitor Visa (or another pathway) is usually required — unless arriving by cruise, when an NZeTA may still apply.`,
    };
  }, [passport]);

  const allPassports = useMemo(
    () => Array.from(new Set([...WAIVER_COUNTRIES, ...OTHER_COMMON])).sort(),
    [],
  );

  return (
    <main>
      {/* Hero — EntryGov style */}
      <section className="eg-hero">
        <div className="wrap eg-hero-inner">
          <div>
            <p className="eg-eyebrow">NZeTA application assistance</p>
            <h1>An NZeTA is mandatory before you travel</h1>
            <p className="eg-lede">
              If you hold a passport from one of the visa-waiver countries, you must have an approved
              New Zealand Electronic Travel Authority before you board — by plane or cruise ship, and
              even to transit through Auckland. Airlines check it electronically and refuse boarding
              without one.
            </p>
            <div className="eg-stats">
              <div>
                <strong>Decision usually within hours</strong>
              </div>
              <div>
                <strong>Valid 2 years · unlimited trips</strong>
              </div>
              <div>
                <strong>Linked to your passport · nothing to print</strong>
              </div>
            </div>
            <div className="hero-ctas">
              <a href="#apply" className="btn btn-primary">
                Start enquiry
              </a>
              <a href="#checker" className="btn btn-outline">
                Check if you need one
              </a>
            </div>
            <p className="hero-note">
              About 5 minutes · Service from ${SERVICE_FEE} · Approval by email, linked to your
              passport
            </p>
          </div>
          <div className="card hero-form-card">
            <div className="eyebrow" style={{ marginBottom: "0.65rem" }}>
              Short enquiry
            </div>
            <h2 style={{ margin: "0 0 0.35rem", fontSize: "1.35rem", fontWeight: 800 }}>
              Tell us your plans
            </h2>
            <p style={{ margin: "0 0 1rem", color: "var(--ink-soft)", fontSize: "0.92rem" }}>
              No payment on this step — we reply with the pathway and fee.
            </p>
            <EnquiryForm compact />
          </div>
        </div>
      </section>

      {/* Explained */}
      <section className="band band-white">
        <div className="wrap eg-narrow">
          <p className="eg-eyebrow">The NZeTA, explained</p>
          <h2>Permission to travel — required before you board</h2>
          <p className="eg-body">
            The New Zealand Electronic Travel Authority (NZeTA) is Immigration New Zealand’s mandatory
            pre-travel clearance for visa-waiver visitors, cruise ship passengers and anyone
            transiting through Auckland. It is linked digitally to your passport and checked before
            you board.
          </p>
          <p className="eg-body">
            Everything happens online and usually takes only a few minutes: passport details, a photo
            of your face, contact information and a handful of questions about your health and
            character. The decision arrives by email — most within hours, though Immigration New
            Zealand advises allowing 72 hours.
          </p>
          <h3 className="eg-h3">Who has to apply?</h3>
          <div className="eg-card-grid">
            {whoNeeds.map((w) => (
              <article key={w.title} className="card eg-mini">
                <h4>{w.title}</h4>
                <p>{w.body}</p>
              </article>
            ))}
          </div>
          <p className="eg-note">
            Exempt: Australian citizens, New Zealand citizens and residents, and anyone who already
            holds a New Zealand visa. Everyone else on the visa-waiver list must apply before
            boarding.
          </p>
        </div>
      </section>

      {/* Validity */}
      <section className="band">
        <div className="wrap">
          <p className="eg-eyebrow">Validity & eligibility</p>
          <h2>One approval, two years of travel</h2>
          <p className="section-lede">
            An approved NZeTA lasts two years, or until your passport expires if that’s sooner, and
            covers unlimited short trips. Approval comes by email and is linked electronically to the
            passport you applied with.
          </p>
          <div className="eg-stat-row">
            {[
              { k: "2 years", v: "or until your passport expires" },
              { k: "3 months", v: "per visit (6 months for UK citizens)" },
              { k: "1 fee", v: "fixed and shown before checkout" },
              { k: "72 hrs", v: "maximum processing time to allow" },
            ].map((s) => (
              <div key={s.k} className="card eg-stat">
                <strong>{s.k}</strong>
                <span>{s.v}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Checker */}
      <section id="checker" className="band band-white">
        <div className="wrap">
          <p className="eg-eyebrow">Do you need an NZeTA?</p>
          <h2>Check your passport in one click</h2>
          <p className="section-lede">
            Tell us which passport you’ll travel on and we’ll confirm whether the NZeTA rule applies
            to you.
          </p>
          <div className="card eg-checker">
            <div className="eg-step-label">
              <span>1</span> Your passport
            </div>
            <label className="field" htmlFor="passport">
              <span className="sr-only">Select your passport country</span>
              <select
                id="passport"
                value={passport}
                onChange={(e) => setPassport(e.target.value)}
              >
                <option value="">Select your passport country…</option>
                {allPassports.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
            {checkResult ? (
              <div className={`eg-result eg-result-${checkResult.tone}`}>
                <strong>{checkResult.title}</strong>
                <p>{checkResult.text}</p>
                <a href="#apply" className="btn btn-primary btn-sm">
                  Continue with enquiry
                  <ArrowRight size={14} />
                </a>
              </div>
            ) : null}
            <button
              type="button"
              className="eg-ghost-btn"
              onClick={() => setShowAllFlags((v) => !v)}
            >
              {showAllFlags ? "Hide" : "Show"} all {WAIVER_COUNTRIES.length} visa-waiver passports
            </button>
            {showAllFlags ? (
              <div className="eg-flag-grid">
                {WAIVER_COUNTRIES.map((c) => (
                  <button
                    key={c}
                    type="button"
                    className="eg-flag"
                    onClick={() => {
                      setPassport(c);
                      setShowAllFlags(false);
                    }}
                  >
                    <img
                      src={`https://flagcdn.com/w40/${flagCode(c)}.png`}
                      alt=""
                      width={28}
                      height={18}
                      loading="lazy"
                    />
                    <span>{c}</span>
                  </button>
                ))}
              </div>
            ) : null}
          </div>
          <div className="card eg-glance">
            <h3>NZeTA rules at a glance</h3>
            <p>
              The NZeTA is mandatory for passport holders from visa-waiver countries and territories,
              for every cruise ship passenger regardless of nationality, and for anyone transiting
              through Auckland. Everyone in your party needs their own NZeTA, each tied to the
              passport they’ll travel on.
            </p>
            <p>
              Exempt: Australian citizens, New Zealand citizens and residents, and holders of a valid
              New Zealand visa. A residence permit elsewhere doesn’t count — eligibility is decided
              by the passport you travel on.
            </p>
          </div>
        </div>
      </section>

      {/* What you'll need */}
      <section className="band">
        <div className="wrap">
          <p className="eg-eyebrow">What you’ll need</p>
          <h2>Four things, one sitting</h2>
          <p className="section-lede">
            Have these ready before you start and the form takes about five minutes.
          </p>
          <div className="eg-card-grid four">
            {needItems.map((n) => (
              <article key={n.title} className="card eg-mini">
                <h4>{n.title}</h4>
                <p>{n.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="band band-white">
        <div className="wrap">
          <p className="eg-eyebrow">How the application works</p>
          <h2>Three steps, done in minutes</h2>
          <div className="eg-steps">
            {steps.map((s) => (
              <article key={s.n} className="card eg-step">
                <span className="eg-step-n">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <div className="hero-ctas" style={{ marginTop: "1.5rem" }}>
            <a href="#apply" className="btn btn-primary">
              Start enquiry
            </a>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="band">
        <div className="wrap">
          <p className="eg-eyebrow">Fees & what’s included</p>
          <h2>One clear price, no surprises</h2>
          <p className="section-lede">
            Government fees are paid to New Zealand authorities. Our service fee is separate and
            shown before you proceed.
          </p>
          <div className="apply-grid">
            <div className="card eg-price">
              <h3>Your total</h3>
              <div className="eg-price-row">
                <span>Government fees (NZeTA + visitor levy, when due)</span>
                <strong>Varies</strong>
              </div>
              <div className="eg-price-row">
                <span>Our service fee</span>
                <strong>from ${SERVICE_FEE}</strong>
              </div>
              <p className="eg-note">
                Exact government amounts are confirmed before payment. Australian permanent residents
                and some Pacific nationals may have the levy waived.
              </p>
              <h4>Included in your service fee</h4>
              <ul className="benefit-ticks">
                {included.map((t) => (
                  <li key={t}>
                    <CheckCircle2 size={16} color="var(--teal)" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card">
              <table className="eg-compare">
                <thead>
                  <tr>
                    <th>Feature</th>
                    <th>With us</th>
                    <th>Alone</th>
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((r) => (
                    <tr key={r.feature}>
                      <td>{r.feature}</td>
                      <td>{r.us ? <Check size={16} color="var(--teal)" /> : <X size={16} color="#9aa6bd" />}</td>
                      <td>{r.alone ? <Check size={16} color="var(--teal)" /> : <X size={16} color="#9aa6bd" />}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="eg-note" style={{ marginTop: "1rem" }}>
                Independent application-assistance service — not affiliated with the New Zealand
                Government. You can always apply directly at{" "}
                <a href={OFFICIAL_NZ.url} target="_blank" rel="noopener noreferrer">
                  {OFFICIAL_NZ.host}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Apply + licence */}
      <section id="apply" className="band band-white">
        <div className="wrap apply-grid">
          <div>
            <p className="eg-eyebrow">Start here</p>
            <h2>Send a short enquiry</h2>
            <p className="section-lede">
              No payment on this step. We reply with the usual pathway and a clear fee breakdown.
            </p>
            <ul className="benefit-ticks">
              {[
                "Takes about a minute",
                `Service from $${SERVICE_FEE} per traveler`,
                `IAA licence ${IAA_ADVISER.licenceNumber} on file`,
                "Official DIY always available",
              ].map((t) => (
                <li key={t}>
                  <CheckCircle2 size={16} color="var(--teal)" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <div className="licence-strip" style={{ marginTop: "1.5rem" }}>
              <div>
                <div className="eyebrow">New Zealand immigration licence</div>
                <p>
                  {IAA_ADVISER.name} · Licence {IAA_ADVISER.licenceNumber} · {IAA_ADVISER.role} ·{" "}
                  {COMPANY.legalName}
                </p>
                <p className="licence-note">
                  Immigration advice is provided under a current Immigration Advisers Authority
                  licence held by the self-employed business owner — not by an unlicensed third
                  party.
                </p>
              </div>
              <a
                href={IAA_ADVISER.registerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                Verify IAA licence
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
          <div className="card">
            <EnquiryForm compact />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="band">
        <div className="wrap">
          <p className="eg-eyebrow">Common questions</p>
          <h2>Before you apply</h2>
          <div className="faq-list">
            {faqs.map((f, i) => {
              const open = openFaq === i;
              return (
                <button
                  key={f.q}
                  type="button"
                  className="faq-item"
                  onClick={() => setOpenFaq(open ? null : i)}
                >
                  <div className="faq-q">
                    <span>{f.q}</span>
                    {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </div>
                  {open ? <p className="faq-a">{f.a}</p> : null}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="band band-white">
        <div className="wrap">
          <div className="cta-band">
            <p className="eg-eyebrow" style={{ color: "rgba(255,255,255,.75)" }}>
              Required before you board
            </p>
            <h2>Start your NZeTA enquiry</h2>
            <p>
              It takes just a few minutes. Click below to begin — or apply yourself anytime on{" "}
              {OFFICIAL_NZ.host}.
            </p>
            <div className="hero-ctas">
              <a href="#apply" className="btn btn-teal">
                Start enquiry
              </a>
              <Link
                to="/contact"
                className="btn btn-outline"
                style={{
                  borderColor: "rgba(255,255,255,.35)",
                  color: "#fff",
                  background: "transparent",
                }}
              >
                Contact us
                <Mail size={16} />
              </Link>
            </div>
            <p style={{ marginTop: "1rem", opacity: 0.85, fontSize: "0.88rem" }}>
              <BadgeCheck size={14} style={{ verticalAlign: "-2px", marginRight: 6 }} />
              Self-employed IAA licence on file ·{" "}
              <ShieldCheck size={14} style={{ verticalAlign: "-2px" }} /> Independent private service
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
