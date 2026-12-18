import { Reveal } from '@/components/common/Reveal';
import { Button } from '@/components/common/Button';
import { Icon } from '@/components/common/Icon';
import { site } from '@/config/site.config';

/* ═══════════════════════════════════════════════════════
   SVG ILLUSTRATIONS
═══════════════════════════════════════════════════════ */

function AuditoriumArt() {
  return (
    <svg viewBox="0 0 500 380" fill="none" xmlns="http://www.w3.org/2000/svg"
         aria-hidden="true" className="cf-hero-art">
      <defs>
        <radialGradient id="cfHeroGlow1" cx="50%" cy="40%" r="50%">
          <stop offset="0%" stopColor="#6040dc" stopOpacity="0.7"/>
          <stop offset="100%" stopColor="#201371" stopOpacity="0"/>
        </radialGradient>
        <radialGradient id="cfScreenGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#b2ffff" stopOpacity="0.15"/>
          <stop offset="100%" stopColor="#b2ffff" stopOpacity="0"/>
        </radialGradient>
        <radialGradient id="cfStageLight" cx="50%" cy="0%" r="80%">
          <stop offset="0%" stopColor="#7fe9ef" stopOpacity="0.12"/>
          <stop offset="100%" stopColor="#7fe9ef" stopOpacity="0"/>
        </radialGradient>
      </defs>

      {/* Background glow blobs */}
      <ellipse cx="250" cy="160" rx="220" ry="170" fill="url(#cfHeroGlow1)"/>

      {/* Stage lights from top */}
      <path d="M160 0 L100 220" stroke="rgba(127,233,239,0.07)" strokeWidth="30"/>
      <path d="M250 0 L190 220" stroke="rgba(127,233,239,0.05)" strokeWidth="22"/>
      <path d="M340 0 L400 220" stroke="rgba(127,233,239,0.07)" strokeWidth="30"/>

      {/* Presentation screen (floating, glass-like) */}
      <rect x="90" y="30" width="320" height="195" rx="16"
            fill="rgba(32,19,113,0.6)" stroke="rgba(178,255,255,0.4)" strokeWidth="2.5"/>
      {/* Screen inner content area */}
      <rect x="100" y="40" width="300" height="175" rx="11"
            fill="rgba(20,10,60,0.85)"/>
      {/* Screen glow */}
      <ellipse cx="250" cy="128" rx="130" ry="80" fill="url(#cfScreenGlow)"/>

      {/* Brain on screen */}
      <g transform="translate(250,128) scale(1)">
        <ellipse cx="0" cy="0" rx="55" ry="48" fill="rgba(80,50,200,0.3)"/>
        {/* Left hemisphere */}
        <path d="M0,-38 C-25,-38,-46,-22,-48,-4 C-50,12,-40,30,-22,37 L0,40"
              fill="none" stroke="rgba(178,255,255,0.75)" strokeWidth="2.5"
              strokeLinecap="round"/>
        {/* Right hemisphere */}
        <path d="M0,-38 C25,-38,46,-22,48,-4 C50,12,40,30,22,37 L0,40"
              fill="none" stroke="rgba(178,255,255,0.75)" strokeWidth="2.5"
              strokeLinecap="round"/>
        {/* Centre */}
        <line x1="0" y1="-38" x2="0" y2="40"
              stroke="rgba(178,255,255,0.3)" strokeWidth="1.8" strokeDasharray="5 4"/>
        {/* Folds */}
        <path d="M-30,-5 C-22,-14,-10,-6,-14,4" fill="none"
              stroke="rgba(178,255,255,0.5)" strokeWidth="1.6" strokeLinecap="round"/>
        <path d="M30,-5 C22,-14,10,-6,14,4" fill="none"
              stroke="rgba(178,255,255,0.5)" strokeWidth="1.6" strokeLinecap="round"/>
        <path d="M-24,16 C-16,8,-4,16,-8,24" fill="none"
              stroke="rgba(178,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M24,16 C16,8,4,16,8,24" fill="none"
              stroke="rgba(178,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round"/>
        {/* Glowing nodes */}
        <circle cx="0" cy="-38" r="5" fill="#b2ffff" opacity="0.95"/>
        <circle cx="-38" cy="0"  r="3.5" fill="#b2ffff" opacity="0.7"/>
        <circle cx="38"  cy="0"  r="3.5" fill="#b2ffff" opacity="0.7"/>
        <circle cx="-18" cy="34" r="3"   fill="#b2ffff" opacity="0.6"/>
        <circle cx="18"  cy="34" r="3"   fill="#b2ffff" opacity="0.6"/>
        {/* Connection lines */}
        <line x1="0" y1="-38" x2="-38" y2="0" stroke="rgba(178,255,255,0.25)" strokeWidth="1.2"/>
        <line x1="0" y1="-38" x2="38"  y2="0" stroke="rgba(178,255,255,0.25)" strokeWidth="1.2"/>
        <line x1="-38" y1="0" x2="-18" y2="34" stroke="rgba(178,255,255,0.2)" strokeWidth="1.1"/>
        <line x1="38"  y1="0" x2="18"  y2="34" stroke="rgba(178,255,255,0.2)" strokeWidth="1.1"/>
      </g>

      {/* Screen bezel bottom */}
      <rect x="90" y="225" width="320" height="10" rx="4"
            fill="rgba(44,31,140,0.5)" stroke="rgba(178,255,255,0.15)" strokeWidth="1"/>

      {/* Podium / Lectern */}
      <rect x="208" y="235" width="84" height="68" rx="6"
            fill="rgba(44,31,140,0.7)" stroke="rgba(178,255,255,0.3)" strokeWidth="1.5"/>
      {/* Podium panel detail */}
      <rect x="218" y="248" width="64" height="30" rx="4"
            fill="rgba(32,19,113,0.6)" stroke="rgba(178,255,255,0.2)" strokeWidth="1"/>
      {/* Podium logo glow */}
      <circle cx="250" cy="263" r="10" fill="rgba(178,255,255,0.08)"
              stroke="rgba(178,255,255,0.25)" strokeWidth="1"/>
      {/* Microphone stand */}
      <line x1="250" y1="235" x2="250" y2="215"
            stroke="rgba(178,255,255,0.4)" strokeWidth="2.5" strokeLinecap="round"/>
      <ellipse cx="250" cy="213" rx="6" ry="9"
               fill="rgba(44,31,140,0.8)" stroke="rgba(178,255,255,0.5)" strokeWidth="1.5"/>

      {/* Audience rows — silhouettes */}
      {/* Row 1 (closest, largest) */}
      {[60,110,163,210,264,315,365,420].map((x, i) => (
        <g key={i} transform={`translate(${x},318)`}>
          <ellipse cx="0" cy="0" rx="22" ry="8" fill="rgba(32,19,113,0.9)"/>
          <ellipse cx="0" cy="-14" rx="12" ry="13" fill="rgba(44,31,140,0.85)"/>
          <ellipse cx="0" cy="-26" rx="8" ry="8" fill="rgba(60,47,150,0.8)"/>
        </g>
      ))}
      {/* Row 2 */}
      {[85,138,192,246,300,354,408].map((x, i) => (
        <g key={i} transform={`translate(${x},296)`}>
          <ellipse cx="0" cy="0" rx="18" ry="7" fill="rgba(32,19,113,0.75)"/>
          <ellipse cx="0" cy="-11" rx="10" ry="10" fill="rgba(44,31,140,0.7)"/>
          <ellipse cx="0" cy="-21" rx="7" ry="7" fill="rgba(60,47,150,0.65)"/>
        </g>
      ))}
      {/* Row 3 */}
      {[70,118,170,222,274,330,382].map((x, i) => (
        <g key={i} transform={`translate(${x},278)`}>
          <ellipse cx="0" cy="0" rx="15" ry="6" fill="rgba(32,19,113,0.6)"/>
          <ellipse cx="0" cy="-9" rx="8" ry="9" fill="rgba(44,31,140,0.55)"/>
          <ellipse cx="0" cy="-17" rx="6" ry="6" fill="rgba(60,47,150,0.5)"/>
        </g>
      ))}

      {/* Stage floor line */}
      <line x1="0" y1="305" x2="500" y2="305"
            stroke="rgba(178,255,255,0.08)" strokeWidth="1"/>

      {/* Neon wave at bottom */}
      <path d="M0 350 Q125 330 250 345 Q375 360 500 340 L500 380 L0 380Z"
            fill="rgba(32,19,113,0.6)"/>
      <path d="M0 352 Q125 332 250 347 Q375 362 500 342"
            fill="none" stroke="rgba(127,233,239,0.3)" strokeWidth="2"/>
    </svg>
  );
}

function AudienceSceneArt() {
  return (
    <svg viewBox="0 0 480 320" fill="none" xmlns="http://www.w3.org/2000/svg"
         aria-hidden="true" style={{ width: '100%', height: 'auto', display: 'block' }}>
      <defs>
        <radialGradient id="cfAudGlow" cx="50%" cy="30%" r="60%">
          <stop offset="0%" stopColor="#4c30c0" stopOpacity="0.8"/>
          <stop offset="100%" stopColor="#201371" stopOpacity="1"/>
        </radialGradient>
        <linearGradient id="cfAudFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(32,19,113,0)"/>
          <stop offset="100%" stopColor="rgba(32,19,113,0.95)"/>
        </linearGradient>
      </defs>

      {/* Background */}
      <rect width="480" height="320" fill="url(#cfAudGlow)"/>

      {/* Projection screen top */}
      <rect x="80" y="20" width="320" height="130" rx="8"
            fill="rgba(20,10,60,0.7)" stroke="rgba(178,255,255,0.3)" strokeWidth="1.5"/>
      <ellipse cx="240" cy="85" rx="80" ry="55" fill="rgba(100,70,220,0.25)"/>
      {/* Brain icon on screen */}
      <g transform="translate(240,85) scale(0.7)">
        <path d="M0,-42 C-28,-42,-50,-24,-52,-3 C-54,16,-42,34,-24,41 L0,44"
              fill="none" stroke="rgba(178,255,255,0.65)" strokeWidth="3" strokeLinecap="round"/>
        <path d="M0,-42 C28,-42,50,-24,52,-3 C54,16,42,34,24,41 L0,44"
              fill="none" stroke="rgba(178,255,255,0.65)" strokeWidth="3" strokeLinecap="round"/>
        <line x1="0" y1="-42" x2="0" y2="44"
              stroke="rgba(178,255,255,0.3)" strokeWidth="2" strokeDasharray="5 4"/>
        <circle cx="0" cy="-42" r="5" fill="#b2ffff" opacity="0.9"/>
      </g>

      {/* Audience rows - angled seats */}
      {/* Row 3 (back) */}
      {[50,105,160,215,270,325,382,432].map((x, i) => (
        <g key={`r3-${i}`} transform={`translate(${x},178)`}>
          <ellipse cx="0" cy="0" rx="20" ry="7" fill="rgba(44,31,140,0.7)"/>
          <ellipse cx="0" cy="-13" rx="11" ry="12" fill="rgba(60,47,150,0.65)"/>
          <ellipse cx="0" cy="-24" rx="8" ry="8" fill="rgba(70,55,160,0.6)"/>
        </g>
      ))}
      {/* Row 2 */}
      {[30,88,146,204,262,320,378,436].map((x, i) => (
        <g key={`r2-${i}`} transform={`translate(${x},212)`}>
          <ellipse cx="0" cy="0" rx="22" ry="8" fill="rgba(32,19,113,0.85)"/>
          <ellipse cx="0" cy="-15" rx="13" ry="13" fill="rgba(44,31,140,0.8)"/>
          <ellipse cx="0" cy="-28" rx="9" ry="9" fill="rgba(55,42,155,0.75)"/>
        </g>
      ))}
      {/* Row 1 (front) */}
      {[15,72,130,188,246,304,362,418,468].map((x, i) => (
        <g key={`r1-${i}`} transform={`translate(${x},252)`}>
          <ellipse cx="0" cy="0" rx="24" ry="9" fill="rgba(32,19,113,0.95)"/>
          <ellipse cx="0" cy="-17" rx="14" ry="15" fill="rgba(32,19,113,0.9)"/>
          <ellipse cx="0" cy="-32" rx="10" ry="10" fill="rgba(40,28,120,0.85)"/>
        </g>
      ))}

      {/* Fade overlay at bottom */}
      <rect width="480" height="320" fill="url(#cfAudFade)"/>

      {/* Subtle row of seats at very bottom */}
      <ellipse cx="240" cy="305" rx="240" ry="20" fill="rgba(20,10,60,0.5)"/>
    </svg>
  );
}

function SpeakerPodiumArt() {
  return (
    <svg viewBox="0 0 320 280" fill="none" xmlns="http://www.w3.org/2000/svg"
         aria-hidden="true" className="cf-speaker-art">
      <defs>
        <radialGradient id="cfSpGlow" cx="50%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#5030b8" stopOpacity="0.6"/>
          <stop offset="100%" stopColor="#201371" stopOpacity="0"/>
        </radialGradient>
      </defs>
      <ellipse cx="160" cy="130" rx="130" ry="110" fill="url(#cfSpGlow)"/>

      {/* Podium */}
      <rect x="128" y="145" width="64" height="68" rx="6"
            fill="rgba(44,31,140,0.8)" stroke="rgba(178,255,255,0.35)" strokeWidth="1.5"/>
      <rect x="138" y="158" width="44" height="24" rx="3"
            fill="rgba(32,19,113,0.6)" stroke="rgba(178,255,255,0.2)" strokeWidth="1"/>
      {/* Mic */}
      <line x1="160" y1="145" x2="160" y2="128"
            stroke="rgba(178,255,255,0.45)" strokeWidth="2.2" strokeLinecap="round"/>
      <ellipse cx="160" cy="124" rx="5" ry="7"
               fill="rgba(44,31,140,0.9)" stroke="rgba(178,255,255,0.5)" strokeWidth="1.5"/>

      {/* Speaker person */}
      <circle cx="160" cy="104" r="16" fill="rgba(60,47,150,0.7)"
              stroke="rgba(178,255,255,0.3)" strokeWidth="1.5"/>
      <circle cx="160" cy="97"  r="9"  fill="rgba(80,65,180,0.8)"/>
      <path d="M143 128 C143 118, 150 112, 160 112 C170 112, 177 118, 177 128"
            fill="rgba(60,47,150,0.65)" stroke="rgba(178,255,255,0.2)" strokeWidth="1"/>

      {/* Glow ring around speaker */}
      <circle cx="160" cy="104" r="24" fill="none"
              stroke="rgba(178,255,255,0.12)" strokeWidth="2" strokeDasharray="6 5"/>

      {/* Audience silhouettes — 3 rows */}
      {/* Row 1 */}
      {[52, 105, 215, 268].map((x, i) => (
        <g key={`sp1-${i}`} transform={`translate(${x},230)`}>
          <ellipse cx="0" cy="0"   rx="18" ry="7"  fill="rgba(44,31,140,0.75)"/>
          <ellipse cx="0" cy="-13" rx="10" ry="11" fill="rgba(55,42,155,0.7)"/>
          <ellipse cx="0" cy="-24" rx="7"  ry="7"  fill="rgba(65,50,165,0.65)"/>
        </g>
      ))}
      {/* Row 2 */}
      {[26, 78, 132, 188, 242, 294].map((x, i) => (
        <g key={`sp2-${i}`} transform={`translate(${x},252)`}>
          <ellipse cx="0" cy="0"   rx="20" ry="8"  fill="rgba(32,19,113,0.85)"/>
          <ellipse cx="0" cy="-15" rx="12" ry="12" fill="rgba(44,31,140,0.8)"/>
          <ellipse cx="0" cy="-27" rx="8"  ry="8"  fill="rgba(50,38,148,0.75)"/>
        </g>
      ))}
      {/* Row 3 */}
      {[0, 55, 110, 165, 220, 275, 318].map((x, i) => (
        <g key={`sp3-${i}`} transform={`translate(${x},272)`}>
          <ellipse cx="0" cy="0"   rx="22" ry="8"  fill="rgba(32,19,113,0.9)"/>
          <ellipse cx="0" cy="-15" rx="13" ry="13" fill="rgba(32,19,113,0.85)"/>
        </g>
      ))}

      {/* Stage line */}
      <line x1="0" y1="213" x2="320" y2="213"
            stroke="rgba(178,255,255,0.1)" strokeWidth="1"/>
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════
   PAGE COMPONENT
═══════════════════════════════════════════════════════ */

const AUDIENCE = [
  { icon: 'i-steth',  h: 'Clinicians',          p: 'GPs, geriatricians and specialists in dementia assessment and care.' },
  { icon: 'i-layers', h: 'Researchers',          p: 'Academic and clinical researchers working on dementia diagnosis, treatment and care.' },
  { icon: 'i-home',   h: 'Aged-care providers',  p: 'Residential and community aged-care organisations.' },
  { icon: 'i-family', h: 'People affected',       p: 'People living with dementia and the carers, families and friends who support them.' },
];

export function ConferencePage() {
  const cf  = site.conference;
  const tbc = <span className="tbc">To be confirmed</span>;

  return (
    <>
      {/* ── HERO ───────────────────────────────────────── */}
      <section className="cf-hero" aria-label="Dementia Diagnostics Conference">
        <div className="cf-hero-gradient" aria-hidden="true"/>
        <div className="wrap cf-hero-wrap">
          <Reveal className="cf-hero-text">
            <p className="phero-tag">Conference</p>
            <h1>Dementia Diagnostics<br/>Conference</h1>
            <p className="lead">
              Bringing together clinicians, researchers, aged-care providers,
              people living with dementia and carers.
            </p>
            <div className="btns cf-hero-btns">
              <Button href="#register-conference" variant="aqua">
                <svg aria-hidden="true" className="w-4 h-4"><use href="#i-cal"/></svg>
                Register interest
              </Button>
              <Button href="#contact" variant="ghost">Conference enquiries</Button>
            </div>
          </Reveal>
          <div className="cf-hero-visual" aria-hidden="true">
            <AuditoriumArt/>
          </div>
        </div>
        {/* Wave bottom */}
        <div className="cf-hero-wave" aria-hidden="true">
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none">
            <path d="M0 30 Q360 0 720 30 Q1080 60 1440 30 L1440 60 L0 60Z"
                  fill="var(--bg)"/>
          </svg>
        </div>
      </section>

      {/* ── CONFERENCE DETAILS ─────────────────────────── */}
      <section className="sec" aria-labelledby="cf-h">
        <div className="wrap">
          <div className="split cf-details-split">
            {/* Left: info */}
            <Reveal>
              <p className="overline">Conference details</p>
              <h2 id="cf-h">Next conference</h2>
              <div className="cf-dl-card">
                <div className="cf-dl-row">
                  <div className="cf-dl-label">
                    <svg aria-hidden="true" width="18" height="18"><use href="#i-cal"/></svg>
                    Date
                  </div>
                  <div className="cf-dl-val">{cf.confirmedDate || tbc}</div>
                </div>
                <div className="cf-dl-row">
                  <div className="cf-dl-label">
                    <svg aria-hidden="true" width="18" height="18"><use href="#i-map"/></svg>
                    Venue
                  </div>
                  <div className="cf-dl-val">{cf.venue || tbc}</div>
                </div>
                <div className="cf-dl-row">
                  <div className="cf-dl-label">
                    <svg aria-hidden="true" width="18" height="18"><use href="#i-clip"/></svg>
                    Programme
                  </div>
                  <div className="cf-dl-val">
                    {cf.programmeUrl
                      ? <a href={cf.programmeUrl} rel="noopener">View programme</a>
                      : 'Published when confirmed'}
                  </div>
                </div>
              </div>
              <p className="muted small cf-dl-note">
                Conference proposed for {cf.proposedTiming || 'April or May 2027'}.
                Details subject to confirmation.
              </p>
            </Reveal>

            {/* Right: audience visual with overlay */}
            <Reveal>
              <div className="cf-visual-wrap">
                <div className="cf-audience-visual">
                  <AudienceSceneArt/>
                </div>
                <div className="cf-visual-panel">
                  <div className="cf-visual-panel-ic">
                    <svg aria-hidden="true" width="22" height="22"><use href="#i-cal"/></svg>
                  </div>
                  <div>
                    <strong>Annual event</strong>
                    <p>
                      The conference brings together everyone involved in dementia care —
                      from clinical specialists to people living with the condition and their families.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── SPEAKERS ───────────────────────────────────── */}
      <section className="sec cf-speakers-sec" aria-labelledby="cf-sp-h">
        <div className="wrap">
          <div className="cf-speakers-wrap">
            <div className="cf-speakers-left">
              <Reveal>
                <p className="overline">Speakers</p>
                <h2 id="cf-sp-h">Conference speakers</h2>
                <div id="cf-speakers">
                  {cf.speakers && cf.speakers.length > 0 ? (
                    <div className="grid g3 mt-8">
                      {cf.speakers.map((s, i) => (
                        <Reveal as="div" key={i} className="card">
                          <h3>{s.name}</h3>
                          {s.role && <p className="muted">{s.role}</p>}
                        </Reveal>
                      ))}
                    </div>
                  ) : (
                    <p className="cf-speakers-tbc">
                      Speakers will be announced once confirmed.
                    </p>
                  )}
                </div>
              </Reveal>
            </div>
            <div className="cf-speakers-right" aria-hidden="true">
              <SpeakerPodiumArt/>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHO ATTENDS ────────────────────────────────── */}
      <section className="sec tint" aria-labelledby="cf-who-h">
        <div className="wrap">
          <Reveal className="sec-head">
            <p className="overline">Audience</p>
            <h2 id="cf-who-h">Who attends the conference</h2>
          </Reveal>
          <div className="grid g4">
            {AUDIENCE.map(({ icon, h, p }) => (
              <Reveal as="article" key={h} className="card cf-aud-card">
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

      {/* ── CTA ────────────────────────────────────────── */}
      <section className="cf-cta-sec" aria-labelledby="cf-cta-h">
        <div className="wrap">
          <Reveal>
            <div className="cf-cta-band">
              <div className="cf-cta-icon" aria-hidden="true">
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
              <div className="cf-cta-body">
                <h2 id="cf-cta-h">Register your interest in the conference</h2>
                <p>Be the first to hear when registrations open and speakers are announced.</p>
              </div>
              <div className="cf-cta-btns">
                <Button href="#register-conference" variant="aqua">
                  Register interest <Icon name="i-arrow" className="w-4 h-4"/>
                </Button>
                <Button href="#contact" variant="ghost">Contact us</Button>
              </div>
            </div>
          </Reveal>
        </div>
        {/* Decorative brain wave at bottom */}
        <div className="cf-cta-deco" aria-hidden="true">
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
            <path d="M0 60 Q360 20 720 60 Q1080 100 1440 60 L1440 120 L0 120Z"
                  fill="rgba(32,19,113,0.15)"/>
            <path d="M0 62 Q360 22 720 62 Q1080 102 1440 62"
                  fill="none" stroke="rgba(127,233,239,0.15)" strokeWidth="2"/>
          </svg>
          <svg className="cf-deco-brain" viewBox="0 0 200 160" fill="none">
            <ellipse cx="100" cy="80" rx="80" ry="68" fill="rgba(60,47,150,0.12)"/>
            <path d="M100 25 C72,25,48,42,46,62 C44,80,56,98,74,104 L100,107"
                  stroke="rgba(178,255,255,0.18)" strokeWidth="2.5" strokeLinecap="round"
                  fill="none"/>
            <path d="M100 25 C128,25,152,42,154,62 C156,80,144,98,126,104 L100,107"
                  stroke="rgba(178,255,255,0.18)" strokeWidth="2.5" strokeLinecap="round"
                  fill="none"/>
            <line x1="100" y1="25" x2="100" y2="107"
                  stroke="rgba(178,255,255,0.1)" strokeWidth="2" strokeDasharray="5 4"/>
            <circle cx="100" cy="25" r="6" fill="rgba(178,255,255,0.3)"/>
            <circle cx="56"  cy="62" r="4" fill="rgba(178,255,255,0.2)"/>
            <circle cx="144" cy="62" r="4" fill="rgba(178,255,255,0.2)"/>
          </svg>
        </div>
      </section>
    </>
  );
}
