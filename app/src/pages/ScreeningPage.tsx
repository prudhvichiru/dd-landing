import { Fragment } from 'react';
import { CTABand } from '@/components/sections/CTABand';
import { Reveal } from '@/components/common/Reveal';
import { Icon } from '@/components/common/Icon';
import { site } from '@/config/site.config';

/* ── Illustrations ─────────────────────────────────── */

function HeroArt() {
  return (
    <svg viewBox="0 0 420 380" fill="none" xmlns="http://www.w3.org/2000/svg"
         aria-hidden="true" className="sc-hero-art">
      <defs>
        <radialGradient id="scHG1" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#3c2f96" stopOpacity="0.9"/>
          <stop offset="100%" stopColor="#3c2f96" stopOpacity="0"/>
        </radialGradient>
        <radialGradient id="scHG2" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#b2ffff" stopOpacity="0.25"/>
          <stop offset="100%" stopColor="#b2ffff" stopOpacity="0"/>
        </radialGradient>
      </defs>
      {/* Background glow blobs */}
      <ellipse cx="200" cy="190" rx="180" ry="160" fill="url(#scHG1)"/>
      <ellipse cx="200" cy="190" rx="90" ry="75" fill="url(#scHG2)"/>

      {/* ── Clipboard ── */}
      <rect x="90" y="90" width="190" height="235" rx="18"
            fill="rgba(32,19,113,0.75)" stroke="rgba(178,255,255,0.35)" strokeWidth="2"/>
      {/* Clip */}
      <rect x="152" y="76" width="76" height="28" rx="14"
            fill="rgba(60,47,150,0.9)" stroke="rgba(178,255,255,0.5)" strokeWidth="1.5"/>
      {/* Row 1 – checked */}
      <circle cx="122" cy="155" r="11" fill="rgba(178,255,255,0.1)"
              stroke="rgba(178,255,255,0.65)" strokeWidth="1.8"/>
      <path d="M116 155l4 4 7.5-7.5" stroke="#b2ffff" strokeWidth="2"
            strokeLinecap="round" strokeLinejoin="round"/>
      <rect x="144" y="150" width="102" height="10" rx="5" fill="rgba(178,255,255,0.32)"/>
      {/* Row 2 – checked */}
      <circle cx="122" cy="184" r="11" fill="rgba(178,255,255,0.1)"
              stroke="rgba(178,255,255,0.65)" strokeWidth="1.8"/>
      <path d="M116 184l4 4 7.5-7.5" stroke="#b2ffff" strokeWidth="2"
            strokeLinecap="round" strokeLinejoin="round"/>
      <rect x="144" y="179" width="88" height="10" rx="5" fill="rgba(178,255,255,0.26)"/>
      {/* Row 3 – checked */}
      <circle cx="122" cy="213" r="11" fill="rgba(178,255,255,0.1)"
              stroke="rgba(178,255,255,0.65)" strokeWidth="1.8"/>
      <path d="M116 213l4 4 7.5-7.5" stroke="#b2ffff" strokeWidth="2"
            strokeLinecap="round" strokeLinejoin="round"/>
      <rect x="144" y="208" width="96" height="10" rx="5" fill="rgba(178,255,255,0.28)"/>
      {/* Row 4 – pending */}
      <circle cx="122" cy="242" r="11" fill="rgba(178,255,255,0.05)"
              stroke="rgba(178,255,255,0.3)" strokeWidth="1.8"/>
      <rect x="144" y="237" width="78" height="10" rx="5" fill="rgba(178,255,255,0.14)"/>

      {/* ── Brain (top-right overlay) ── */}
      <g transform="translate(230,38) scale(0.95)">
        {/* Outer glow */}
        <ellipse cx="72" cy="66" rx="62" ry="56" fill="rgba(100,60,220,0.25)"/>
        {/* Left hemisphere */}
        <path d="M72 18 C46 18, 20 36, 18 60 C15 82, 28 102, 50 110 L60 112 L70 112"
              fill="none" stroke="rgba(178,255,255,0.55)" strokeWidth="2.2"
              strokeLinecap="round"/>
        {/* Right hemisphere */}
        <path d="M72 18 C98 18, 124 36, 126 60 C129 82, 116 102, 94 110 L84 112 L74 112"
              fill="none" stroke="rgba(178,255,255,0.55)" strokeWidth="2.2"
              strokeLinecap="round"/>
        {/* Centre split */}
        <line x1="72" y1="18" x2="72" y2="112"
              stroke="rgba(178,255,255,0.28)" strokeWidth="1.6" strokeDasharray="5 4"/>
        {/* Folds */}
        <path d="M34 56 C44 48, 56 58, 52 70" fill="none"
              stroke="rgba(178,255,255,0.45)" strokeWidth="1.6" strokeLinecap="round"/>
        <path d="M110 56 C100 48, 88 58, 92 70" fill="none"
              stroke="rgba(178,255,255,0.45)" strokeWidth="1.6" strokeLinecap="round"/>
        <path d="M42 80 C52 73, 63 82, 59 92" fill="none"
              stroke="rgba(178,255,255,0.35)" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M102 80 C92 73, 81 82, 85 92" fill="none"
              stroke="rgba(178,255,255,0.35)" strokeWidth="1.5" strokeLinecap="round"/>
        {/* Nodes */}
        <circle cx="72" cy="18" r="5" fill="#b2ffff" opacity="0.9"/>
        <circle cx="28" cy="60" r="3.5" fill="#b2ffff" opacity="0.65"/>
        <circle cx="116" cy="60" r="3.5" fill="#b2ffff" opacity="0.65"/>
        <circle cx="52" cy="104" r="3.5" fill="#b2ffff" opacity="0.65"/>
        <circle cx="92" cy="104" r="3.5" fill="#b2ffff" opacity="0.65"/>
        {/* Connection lines */}
        <line x1="72" y1="18" x2="28" y2="60"
              stroke="rgba(178,255,255,0.22)" strokeWidth="1.2"/>
        <line x1="72" y1="18" x2="116" y2="60"
              stroke="rgba(178,255,255,0.22)" strokeWidth="1.2"/>
        <line x1="28" y1="60" x2="52" y2="104"
              stroke="rgba(178,255,255,0.18)" strokeWidth="1.2"/>
        <line x1="116" y1="60" x2="92" y2="104"
              stroke="rgba(178,255,255,0.18)" strokeWidth="1.2"/>
        {/* Pulse ring */}
        <circle cx="72" cy="18" r="12" fill="none"
                stroke="rgba(178,255,255,0.2)" strokeWidth="1" className="sc-pulse"/>
      </g>

      {/* Connecting arc from brain to clipboard */}
      <path d="M290 120 Q320 160 285 200"
            fill="none" stroke="rgba(178,255,255,0.18)" strokeWidth="1.5"
            strokeDasharray="6 4"/>
    </svg>
  );
}

function LaptopBrainArt() {
  return (
    <svg viewBox="0 0 220 160" fill="none" xmlns="http://www.w3.org/2000/svg"
         aria-hidden="true" style={{ width: '100%', maxWidth: 220, height: 'auto' }}>
      {/* Screen body */}
      <rect x="22" y="12" width="176" height="112" rx="9"
            fill="rgba(32,19,113,0.6)" stroke="rgba(178,255,255,0.3)" strokeWidth="1.5"/>
      {/* Screen bezel */}
      <rect x="30" y="20" width="160" height="96" rx="5"
            fill="rgba(20,10,60,0.8)"/>
      {/* Glow on screen */}
      <ellipse cx="110" cy="68" rx="52" ry="42" fill="rgba(90,60,200,0.35)"/>
      {/* Brain silhouette */}
      <path d="M110 36 C90 36, 72 48, 70 64 C68 78, 78 92, 94 97 L110 99 L126 97 C142 92, 152 78, 150 64 C148 48, 130 36, 110 36Z"
            fill="none" stroke="rgba(178,255,255,0.65)" strokeWidth="2.2"/>
      <line x1="110" y1="36" x2="110" y2="99"
            stroke="rgba(178,255,255,0.3)" strokeWidth="1.5" strokeDasharray="4 3"/>
      <circle cx="110" cy="36" r="4" fill="#b2ffff" opacity="0.9"/>
      <circle cx="80" cy="64" r="3" fill="#b2ffff" opacity="0.6"/>
      <circle cx="140" cy="64" r="3" fill="#b2ffff" opacity="0.6"/>
      <line x1="110" y1="36" x2="80" y2="64"
            stroke="rgba(178,255,255,0.3)" strokeWidth="1.2"/>
      <line x1="110" y1="36" x2="140" y2="64"
            stroke="rgba(178,255,255,0.3)" strokeWidth="1.2"/>
      {/* Base */}
      <rect x="10" y="124" width="200" height="12" rx="4"
            fill="rgba(32,19,113,0.6)" stroke="rgba(178,255,255,0.2)" strokeWidth="1.2"/>
      <rect x="72" y="136" width="76" height="6" rx="3"
            fill="rgba(32,19,113,0.5)"/>
    </svg>
  );
}

/* ── Steps data ── */
const STEPS = [
  {
    n: '1', icon: 'i-check',
    h: 'Complete screening',
    p: 'A short, structured assessment.',
  },
  {
    n: '2', icon: 'i-steth',
    h: 'Clinical review',
    p: 'Your results are reviewed by a registered clinician.',
  },
  {
    n: '3', icon: 'i-layers',
    h: 'Next steps',
    p: 'Guidance on whether a full assessment is recommended.',
  },
];

/* ── Eligibility cards ── */
const ELIG = [
  { icon: 'i-user',  h: 'People with memory concerns', p: 'If you or a family member have noticed changes in memory, language or day-to-day function, screening can be a first step.' },
  { icon: 'i-steth', h: 'Referred by a GP',            p: 'Your GP may refer you for screening as part of a broader assessment pathway.' },
  { icon: 'i-home',  h: 'Aged-care residents',          p: 'Screening may be available for people in residential aged care through a nursing home partnership.' },
];

/* ══════════════════════════════════════════════════════
   PAGE COMPONENT
══════════════════════════════════════════════════════ */
export function ScreeningPage() {
  const sc  = site.screening;
  const pay = site.payments;
  const isOpen =
    site.services['screening']?.status === 'available' &&
    sc.clinicalWorkflowApproved && sc.privacyAssessmentApproved &&
    sc.operationsApproved && sc.secureTestUrl && pay.provider && pay.checkoutUrl;

  return (
    <>
      {/* ── HERO ───────────────────────────────────────── */}
      <section className="sc-hero" aria-label="Cognitive Screening">
        <div className="sc-hero-gradient" aria-hidden="true"/>
        <div className="wrap sc-hero-wrap">
          <Reveal className="sc-hero-text">
            <p className="phero-tag">Cognitive Screening</p>
            <h1>Cognitive<br/>Screening</h1>
            <p className="lead">
              Learn how our cognitive screening will work, who it may help,
              and why screening is a first step rather than a diagnosis.
            </p>
          </Reveal>
          <div className="sc-hero-visual" aria-hidden="true">
            <HeroArt/>
          </div>
        </div>
      </section>

      {/* ── ABOUT SCREENING ────────────────────────────── */}
      <section className="sec" aria-labelledby="sc-what-h">
        <div className="wrap">
          <div className="split">
            <Reveal>
              <p className="overline">About screening</p>
              <h2 id="sc-what-h">Screening is a starting point, not a diagnosis</h2>
              <p className="lead">
                Cognitive screening can flag concerns that warrant further assessment.
                A positive screening result does not mean someone has dementia.
              </p>
              <ul className="ticks">
                <li>Brief, structured cognitive assessment</li>
                <li>Completed online or via telehealth</li>
                <li>Results reviewed by a registered clinician</li>
                <li>Referral for full assessment where indicated</li>
              </ul>
            </Reveal>
            <Reveal>
              <div className="sc-info-card">
                <div className="sc-info-card-head">
                  <svg aria-hidden="true" width="22" height="22"><use href="#i-info"/></svg>
                  <strong>Not currently open</strong>
                </div>
                <p>
                  Cognitive screening will be available once clinical workflows,
                  privacy assessments and payment systems have been approved and
                  integrated. We will not open this service before it is ready.
                </p>
                <div className="sc-info-card-visual" aria-hidden="true">
                  <LaptopBrainArt/>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ───────────────────────────────── */}
      <section className="sec sc-steps-sec" aria-labelledby="sc-steps-h">
        <div className="wrap">
          <div className="sc-steps-wrap">
            <Reveal className="sc-steps-lead">
              <p className="overline">How it works</p>
              <h2 id="sc-steps-h">A simple process</h2>
            </Reveal>
            <div className="sc-steps-row">
              {STEPS.map((s, i) => (
                <Fragment key={s.h}>
                  <Reveal className="sc-step">
                    <span className="sc-step-num" aria-hidden="true">{s.n}</span>
                    <div className="sc-step-icon">
                      <svg aria-hidden="true"><use href={`#${s.icon}`}/></svg>
                    </div>
                    <h3>{s.h}</h3>
                    <p>{s.p}</p>
                  </Reveal>
                  {i < STEPS.length - 1 && (
                    <div className="sc-step-arrow" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none">
                        <path d="M5 12h14M14 7l5 5-5 5"
                              stroke="currentColor" strokeWidth="2"
                              strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  )}
                </Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── WHO CAN USE ────────────────────────────────── */}
      <section className="sec tint" aria-labelledby="sc-elig-h">
        <div className="wrap">
          <Reveal className="sec-head">
            <p className="overline">Who it's for</p>
            <h2 id="sc-elig-h">Who can use cognitive screening</h2>
          </Reveal>
          <div className="grid g3">
            {ELIG.map(({ icon, h, p }) => (
              <Reveal as="article" key={h} className="card sc-elig-card">
                <div className="icon">
                  <svg aria-hidden="true"><use href={`#${icon}`}/></svg>
                </div>
                <h3>{h}</h3>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── REGISTRATION CTA ───────────────────────────── */}
      <section className="sc-cta-sec" aria-labelledby="sc-cta-h">
        <div className="wrap">
          <Reveal>
            <div className="sc-cta-band">
              {/* Calendar icon */}
              <div className="sc-cta-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="4" width="18" height="18" rx="2.5"
                        stroke="currentColor" strokeWidth="2"/>
                  <line x1="3" y1="9" x2="21" y2="9"
                        stroke="currentColor" strokeWidth="2"/>
                  <line x1="8" y1="2" x2="8" y2="6"
                        stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
                  <line x1="16" y1="2" x2="16" y2="6"
                        stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
                </svg>
              </div>

              {/* Body */}
              <div className="sc-cta-body">
                <h2 id="sc-cta-h">Register your interest in screening</h2>
                <p className="lead">We'll notify you when cognitive screening becomes available.</p>
                <div className="sc-cta-meta">
                  {sc.fee && (
                    <span>
                      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8"/>
                        <path d="M12 7v10M9.5 9.5a2.5 2.5 0 0 1 5 0c0 1.5-5 2.5-5 4a2.5 2.5 0 0 0 5 0"
                              stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                      </svg>
                      Planned fee: <strong>{sc.fee}</strong> per screening. Medicare rebates may apply.
                    </span>
                  )}
                  <span>
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <rect x="2" y="6" width="20" height="14" rx="2"
                            stroke="currentColor" strokeWidth="1.8"/>
                      <path d="M2 10h20" stroke="currentColor" strokeWidth="1.8"/>
                    </svg>
                    {pay.provider
                      ? `Payments processed by ${pay.provider}.`
                      : 'Payment gateway: integration required before launch.'}
                  </span>
                </div>
              </div>

              {/* Action */}
              <div className="sc-cta-action">
                <a
                  id="sc-btn"
                  href={isOpen && sc.secureTestUrl ? sc.secureTestUrl : '#register-screening'}
                  rel={isOpen ? 'noopener' : undefined}
                  className="btn btn-aqua"
                >
                  {isOpen ? 'Begin cognitive screening' : 'Register interest'}{' '}
                  <Icon name="i-arrow" className="w-4 h-4"/>
                </a>
                <p id="sc-msg">
                  {isOpen
                    ? 'Create your secure account to begin.'
                    : "We'll let you know when screening opens."}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTABand/>
    </>
  );
}
