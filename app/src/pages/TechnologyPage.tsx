import { Fragment } from 'react';
import { Reveal } from '@/components/common/Reveal';
import { Button } from '@/components/common/Button';

// ── data ──────────────────────────────────────────────────────────

const FEATURES: { id: string; icon: string | null; title: string; desc: string }[] = [
  {
    id: 'ai',
    icon: 'i-brain',
    title: 'AI-Assisted Cognitive Assessments',
    desc: 'AI-supported clinical insights assist specialists during structured cognitive assessments.',
  },
  {
    id: 'telehealth',
    icon: 'i-video',
    title: 'Telehealth Built for Geriatrics',
    desc: 'Specialist consultations through a workflow designed around geriatric care needs.',
  },
  {
    id: 'voice',
    icon: null,
    title: 'Voice Transcription & Clinical Notes',
    desc: 'Turn consultation conversations into structured clinical documentation automatically.',
  },
  {
    id: 'multiclinic',
    icon: 'i-team',
    title: 'Multi-Clinic, Multi-Practitioner',
    desc: 'Support multiple clinics and practitioners with controlled access to patient information.',
  },
  {
    id: 'docs',
    icon: 'i-clip',
    title: 'Referral & Document Management',
    desc: 'Keep referrals, assessment results and patient documents organised in one place.',
  },
  {
    id: 'integrations',
    icon: 'i-layers',
    title: 'Secure Third-Party Integrations',
    desc: 'Connect approved diagnostic services and clinic systems through secure integrations.',
  },
];

const STEPS: { n: string; icon: string; title: string; desc: string }[] = [
  { n: '01', icon: 'i-user',   title: 'Patient referral',         desc: 'Receive and organise patient referrals and relevant documents.' },
  { n: '02', icon: 'i-brain',  title: 'Cognitive assessment',     desc: 'Support structured cognitive assessment workflows.' },
  { n: '03', icon: 'i-video',  title: 'Specialist consultation',  desc: 'Connect patients with geriatricians through telehealth.' },
  { n: '04', icon: 'i-clip',   title: 'Clinical documentation',   desc: 'Support transcription and structured clinical notes.' },
  { n: '05', icon: 'i-team',   title: 'Coordinated care',         desc: 'Keep clinical information connected across the care team.' },
];

const TECH_ROWS: { icon: string; name: string; desc: string }[] = [
  { icon: 'i-net',    name: 'Event-Driven Architecture',    desc: 'Reliable event processing, retries and delivery monitoring.' },
  { icon: 'i-layers', name: 'Per-Clinic Feature Controls',  desc: 'Configure available integrations and features for each clinic.' },
  { icon: 'i-lock',   name: 'Secrets Management',           desc: 'Protect integration credentials through secure configuration.' },
  { icon: 'i-clip',   name: 'Audit Trail',                  desc: 'Maintain traceability of relevant system activities.' },
  { icon: 'i-shield', name: 'TGA-Aware Design',             desc: 'Consider applicable Australian medical device requirements.' },
];

const TRUST: { icon: string; desc: string }[] = [
  { icon: 'i-shield', desc: 'Australian healthcare requirements considered in platform design.' },
  { icon: 'i-lock',   desc: 'Encryption for information at rest and in transit.' },
  { icon: 'i-clip',   desc: 'Audit logging and activity traceability.' },
  { icon: 'i-user',   desc: 'Controlled access to patient information.' },
  { icon: 'i-steth',  desc: 'Workflows designed around geriatrician needs.' },
];

// ── inline mic icon (no sprite entry) ────────────────────────────

function MicIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
      <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
      <line x1="12" y1="19" x2="12" y2="23"/>
      <line x1="8" y1="23" x2="16" y2="23"/>
    </svg>
  );
}

// ── stacked-layers art for foundation section ─────────────────────

function FoundationArt() {
  const layers = [
    { y: 224, w: 200, x: 10,  fill: 'rgba(32,19,113,0.85)',   stroke: 'rgba(70,50,170,0.50)' },
    { y: 175, w: 180, x: 20,  fill: 'rgba(44,31,140,0.80)',   stroke: 'rgba(90,65,185,0.55)' },
    { y: 126, w: 160, x: 30,  fill: 'rgba(60,47,150,0.75)',   stroke: 'rgba(110,85,200,0.60)' },
    { y: 77,  w: 140, x: 40,  fill: 'rgba(80,60,180,0.70)',   stroke: 'rgba(140,110,220,0.65)' },
    { y: 28,  w: 120, x: 50,  fill: 'rgba(178,255,255,0.08)', stroke: 'rgba(178,255,255,0.45)' },
  ] as const;
  const connectors = [68, 117, 166, 215] as const;

  return (
    <svg viewBox="0 0 220 280" fill="none" xmlns="http://www.w3.org/2000/svg"
      className="tp-found-svg" aria-hidden="true">
      <ellipse cx="110" cy="265" rx="80" ry="14" fill="#b2ffff" fillOpacity="0.06"/>
      {layers.map(({ y, w, x, fill, stroke }) => (
        <rect key={y} x={x} y={y} width={w} height="40" rx="10"
          fill={fill} stroke={stroke} strokeWidth="1.5"/>
      ))}
      {connectors.map((y) => (
        <line key={y} x1="110" y1={y} x2="110" y2={y + 9}
          stroke="#b2ffff" strokeOpacity="0.25" strokeWidth="1" strokeDasharray="4 2"/>
      ))}
      <circle cx="110" cy="48" r="5"  fill="#b2ffff" fillOpacity="0.70"/>
      <circle cx="110" cy="48" r="13" fill="#b2ffff" fillOpacity="0.10"/>
    </svg>
  );
}

// ── glowing brain rings for CTA section ──────────────────────────

function BrainRings() {
  return (
    <div className="tp-brain-art" aria-hidden="true">
      <div className="tp-brain-ring tp-brain-ring-3"/>
      <div className="tp-brain-ring tp-brain-ring-2"/>
      <div className="tp-brain-ring tp-brain-ring-1"/>
      <div className="tp-brain-ring tp-brain-ring-0">
        <svg className="tp-brain-icon" aria-hidden="true">
          <use href="#i-brain"/>
        </svg>
      </div>
    </div>
  );
}

// ── arrow svg ────────────────────────────────────────────────────

function ArrowRight() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M12 5l7 7-7 7"/>
    </svg>
  );
}

// ── page ─────────────────────────────────────────────────────────

export function TechnologyPage() {
  return (
    <>
      {/* ── HERO ──────────────────────────────────────────────── */}
      <section className="tp-hero" aria-label="Our Technology hero">
        <div className="tp-hero-gradient" aria-hidden="true"/>
        <div className="wrap">
          <div className="tp-hero-inner">

            <Reveal className="tp-hero-text">
              <p className="tp-eyebrow">Our Technology</p>
              <h1>
                Transforming Dementia Diagnostics with{' '}
                <span className="tp-aqua">Intelligent Clinical Tools</span>
              </h1>
              <p className="lead">
                Our platform brings geriatricians, patients and clinical teams together —
                streamlining cognitive assessments, telehealth consultations and care
                coordination in one secure platform.
              </p>
              <div className="btns">
                <Button href="#contact" variant="aqua">Book a Demo</Button>
                <Button href="#tp-workflow" variant="ghost">See How It Works</Button>
              </div>
            </Reveal>

            <Reveal className="tp-hero-visual">
              <div className="tp-laptop-glow" aria-hidden="true"/>
              <img
                src="/tech-laptop.png"
                alt="Dementia Diagnostics platform dashboard on a laptop"
                className="tp-laptop-img"
              />
            </Reveal>

          </div>
        </div>
      </section>

      {/* ── FEATURES ─────────────────────────────────────────── */}
      <section className="tp-features" aria-labelledby="tp-feat-h">
        <div className="wrap">
          <Reveal className="tp-sec-head">
            <h2 id="tp-feat-h">
              Everything your clinical team needs,{' '}
              <span className="tp-aqua">connected.</span>
            </h2>
          </Reveal>
          <div className="tp-feat-grid">
            {FEATURES.map(({ id, icon, title, desc }) => (
              <Reveal key={id} className="tp-feat-card">
                <div className="tp-feat-ic" aria-hidden="true">
                  {icon
                    ? <svg aria-hidden="true"><use href={`#${icon}`}/></svg>
                    : <MicIcon/>
                  }
                </div>
                <div className="tp-feat-body">
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── WORKFLOW ──────────────────────────────────────────── */}
      <section className="tp-workflow" id="tp-workflow" aria-labelledby="tp-wf-h">
        <div className="wrap">
          <Reveal className="tp-sec-head">
            <h2 id="tp-wf-h">
              One connected journey.{' '}
              <span className="tp-aqua">From referral to care.</span>
            </h2>
          </Reveal>
          <div className="tp-steps-grid">
            {STEPS.map(({ n, icon, title, desc }, i) => (
              <Fragment key={n}>
                <Reveal className="tp-step">
                  <div className="tp-step-top">
                    <span className="tp-step-num">{n}</span>
                    <div className="tp-step-ic" aria-hidden="true">
                      <svg aria-hidden="true"><use href={`#${icon}`}/></svg>
                    </div>
                  </div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </Reveal>
                {i < STEPS.length - 1 && (
                  <div className="tp-step-arrow" aria-hidden="true">
                    <ArrowRight/>
                  </div>
                )}
              </Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOUNDATION ───────────────────────────────────────── */}
      <section className="tp-foundation" aria-labelledby="tp-found-h">
        <div className="wrap">
          <div className="tp-found-wrap">

            <Reveal className="tp-found-art">
              <FoundationArt/>
            </Reveal>

            <div className="tp-found-text">
              <Reveal>
                <h2 id="tp-found-h">
                  Built on a foundation of{' '}
                  <span className="tp-aqua">reliable technology.</span>
                </h2>
              </Reveal>
              <div className="tp-tech-rows">
                {TECH_ROWS.map(({ icon, name, desc }) => (
                  <Reveal key={name} className="tp-tech-row">
                    <div className="tp-tech-ic" aria-hidden="true">
                      <svg aria-hidden="true"><use href={`#${icon}`}/></svg>
                    </div>
                    <span className="tp-tech-name">{name}</span>
                    <span className="tp-tech-desc">{desc}</span>
                  </Reveal>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── TRUST ────────────────────────────────────────────── */}
      <section className="tp-trust" aria-labelledby="tp-trust-h">
        <div className="wrap">
          <Reveal>
            <h2 id="tp-trust-h" className="tp-trust-heading">
              Designed with <span className="tp-aqua">clinical trust</span> at its core.
            </h2>
          </Reveal>
          <div className="tp-trust-grid">
            {TRUST.map(({ icon, desc }) => (
              <Reveal key={desc} className="tp-trust-item">
                <div className="tp-trust-ic" aria-hidden="true">
                  <svg aria-hidden="true"><use href={`#${icon}`}/></svg>
                </div>
                <p>{desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section className="tp-cta-section" aria-labelledby="tp-cta-h">
        <div className="tp-cta-bg" aria-hidden="true"/>
        <div className="wrap">
          <div className="tp-cta-inner">

            <Reveal className="tp-cta-text">
              <h2 id="tp-cta-h">Clearer diagnosis. Better care.</h2>
              <p>
                Discover how our platform can support more connected dementia
                assessment and care coordination across your organisation.
              </p>
              <div className="btns">
                <Button href="#contact" variant="aqua">Book a Demo</Button>
                <Button href="#contact" variant="ghost">Contact Our Team</Button>
              </div>
            </Reveal>

            <Reveal className="tp-cta-visual">
              <BrainRings/>
            </Reveal>

          </div>
        </div>
      </section>
    </>
  );
}
