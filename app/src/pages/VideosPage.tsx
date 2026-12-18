import { useState } from 'react';
import { CTABand } from '@/components/sections/CTABand';
import { Reveal } from '@/components/common/Reveal';
import { site } from '@/config/site.config';
import type { Video } from '@/types';

/* ── Conference hero illustration ───────────────────── */
function ConferenceHeroArt() {
  return (
    <svg viewBox="0 0 480 320" fill="none" xmlns="http://www.w3.org/2000/svg"
         aria-hidden="true" style={{ width: '100%', height: 'auto', maxWidth: 480 }}>
      <defs>
        <radialGradient id="vhg1" cx="50%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#3c2f96" stopOpacity="0.7"/>
          <stop offset="100%" stopColor="#201371" stopOpacity="0"/>
        </radialGradient>
        <linearGradient id="vhg2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(178,255,255,0.12)"/>
          <stop offset="100%" stopColor="rgba(178,255,255,0.02)"/>
        </linearGradient>
        <clipPath id="vhClip">
          <rect x="60" y="20" width="360" height="280" rx="20"/>
        </clipPath>
      </defs>

      {/* Stage backdrop */}
      <rect x="60" y="20" width="360" height="280" rx="20"
            fill="rgba(32,19,113,0.55)" stroke="rgba(178,255,255,0.18)" strokeWidth="1.5"/>
      <ellipse cx="240" cy="160" rx="200" ry="150" fill="url(#vhg1)"/>

      {/* Projection screen */}
      <rect x="130" y="40" width="220" height="130" rx="8"
            fill="rgba(20,10,60,0.75)" stroke="rgba(178,255,255,0.3)" strokeWidth="1.5"/>
      {/* Screen content — brain + logo hint */}
      <ellipse cx="240" cy="105" rx="55" ry="45" fill="rgba(60,47,150,0.5)"/>
      <path d="M240 68 C218 68,198 80,196 97 C193 112,204 128,220 133 L240 136 L260 133 C276 128,287 112,284 97 C282 80,262 68,240 68Z"
            fill="none" stroke="rgba(178,255,255,0.6)" strokeWidth="2"/>
      <line x1="240" y1="68" x2="240" y2="136"
            stroke="rgba(178,255,255,0.25)" strokeWidth="1.5" strokeDasharray="4 3"/>
      <circle cx="240" cy="68" r="4" fill="#b2ffff" opacity="0.9"/>
      <circle cx="210" cy="97" r="3" fill="#b2ffff" opacity="0.6"/>
      <circle cx="270" cy="97" r="3" fill="#b2ffff" opacity="0.6"/>
      <line x1="240" y1="68" x2="210" y2="97" stroke="rgba(178,255,255,0.3)" strokeWidth="1.2"/>
      <line x1="240" y1="68" x2="270" y2="97" stroke="rgba(178,255,255,0.3)" strokeWidth="1.2"/>
      {/* Screen label bar */}
      <rect x="130" y="162" width="220" height="2" rx="1" fill="rgba(178,255,255,0.15)"/>

      {/* Podium */}
      <rect x="204" y="175" width="72" height="52" rx="6"
            fill="rgba(44,31,140,0.8)" stroke="rgba(178,255,255,0.3)" strokeWidth="1.5"/>
      <rect x="216" y="185" width="48" height="28" rx="4"
            fill="rgba(20,10,60,0.6)" stroke="rgba(178,255,255,0.15)" strokeWidth="1"/>
      {/* Speaker figure */}
      <circle cx="240" cy="168" r="10" fill="rgba(60,47,150,0.9)" stroke="rgba(178,255,255,0.4)" strokeWidth="1.5"/>
      <path d="M228 193 Q228 183,240 183 Q252 183,252 193"
            fill="rgba(44,31,140,0.9)" stroke="rgba(178,255,255,0.3)" strokeWidth="1.2"/>
      {/* Microphone */}
      <line x1="240" y1="188" x2="240" y2="178"
            stroke="rgba(178,255,255,0.5)" strokeWidth="1.5"/>
      <circle cx="240" cy="176" r="3" fill="rgba(178,255,255,0.7)"/>

      {/* Audience rows */}
      {/* Row 1 */}
      {[90,130,170,210,250,290,330,370].map((x,i) => (
        <g key={i} transform={`translate(${x},230)`}>
          <circle cx="0" cy="0" r="9" fill="rgba(44,31,140,0.7)" stroke="rgba(178,255,255,0.2)" strokeWidth="1"/>
          <path d="M-7 14 Q-7 7,0 7 Q7 7,7 14" fill="rgba(32,19,113,0.6)" stroke="rgba(178,255,255,0.15)" strokeWidth="1"/>
        </g>
      ))}
      {/* Row 2 */}
      {[70,110,150,190,230,270,310,350,390].map((x,i) => (
        <g key={i} transform={`translate(${x},265)`}>
          <circle cx="0" cy="0" r="9" fill="rgba(32,19,113,0.6)" stroke="rgba(178,255,255,0.15)" strokeWidth="1"/>
          <path d="M-7 14 Q-7 7,0 7 Q7 7,7 14" fill="rgba(20,10,60,0.5)" stroke="rgba(178,255,255,0.1)" strokeWidth="1"/>
        </g>
      ))}

      {/* Glow overlay */}
      <rect x="60" y="20" width="360" height="280" rx="20" fill="url(#vhg2)"/>
    </svg>
  );
}

/* ── Category definitions ───────────────────────────── */
type Category = 'all' | 'keynote' | 'clinicians' | 'researchers' | 'panel';

const CATEGORIES: { key: Category; label: string }[] = [
  { key: 'all',         label: 'All Sessions' },
  { key: 'clinicians',  label: 'Clinician Talks' },
  { key: 'researchers', label: 'Research Presentations' },
  { key: 'keynote',     label: 'Keynote Speakers' },
  { key: 'panel',       label: 'Panel Discussions' },
];

const CAT_LABEL: Record<string, string> = {
  keynote:     'Keynote Speaker',
  clinicians:  'Clinician Talk',
  researchers: 'Research Presentation',
  panel:       'Panel Discussion',
};

/* ── Mock data (shown when site.videos is empty) ─────── */
interface MockVideo { title: string; speaker: string; category: Category; duration: string; }

const MOCK_VIDEOS: MockVideo[] = [
  { title: 'The next decade in dementia care',              speaker: 'Prof. Andrew Miller',  category: 'keynote',     duration: '24:18' },
  { title: 'Improving the diagnostic pathway',              speaker: 'Dr. Helen Richards',   category: 'clinicians',  duration: '17:06' },
  { title: 'Emerging evidence in dementia diagnosis',       speaker: 'Dr. Liam Carter',      category: 'researchers', duration: '15:32' },
  { title: 'A multidisciplinary approach to dementia care', speaker: 'Conference panel',     category: 'panel',       duration: '28:45' },
  { title: 'Supporting patients and families after diagnosis', speaker: 'Dr. Rachel Nguyen', category: 'clinicians',  duration: '19:27' },
  { title: 'Tools and technology in dementia assessment',   speaker: 'Dr. Michael Clarke',   category: 'researchers', duration: '12:09' },
];

/* ── Thumbnail placeholder colours per category ───────── */
const THUMB_STYLE: Record<string, string> = {
  keynote:     'linear-gradient(135deg,#2c1f8c 0%,#3c2f96 60%,rgba(60,47,150,.6) 100%)',
  clinicians:  'linear-gradient(135deg,#201371 0%,#2c1f8c 60%,rgba(44,31,140,.7) 100%)',
  researchers: 'linear-gradient(135deg,#1a0f60 0%,#2c1f8c 60%,rgba(60,47,150,.5) 100%)',
  panel:       'linear-gradient(135deg,#2c1f8c 0%,#201371 60%,rgba(32,19,113,.8) 100%)',
};

/* ── Thumbnail SVG icons ─────────────────────────────── */
function ThumbIcon({ category }: { category: string }) {
  if (category === 'keynote') return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" style={{width:52,height:52,opacity:.5}}>
      <circle cx="32" cy="22" r="12" stroke="rgba(178,255,255,.8)" strokeWidth="2"/>
      <path d="M16 52 Q16 38,32 38 Q48 38,48 52" stroke="rgba(178,255,255,.8)" strokeWidth="2"/>
      <rect x="26" y="44" width="12" height="8" rx="2" stroke="rgba(178,255,255,.5)" strokeWidth="1.5"/>
    </svg>
  );
  if (category === 'panel') return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" style={{width:52,height:52,opacity:.5}}>
      {[14,32,50].map((x,i) => (
        <g key={i}>
          <circle cx={x} cy="20" r="8" stroke="rgba(178,255,255,.8)" strokeWidth="1.8"/>
          <path d={`M${x-8} 44 Q${x-8} 34,${x} 34 Q${x+8} 34,${x+8} 44`} stroke="rgba(178,255,255,.6)" strokeWidth="1.5"/>
        </g>
      ))}
    </svg>
  );
  if (category === 'researchers') return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" style={{width:52,height:52,opacity:.5}}>
      <path d="M32 10 C20 10,10 18,10 28 C10 37,18 46,28 48 L32 50 L36 48 C46 46,54 37,54 28 C54 18,44 10,32 10Z"
            stroke="rgba(178,255,255,.8)" strokeWidth="2"/>
      <line x1="32" y1="10" x2="32" y2="50" stroke="rgba(178,255,255,.4)" strokeWidth="1.5" strokeDasharray="4 3"/>
      <circle cx="32" cy="10" r="3" fill="rgba(178,255,255,.8)"/>
    </svg>
  );
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" style={{width:52,height:52,opacity:.5}}>
      <rect x="10" y="14" width="44" height="32" rx="4" stroke="rgba(178,255,255,.8)" strokeWidth="2"/>
      <line x1="10" y1="22" x2="54" y2="22" stroke="rgba(178,255,255,.5)" strokeWidth="1.5"/>
      <line x1="20" y1="30" x2="44" y2="30" stroke="rgba(178,255,255,.4)" strokeWidth="1.5"/>
      <line x1="20" y1="37" x2="38" y2="37" stroke="rgba(178,255,255,.3)" strokeWidth="1.5"/>
    </svg>
  );
}

/* ── Mock video card ─────────────────────────────────── */
function MockCard({ v }: { v: MockVideo }) {
  return (
    <article className="card vid-card">
      <div className="vid-thumb" style={{ background: THUMB_STYLE[v.category] ?? THUMB_STYLE.clinicians }}>
        <div className="vid-ph">
          <ThumbIcon category={v.category} />
        </div>
        <div className="vid-play" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l10.5-6.5z"/></svg>
        </div>
        <span className="vid-dur-badge">{v.duration}</span>
      </div>
      <div className="vid-body">
        <p className="vid-cat">{CAT_LABEL[v.category] ?? v.category}</p>
        <h3 className="vid-title">{v.title}</h3>
        <p className="vid-speaker">{v.speaker}</p>
      </div>
    </article>
  );
}

/* ── Real video card ─────────────────────────────────── */
function RealCard({ v }: { v: Video }) {
  const href = v.embed ?? v.src ?? null;
  const perspective = v.perspective ?? '';
  return (
    <article className="card vid-card">
      <a
        className="vid-thumb"
        href={href ?? undefined}
        target={href ? '_blank' : undefined}
        rel={href ? 'noopener noreferrer' : undefined}
        tabIndex={href ? 0 : -1}
        style={{ cursor: href ? 'pointer' : 'default', background: THUMB_STYLE[perspective] ?? THUMB_STYLE.clinicians }}
        aria-label={href ? `Play ${v.title}` : v.title}
      >
        {v.thumbnailUrl
          ? <img src={v.thumbnailUrl} alt="" loading="lazy" />
          : <div className="vid-ph"><ThumbIcon category={perspective} /></div>
        }
        {href && (
          <div className="vid-play" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l10.5-6.5z"/></svg>
          </div>
        )}
        {v.duration && <span className="vid-dur-badge">{v.duration}</span>}
      </a>
      <div className="vid-body">
        {v.perspective && <p className="vid-cat">{CAT_LABEL[v.perspective] ?? v.perspective}</p>}
        <h3 className="vid-title">{v.title}</h3>
        {v.speaker && <p className="vid-speaker">{v.speaker}{v.role ? ` · ${v.role}` : ''}</p>}
      </div>
    </article>
  );
}

/* ══════════════════════════════════════════════════════
   PAGE
══════════════════════════════════════════════════════ */
export function VideosPage() {
  const realVideos = site.videos ?? [];
  const isMock = realVideos.length === 0;
  const [activeTab, setActiveTab] = useState<Category>('all');

  /* Which tabs have data */
  const activeCats = isMock
    ? new Set(MOCK_VIDEOS.map(v => v.category))
    : new Set(realVideos.map(v => v.perspective));
  const visibleTabs = CATEGORIES.filter(c => c.key === 'all' || activeCats.has(c.key as never));

  /* Filtered list */
  const filteredMock = activeTab === 'all' ? MOCK_VIDEOS : MOCK_VIDEOS.filter(v => v.category === activeTab);
  const filteredReal = activeTab === 'all' ? realVideos : realVideos.filter(v => v.perspective === activeTab);

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="vid-hero">
        <div className="wrap vid-hero-wrap">
          <Reveal className="vid-hero-text">
            <p className="phero-tag">
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" style={{marginRight:6,verticalAlign:'middle'}}>
                <rect x="3" y="6" width="13" height="12" rx="2" stroke="currentColor" strokeWidth="2"/>
                <path d="m16 10 5-3v10l-5-3z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
              </svg>
              Conference Videos
            </p>
            <h1>Conference Videos</h1>
            <p className="lead">
              Explore recorded presentations, expert discussions and key insights
              from the Dementia Diagnostics conference.
            </p>
          </Reveal>
          <div className="vid-hero-art" aria-hidden="true">
            <ConferenceHeroArt />
          </div>
        </div>
      </section>

      {/* ── SESSIONS ─────────────────────────────────────── */}
      <section className="sec" aria-labelledby="vid-h">
        <div className="wrap">
          <Reveal className="sec-head">
            <p className="overline">Conference Sessions</p>
            <h2 id="vid-h">Insights from our conference</h2>
          </Reveal>

          {/* Filter tabs */}
          <div className="vid-tabs" role="tablist" aria-label="Filter by session type">
            {visibleTabs.map(tab => (
              <button
                key={tab.key}
                role="tab"
                aria-selected={activeTab === tab.key}
                className={`vid-tab${activeTab === tab.key ? ' is-active' : ''}`}
                onClick={() => setActiveTab(tab.key as Category)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          {isMock ? (
            <div className="grid g3">
              {filteredMock.map((v, i) => (
                <Reveal key={i}><MockCard v={v} /></Reveal>
              ))}
            </div>
          ) : filteredReal.length > 0 ? (
            <div className="grid g3">
              {filteredReal.map((v, i) => (
                <Reveal key={i}><RealCard v={v} /></Reveal>
              ))}
            </div>
          ) : (
            <Reveal>
              <div className="vid-empty">
                <div className="vid-empty-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <rect x="3" y="6" width="13" height="12" rx="2" stroke="currentColor" strokeWidth="1.9"/>
                    <path d="m16 10 5-3v10l-5-3z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3>Conference recordings coming soon</h3>
                <p>Recordings from our conference will be available here once they are ready to share.</p>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────── */}
      <CTABand
        title="Stay connected with future conferences"
        body="Register your interest to receive updates about upcoming conferences, speakers and newly available recordings."
        primaryLabel="Register Your Interest"
        primaryHref="#register-conference"
      />
    </>
  );
}
