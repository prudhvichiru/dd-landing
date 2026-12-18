import { Reveal } from '@/components/common/Reveal';
import { Button } from '@/components/common/Button';
import { Icon } from '@/components/common/Icon';
import { useState } from 'react';

export function HomePage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      {/* ── HERO ── */}
      <section className="hero-v2" aria-label="Homepage hero">
        <div
          className="hero-v2-bg"
          style={{ backgroundImage: 'url(/home-hero.png)' }}
        />
        <div className="hero-v2-gradient" />
        <div className="wrap">
          <div className="hero-v2-content">
            <span className="hero-tagline">A Virtual Memory Clinic for Regional Australia</span>
            <h1>
              Something has changed.<br />
              You don't have to work<br />
              <span style={{ color: 'var(--aqua)' }}>it out alone.</span>
            </h1>
            <p className="lead">
              A specialist memory assessment from home, without the long drive or the long wait.
            </p>
            <div className="btns">
              <Button href="#contact" variant="aqua">
                Talk to us <Icon name="i-arrow" className="w-4 h-4" />
              </Button>
              <Button href="#hiw" variant="ghost">
                <svg aria-hidden="true" style={{ width: 18, height: 18, flexShrink: 0 }} viewBox="0 0 20 20" fill="currentColor">
                  <circle cx="10" cy="10" r="9" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  <polygon points="8,6.5 14,10 8,13.5" fill="currentColor" />
                </svg>
                How it works
              </Button>
            </div>
          </div>
        </div>
        {/* Wave bottom edge */}
        <div className="hero-v2-wave" aria-hidden="true">
          <svg viewBox="0 0 1440 56" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ height: 56 }}>
            <path d="M0,32 C360,56 1080,0 1440,32 L1440,56 L0,56 Z" fill="var(--bg)" />
          </svg>
        </div>
      </section>

      {/* ── DOES ANY OF THIS SOUND FAMILIAR? ── */}
      <section className="sec-familiar" aria-labelledby="familiar-h">
        <div className="wrap">
          <div className="familiar-outer">
            <Reveal className="familiar-left">
              <h2 id="familiar-h">Does any of this sound familiar?</h2>
              <div className="familiar-accent" aria-hidden="true" />
            </Reveal>
            <div className="familiar-divider" aria-hidden="true" />
            <Reveal className="familiar-cards">
              <div className="familiar-card">
                <div className="familiar-card-ic" aria-hidden="true">
                  <svg aria-hidden="true"><use href="#i-brain" /></svg>
                </div>
                <p>More forgetful than usual</p>
              </div>
              <div className="familiar-card">
                <div className="familiar-card-ic" aria-hidden="true">
                  <svg aria-hidden="true"><use href="#i-cal" /></svg>
                </div>
                <p>Finding everyday tasks a bit harder</p>
              </div>
              <div className="familiar-card">
                <div className="familiar-card-ic" aria-hidden="true">
                  <svg aria-hidden="true"><use href="#i-family" /></svg>
                </div>
                <p>Family or friends have noticed a change</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── THE HARDEST PART IS USUALLY THE WAITING ── */}
      <section className="sec-waiting" aria-labelledby="waiting-h">
        <div className="wrap">
          <div className="waiting-outer">
            <Reveal className="waiting-text">
              <h2 id="waiting-h">
                The hardest part is usually <span>the waiting.</span>
              </h2>
              <p className="lead">
                Many people face long delays, limited specialist access and a lot to coordinate on their own.
              </p>
            </Reveal>
            <div className="waiting-divider" aria-hidden="true" />
            <Reveal className="stat-cards">
              <div className="stat-card">
                <p className="stat-num">~3 years</p>
                <p className="stat-desc">The average wait for a specialist memory assessment in Australia.</p>
              </div>
              <div className="stat-card">
                <p className="stat-num">1 in 3</p>
                <p className="stat-desc">People aged 65+ are concerned about their memory.</p>
              </div>
              <div className="stat-card">
                <p className="stat-num">14 of 18</p>
                <p className="stat-desc">Queensland regions have limited access to a memory clinic.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="sec-hiw" id="hiw" aria-labelledby="hiw-h">
        <div className="wrap">
          <Reveal>
            <div className="sec-head" style={{ textAlign: 'center', margin: '0 auto' }}>
              <p className="overline-ruled">
                <span>HOW IT WORKS</span>
              </p>
              <h2 id="hiw-h">A clear, supported process from concern to a plan.</h2>
            </div>
          </Reveal>
          <div className="hiw-cards">
            {[
              {
                n: '01',
                title: "You tell us what you've noticed",
                body: 'A friendly nurse has a first conversation by phone or video.',
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                ),
              },
              {
                n: '02',
                title: 'We gather the background',
                body: 'We collect key information (with your consent) from you, your family and your GP.',
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12h6M9 16h4"/>
                  </svg>
                ),
              },
              {
                n: '03',
                title: 'You see a specialist from home',
                body: 'A video consultation with a geriatrician when available (planned to begin mid-2027).',
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
                  </svg>
                ),
              },
              {
                n: '04',
                title: 'You get a plan and so does your GP',
                body: 'A clear, plain-language assessment and care plan shared with your GP.',
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>
                  </svg>
                ),
              },
            ].map((step, i) => (
              <>
                <Reveal key={step.n} className="hiw-card">
                  <div className="hiw-card-num" aria-hidden="true">{step.n}</div>
                  <div className="icon" aria-hidden="true" style={{ marginBottom: 16 }}>
                    {step.icon}
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </Reveal>
                {i < 3 && (
                  <div key={`arrow-${i}`} className="hiw-arrow-col" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </div>
                )}
              </>
            ))}
          </div>
        </div>
      </section>

      {/* ── VIDEO CONSULTATIONS ── */}
      <section className="sec-video" aria-labelledby="video-h">
        <div className="wrap">
          <div className="video-wrap">
            <Reveal>
              <div className="video-img">
                <img
                  src="/nursing-impact.jpg"
                  alt="An elderly man talking with a female healthcare professional"
                  loading="lazy"
                />
              </div>
            </Reveal>
            <Reveal>
              <div className="video-card">
                <div className="video-card-ic" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
                  </svg>
                </div>
                <h2 id="video-h">Coming soon: video consultations from mid-2027</h2>
                <p>
                  We are preparing to start specialist video consultations in mid-2027, beginning with the{' '}
                  <strong>Gold Coast and South Brisbane.</strong>
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── WHO WE SUPPORT ── */}
      <section className="sec-support-home" aria-labelledby="support-h">
        <div className="wrap">
          <Reveal>
            <div className="sec-head" style={{ textAlign: 'center', margin: '0 auto clamp(28px,3.5vw,48px)' }}>
              <h2 id="support-h" style={{ marginBottom: 0 }}>Who we support</h2>
            </div>
          </Reveal>
          <div className="support-cards">
            <Reveal as="article" className="support-card">
              <div className="sc-ic" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
              </div>
              <h3>For families &amp; carers</h3>
              <p>
                Practical support, clear explanations and a coordinated plan — so you're not navigating this on your own.
              </p>
              <a href="#patients" className="sc-link">
                Support for families &amp; carers
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
            </Reveal>
            <Reveal as="article" className="support-card">
              <div className="sc-ic" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
                </svg>
              </div>
              <h3>For GPs</h3>
              <p>
                A structured, specialist-supported pathway that keeps you informed at each step and returns a clear plan for ongoing care.
              </p>
              <a href="#clinicians" className="sc-link">
                Information for GPs
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── START A CONVERSATION ── */}
      <section className="sec-enquiry" id="contact" aria-labelledby="enquiry-h">
        <div className="wrap">
          <div className="enquiry-wrap">
            <Reveal className="enquiry-text">
              <p className="overline-light">Start a conversation</p>
              <h2 id="enquiry-h">Get in touch about a memory assessment.</h2>
              <p className="lead">
                If you're concerned about memory changes in yourself or someone you care about, our team will talk you
                through what's involved and what to expect.
              </p>
            </Reveal>

            <Reveal>
              {submitted ? (
                <div
                  style={{
                    background: 'rgb(178 255 255/.1)',
                    border: '1.5px solid rgb(178 255 255/.35)',
                    borderRadius: 16,
                    padding: '36px 32px',
                    color: '#fff',
                    textAlign: 'center',
                  }}
                >
                  <svg aria-hidden="true" style={{ width: 48, height: 48, margin: '0 auto 16px', display: 'block', color: 'var(--aqua)' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
                  </svg>
                  <h3 style={{ color: '#fff', marginBottom: 8 }}>Thanks, we'll be in touch!</h3>
                  <p style={{ color: 'rgb(215 213 248/.85)', margin: 0 }}>
                    We've received your enquiry and will respond as soon as possible.
                  </p>
                </div>
              ) : (
                <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
                  <div className="enquiry-row">
                    <div>
                      <label htmlFor="eq-name" className="sr">Your name *</label>
                      <input
                        id="eq-name"
                        type="text"
                        placeholder="Your name *"
                        required
                        value={name}
                        onChange={e => setName(e.target.value)}
                        autoComplete="name"
                      />
                    </div>
                    <div>
                      <label htmlFor="eq-phone" className="sr">Phone number *</label>
                      <input
                        id="eq-phone"
                        type="tel"
                        placeholder="Phone number *"
                        required
                        value={phone}
                        onChange={e => setPhone(e.target.value)}
                        autoComplete="tel"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="eq-msg" className="sr">How can we help? (optional)</label>
                    <textarea
                      id="eq-msg"
                      placeholder="How can we help? (optional)"
                      rows={3}
                      value={message}
                      onChange={e => setMessage(e.target.value)}
                    />
                  </div>
                  <div>
                    <Button type="submit" variant="aqua">
                      Send enquiry <Icon name="i-arrow" className="w-4 h-4" />
                    </Button>
                  </div>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
