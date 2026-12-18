export function PatientsPage() {
  return (
    <>
      {/* ── HERO ── */}
      <section
        className="phero phero-patients"
        style={{
          backgroundImage: `linear-gradient(to right, var(--navy) 44%, rgb(20 10 80/.78) 60%, rgb(20 10 80/.08) 100%), url(/team-hero.png)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center right',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <svg className="rays" aria-hidden="true"><use href="#i-rays" /></svg>
        <div className="wrap" style={{ position: 'relative', zIndex: 2 }}>
          <div className="phero-content-left">
            <p className="crumb">
              <a href="#home">Home</a> · <a href="#patients">Who We Support</a> · Patients &amp; Families
            </p>
            <p className="phero-tag">
              <svg style={{ width: 15, height: 15, verticalAlign: 'middle', marginRight: 7 }} aria-hidden="true"><use href="#i-family" /></svg>
              Patients &amp; Families
            </p>
            <h1>
              A more supported path to understanding{' '}
              <span style={{ color: 'var(--aqua)' }}>memory changes.</span>
            </h1>
            <p className="lead">
              When memory changes raise questions, knowing where to turn matters. We bring assessment, specialist expertise and coordinated care together to help you and your family understand the next steps.
            </p>
            <div className="btns" style={{ marginTop: 32 }}>
              <a className="btn btn-aqua" href="#sec-support-options">
                Explore Your Options <svg aria-hidden="true"><use href="#i-arrow" /></svg>
              </a>
              <a className="btn btn-ghost" href="#about-team">
                <svg style={{ width: 18, height: 18, flexShrink: 0 }} viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.8"/>
                  <path d="M10 8.5l5 3.5-5 3.5V8.5z" fill="currentColor"/>
                </svg>
                Meet Our Support Team
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW WE SUPPORT YOU ── */}
      <section className="sec" id="sec-support-options">
        <div className="wrap">
          <div className="pats-support">
            <div className="pats-support-text reveal">
              <p className="overline">How we support you</p>
              <h2>Helping you find clarity at every stage.</h2>
              <p className="lead">
                Memory changes can bring uncertainty for individuals and families. We help make the assessment process easier to understand, bringing the right people together and keeping your care journey connected.
              </p>
            </div>
            <ul className="ticks reveal">
              <li>Access to cognitive screening and assessment</li>
              <li>Coordinated referrals and specialist appointments</li>
              <li>Clear communication between GPs and specialists</li>
              <li>Guidance following assessment and diagnosis</li>
              <li>Ongoing coordination for families and carers</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ── YOUR CARE JOURNEY ── */}
      <section className="sec tint">
        <div className="wrap">
          <div className="sec-head reveal" style={{ maxWidth: '100%', textAlign: 'center', marginInline: 'auto' }}>
            <p className="overline overline-ruled">Your care journey</p>
            <h2>Three steps towards clearer answers.</h2>
            <p className="lead" style={{ marginInline: 'auto' }}>
              We help connect the different stages of assessment and care, so you know what to expect next.
            </p>
          </div>
          <div className="pats-journey">
            <article className="pats-step reveal">
              <div className="icon">
                <svg aria-hidden="true"><use href="#i-steth" /></svg>
              </div>
              <span className="pats-step-num">01.</span>
              <h3>Start with your GP</h3>
              <p>Talk to your GP about memory or cognitive concerns. They can discuss the appropriate referral pathway with you.</p>
            </article>
            <div className="pats-arrow" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6"/>
              </svg>
            </div>
            <article className="pats-step reveal">
              <div className="icon">
                <svg aria-hidden="true"><use href="#i-net" /></svg>
              </div>
              <span className="pats-step-num">02.</span>
              <h3>Get the right assessment</h3>
              <p>Connect with relevant specialists for a coordinated assessment and a clearer understanding of your needs.</p>
            </article>
            <div className="pats-arrow" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6"/>
              </svg>
            </div>
            <article className="pats-step reveal">
              <div className="icon">
                <svg aria-hidden="true"><use href="#i-chat" /></svg>
              </div>
              <span className="pats-step-num">03.</span>
              <h3>Plan what comes next</h3>
              <p>Understand your next steps with coordinated care, clearer communication and support for your family.</p>
            </article>
          </div>
        </div>
      </section>

      {/* ── WHO WE SUPPORT ── */}
      <section className="sec">
        <div className="wrap">
          <div className="sec-head reveal" style={{ maxWidth: '100%', textAlign: 'center', marginInline: 'auto' }}>
            <p className="overline overline-ruled">Who we support</p>
            <h2>Care that considers everyone.</h2>
            <p className="lead" style={{ marginInline: 'auto' }}>
              A connected approach that recognises the needs of individuals, families and those providing care.
            </p>
          </div>
          <div className="pats-audience">
            <div className="pats-aud-card reveal">
              <div className="pats-aud-icon">
                <svg aria-hidden="true"><use href="#i-family" /></svg>
              </div>
              <div className="pats-aud-body">
                <h3>Individuals</h3>
                <p>Understand changes in memory and thinking, explore assessments and learn about available support.</p>
              </div>
            </div>
            <div className="pats-aud-card reveal">
              <div className="pats-aud-icon">
                <svg aria-hidden="true"><use href="#i-team" /></svg>
              </div>
              <div className="pats-aud-body">
                <h3>Families</h3>
                <p>Find information, understand the care journey and feel more prepared for important decisions.</p>
              </div>
            </div>
            <div className="pats-aud-card reveal">
              <div className="pats-aud-icon">
                <svg aria-hidden="true"><use href="#i-chat" /></svg>
              </div>
              <div className="pats-aud-body">
                <h3>Carers</h3>
                <p>Access guidance and stay informed while supporting someone through their care journey.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="sec dark">
        <div className="wrap">
          <div className="pats-cta-row">
            <div className="pats-cta-text">
              <p className="overline-light">Take the next step</p>
              <h2>Let's make the next step easier to understand.</h2>
              <p>Register your interest to hear more about Dementia Diagnostics services in your area.</p>
            </div>
            <div className="pats-cta-btns">
              <a className="btn btn-aqua" href="#register-patient">
                Register Your Interest <svg aria-hidden="true"><use href="#i-arrow" /></svg>
              </a>
              <a className="btn btn-ghost" href="#contact">Contact Our Team</a>
            </div>
          </div>
        </div>
      </section>

      {/* ── PAGE NAV ── */}
      <nav className="page-nav" aria-label="Who we support">
        <div className="wrap">
          <a className="pn-card" href="#clinicians">
            <span className="pn-label">Who we support</span>
            <h3>GPs &amp; Geriatricians <svg aria-hidden="true"><use href="#i-arrow" /></svg></h3>
            <p>Coordinated assessment pathways and specialist support for referring clinicians.</p>
          </a>
          <a className="pn-card" href="#nursing-homes">
            <span className="pn-label">Who we support</span>
            <h3>Residential Aged Care <svg aria-hidden="true"><use href="#i-arrow" /></svg></h3>
            <p>Supporting better access to specialist assessment and coordinated resident care.</p>
          </a>
        </div>
      </nav>
    </>
  );
}
