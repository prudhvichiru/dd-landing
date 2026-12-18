export function NursesOTsPage() {
  return (
    <>
      {/* ── HERO ── */}
      <section
        className="phero phero-nurses-ots"
        style={{
          backgroundImage: `linear-gradient(to right, var(--navy) 44%, rgb(20 10 80/.72) 58%, rgb(20 10 80/.05) 100%), url(/nurses-hero.jpg)`,
          backgroundSize: 'cover',
          backgroundPosition: '60% center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <svg className="rays" aria-hidden="true"><use href="#i-rays" /></svg>
        <div className="wrap" style={{ position: 'relative', zIndex: 2 }}>
          <div className="phero-content-left">
            <p className="crumb">
              <a href="#home">Home</a> · <a href="#nurses-ots">Who We Support</a> · Nurses &amp; Occupational Therapists
            </p>
            <p className="phero-tag">
              <svg style={{ width: 15, height: 15, verticalAlign: 'middle', marginRight: 7 }} aria-hidden="true"><use href="#i-team" /></svg>
              Nurses &amp; Occupational Therapists
            </p>
            <h1>
              Join a multidisciplinary{' '}
              <span style={{ color: 'var(--aqua)' }}>dementia care service.</span>
            </h1>
            <p className="lead">
              Connect your allied health expertise with a clinical team working toward better outcomes in dementia assessment and ongoing care.
            </p>
            <div className="btns" style={{ marginTop: 32 }}>
              <a className="btn btn-aqua" href="#register-nurse">
                Join our team <svg aria-hidden="true"><use href="#i-arrow" /></svg>
              </a>
              <a className="btn btn-ghost" href="#not-how">
                <svg style={{ width: 18, height: 18, flexShrink: 0 }} viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.8"/>
                  <path d="M10 8.5l5 3.5-5 3.5V8.5z" fill="currentColor"/>
                </svg>
                How It Works
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── YOUR ROLE ── */}
      <section className="sec">
        <div className="wrap">
          <div className="nh-why">
            <div className="nh-why-left reveal">
              <p className="overline">Your role</p>
              <h2>Allied health expertise at the centre of care.</h2>
              <p style={{ marginTop: 12, color: 'var(--ink-2)', fontSize: 16, lineHeight: 1.65 }}>
                Nurses and occupational therapists are essential to quality dementia care. We put your expertise where it makes the most difference — with coordination and technology backing you up.
              </p>
            </div>
            <div className="nh-benefits">
              <div className="nh-benefit reveal">
                <div className="nh-benefit-ic">
                  <svg aria-hidden="true"><use href="#i-team" /></svg>
                </div>
                <div>
                  <h3>Collaborative care</h3>
                  <p>Work alongside GPs, geriatricians and specialist teams.</p>
                </div>
              </div>
              <div className="nh-benefit reveal">
                <div className="nh-benefit-ic">
                  <svg aria-hidden="true"><use href="#i-net" /></svg>
                </div>
                <div>
                  <h3>Smarter workflows</h3>
                  <p>Technology-enabled tools to streamline assessment and care.</p>
                </div>
              </div>
              <div className="nh-benefit reveal">
                <div className="nh-benefit-ic">
                  <svg aria-hidden="true"><use href="#i-steth" /></svg>
                </div>
                <div>
                  <h3>Shape the service</h3>
                  <p>Contribute your clinical expertise to co-design and improvement.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="sec tint" id="not-how">
        <div className="wrap">
          <div className="not-how-wrap reveal">
            <div className="not-how">
              {/* Left — heading */}
              <div className="not-how-left">
                <p className="overline">How it works</p>
                <h2>Your expertise, powered by team-based care.</h2>
                <p>We handle the coordination overhead so your time goes to patient care.</p>
              </div>
              {/* Centre — team photo */}
              <div className="not-how-img">
                <img
                  src="/nurses-ots-teamwork.png"
                  alt="Nurse, occupational therapist, doctor and care team collaborating at a laptop"
                />
              </div>
              {/* Right — numbered steps */}
              <div className="not-how-steps">
                <div className="not-how-step">
                  <span className="not-step-num">01</span>
                  <div>
                    <h3>Multidisciplinary team model</h3>
                    <p>Work in a coordinated team with structured handoffs and clear documentation.</p>
                  </div>
                </div>
                <div className="not-how-step">
                  <span className="not-step-num">02</span>
                  <div>
                    <h3>Functional and cognitive assessment</h3>
                    <p>OTs contribute functional assessments, and nurses support care coordination and ongoing monitoring.</p>
                  </div>
                </div>
                <div className="not-how-step">
                  <span className="not-step-num">03</span>
                  <div>
                    <h3>Co-design and development input</h3>
                    <p>Help shape and improve the platform and care pathways with real clinical experience.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── THE IMPACT ── */}
      <section className="sec">
        <div className="wrap">
          <div className="sec-head reveal" style={{ maxWidth: '100%', textAlign: 'center', marginInline: 'auto' }}>
            <p className="overline overline-ruled">The impact</p>
            <h2>Better care, for patients and professionals.</h2>
          </div>
          <div className="not-impact-grid">
            <div className="not-impact-card reveal">
              <div className="icon"><svg aria-hidden="true"><use href="#i-net" /></svg></div>
              <h3>More connected care</h3>
              <p>A coordinated approach across the care team.</p>
            </div>
            <div className="not-impact-card reveal">
              <div className="icon"><svg aria-hidden="true"><use href="#i-chat" /></svg></div>
              <h3>Time for what matters</h3>
              <p>Less administration, more time with patients.</p>
            </div>
            <div className="not-impact-card reveal">
              <div className="icon"><svg aria-hidden="true"><use href="#i-steth" /></svg></div>
              <h3>Meaningful contribution</h3>
              <p>Bring your expertise to patient outcomes and service design.</p>
            </div>
            <div className="not-impact-card reveal">
              <div className="icon"><svg aria-hidden="true"><use href="#i-team" /></svg></div>
              <h3>Flexible delivery</h3>
              <p>Support patients in person or via telehealth.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── JOIN OUR TEAM CTA ── */}
      <section className="sec dark">
        <div className="wrap">
          <div className="not-cta-inner">
            <div className="not-cta-ic" aria-hidden="true">
              <svg aria-hidden="true"><use href="#i-team" /></svg>
            </div>
            <div className="not-cta-text">
              <p className="overline-light">Join our team</p>
              <h2>Register your interest to join the Dementia Diagnostics allied health network when it launches in your area.</h2>
            </div>
            <div className="pats-cta-btns">
              <a className="btn btn-aqua" href="#register-nurse">
                Join our team <svg aria-hidden="true"><use href="#i-arrow" /></svg>
              </a>
              <a className="btn btn-ghost" href="#contact">Talk to our team</a>
            </div>
          </div>
        </div>
      </section>

      {/* ── PAGE NAV ── */}
      <nav className="page-nav" aria-label="Who we support">
        <div className="wrap">
          <a className="pn-card" href="#patients">
            <span className="pn-label">Who we support</span>
            <h3>Patients &amp; Families <svg aria-hidden="true"><use href="#i-arrow" /></svg></h3>
            <p>Clearer answers and coordinated care for people living with dementia and their families.</p>
          </a>
          <a className="pn-card" href="#clinicians">
            <span className="pn-label">Who we support</span>
            <h3>GPs &amp; Geriatricians <svg aria-hidden="true"><use href="#i-arrow" /></svg></h3>
            <p>Flexible, technology-enabled clinical work for referring and specialist clinicians.</p>
          </a>
        </div>
      </nav>
    </>
  );
}
