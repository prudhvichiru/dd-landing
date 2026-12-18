export function CliniciansPage() {
  return (
    <>
      {/* ── HERO ── */}
      <section
        className="phero phero-clinicians"
        style={{
          backgroundImage: `linear-gradient(to right, var(--navy) 44%, rgb(20 10 80/.72) 58%, rgb(20 10 80/.05) 100%), url(/clinicians-hero.jpg)`,
          backgroundSize: 'cover',
          backgroundPosition: '65% center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <svg className="rays" aria-hidden="true"><use href="#i-rays" /></svg>
        <div className="wrap" style={{ position: 'relative', zIndex: 2 }}>
          <div className="phero-content-left">
            <p className="crumb">
              <a href="#home">Home</a> · <a href="#clinicians">Who We Support</a> · GPs &amp; Geriatricians
            </p>
            <p className="phero-tag">
              <svg style={{ width: 15, height: 15, verticalAlign: 'middle', marginRight: 7 }} aria-hidden="true"><use href="#i-steth" /></svg>
              GPs &amp; Geriatricians
            </p>
            <h1>
              Better connections.{' '}
              <span style={{ color: 'var(--aqua)' }}>Simpler dementia care.</span>
            </h1>
            <p className="lead">
              We help clinicians deliver dementia assessments through a connected and flexible service, making it easier to work with specialists and support patients.
            </p>
            <div className="btns" style={{ marginTop: 32 }}>
              <a className="btn btn-aqua" href="#register-gp">
                Join as a clinician <svg aria-hidden="true"><use href="#i-arrow" /></svg>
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

      {/* ── WHY WORK WITH US ── */}
      <section className="sec">
        <div className="wrap">
          <div className="pats-support">
            <div className="pats-support-text reveal">
              <p className="overline">Why work with us</p>
              <h2>More support for your clinical work.</h2>
              <p className="lead">
                Managing dementia assessments involves time, communication and coordination. We help make the process simpler, so you can focus on providing the right care to your patients.
              </p>
            </div>
            <ul className="ticks reveal">
              <li>Flexible in-person and telehealth assessments</li>
              <li>Simple and structured referral process</li>
              <li>Support with appointments and coordination</li>
              <li>Better communication with specialist teams</li>
              <li>Technology that supports your daily work</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="sec tint">
        <div className="wrap">
          <div className="sec-head reveal" style={{ maxWidth: '100%', textAlign: 'center', marginInline: 'auto' }}>
            <p className="overline overline-ruled">How it works</p>
            <h2>A simple way to work together.</h2>
            <p className="lead" style={{ marginInline: 'auto' }}>
              From patient referrals to ongoing care, we help keep every step connected.
            </p>
          </div>
          <div className="pats-journey">
            <article className="pats-step reveal">
              <div className="icon">
                <svg aria-hidden="true"><use href="#i-team" /></svg>
              </div>
              <span className="pats-step-num">01.</span>
              <h3>Easy referrals</h3>
              <p>Refer patients through a structured process with the information needed for their assessment.</p>
            </article>
            <div className="pats-arrow" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6"/>
              </svg>
            </div>
            <article className="pats-step reveal">
              <div className="icon">
                <svg aria-hidden="true"><use href="#i-steth" /></svg>
              </div>
              <span className="pats-step-num">02.</span>
              <h3>Flexible assessments</h3>
              <p>Choose in-person or telehealth appointments based on patient needs and clinical requirements.</p>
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
              <span className="pats-step-num">03.</span>
              <h3>Connected care</h3>
              <p>Share assessment findings and care recommendations with the relevant healthcare team.</p>
            </article>
          </div>
        </div>
      </section>

      {/* ── JOIN OUR NETWORK CTA ── */}
      <section className="sec dark">
        <div className="wrap">
          <div className="pats-cta-row">
            <div className="pats-cta-text">
              <p className="overline-light">Join our network</p>
              <h2>Be part of a more connected approach to dementia care.</h2>
              <p>Register your interest to learn more about joining our clinical network.</p>
            </div>
            <div className="pats-cta-btns">
              <a className="btn btn-aqua" href="#register-gp">
                Join as a clinician <svg aria-hidden="true"><use href="#i-arrow" /></svg>
              </a>
              <a className="btn btn-ghost" href="#contact">Contact Our Team</a>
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
            <p>Helping patients and families understand dementia assessment and care.</p>
          </a>
          <a className="pn-card" href="#nursing-homes">
            <span className="pn-label">Who we support</span>
            <h3>Residential Aged Care <svg aria-hidden="true"><use href="#i-arrow" /></svg></h3>
            <p>Supporting care teams with specialist assessments and coordinated care.</p>
          </a>
        </div>
      </nav>
    </>
  );
}
