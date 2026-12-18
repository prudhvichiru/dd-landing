export function NursingHomesPage() {
  return (
    <>
      {/* ── HERO ── */}
      <section
        className="phero phero-nursing-homes"
        style={{
          backgroundImage: `linear-gradient(to right, var(--navy) 42%, rgb(20 10 80/.72) 56%, rgb(20 10 80/.05) 100%), url(/nursing-hero.jpg)`,
          backgroundSize: 'cover',
          backgroundPosition: '60% center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <svg className="rays" aria-hidden="true"><use href="#i-rays" /></svg>
        <div className="wrap" style={{ position: 'relative', zIndex: 2 }}>
          <div className="phero-content-left">
            <p className="crumb">
              <a href="#home">Home</a> · <a href="#nursing-homes">Who We Support</a> · Residential Aged Care
            </p>
            <p className="phero-tag">
              <svg style={{ width: 15, height: 15, verticalAlign: 'middle', marginRight: 7 }} aria-hidden="true"><use href="#i-home" /></svg>
              Residential Aged Care
            </p>
            <h1>
              Specialist dementia support{' '}
              <span style={{ color: 'var(--aqua)' }}>for your residents.</span>
            </h1>
            <div className="btns" style={{ marginTop: 32 }}>
              <a className="btn btn-aqua" href="#register-nursing-home">
                Partner with us <svg aria-hidden="true"><use href="#i-arrow" /></svg>
              </a>
              <a className="btn btn-ghost" href="#nh-pathway">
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

      {/* ── WHY AGED CARE FACILITIES CHOOSE US ── */}
      <section className="sec">
        <div className="wrap">
          <div className="nh-why">
            <div className="nh-why-left reveal">
              <p className="overline">Why aged care facilities choose us</p>
              <h2>Support that fits your care setting.</h2>
            </div>
            <div className="nh-benefits">
              <div className="nh-benefit reveal">
                <div className="nh-benefit-ic">
                  <svg aria-hidden="true"><use href="#i-team" /></svg>
                </div>
                <div>
                  <h3>Specialist access</h3>
                  <p>GP and geriatrician input for residents.</p>
                </div>
              </div>
              <div className="nh-benefit reveal">
                <div className="nh-benefit-ic">
                  <svg aria-hidden="true"><use href="#i-net" /></svg>
                </div>
                <div>
                  <h3>Easier coordination</h3>
                  <p>Assessments and follow-up, managed for you.</p>
                </div>
              </div>
              <div className="nh-benefit reveal">
                <div className="nh-benefit-ic">
                  <svg aria-hidden="true"><use href="#i-chat" /></svg>
                </div>
                <div>
                  <h3>Informed families</h3>
                  <p>Clear updates and care recommendations.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── THE CARE PATHWAY ── */}
      <section className="sec tint" id="nh-pathway">
        <div className="wrap">
          <div className="nh-pathway-wrap reveal">
            <div className="nh-pathway-head">
              <p className="overline overline-ruled">The care pathway</p>
              <h2>A simple, coordinated process.</h2>
            </div>
            <div className="nh-pathway">
              <div className="nh-step">
                <div className="icon"><svg aria-hidden="true"><use href="#i-net" /></svg></div>
                <h3>Refer a resident</h3>
                <p>Start a referral with your care team.</p>
              </div>
              <div className="nh-pathway-arrow" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6"/>
                </svg>
              </div>
              <div className="nh-step">
                <div className="icon"><svg aria-hidden="true"><use href="#i-steth" /></svg></div>
                <h3>Specialist assessment</h3>
                <p>In-person or telehealth, with minimal disruption.</p>
              </div>
              <div className="nh-pathway-arrow" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6"/>
                </svg>
              </div>
              <div className="nh-step">
                <div className="icon"><svg aria-hidden="true"><use href="#i-team" /></svg></div>
                <h3>Shared care plan</h3>
                <p>Recommendations for your care team and GP.</p>
              </div>
              <div className="nh-pathway-arrow" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6"/>
                </svg>
              </div>
              <div className="nh-step">
                <div className="icon"><svg aria-hidden="true"><use href="#i-chat" /></svg></div>
                <h3>Ongoing support</h3>
                <p>Continued guidance as needs change.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── THE IMPACT ── */}
      <section className="sec">
        <div className="wrap">
          <div className="nh-impact">
            <div className="nh-impact-img reveal">
              <img src="/nursing-impact.jpg" alt="Aged-care nurse sharing a warm moment with an elderly male resident" />
            </div>
            <div className="nh-impact-text reveal">
              <p className="overline">The impact</p>
              <h2>Better care for residents and a more supported team.</h2>
              <ul className="ticks">
                <li>Timely, specialist-informed assessments</li>
                <li>Practical, clear recommendations for daily care</li>
                <li>Less administration and coordination for your staff</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── PARTNER WITH US CTA ── */}
      <section className="sec dark">
        <div className="wrap">
          <div className="pats-cta-row">
            <div className="pats-cta-text">
              <p className="overline-light">Partner with us</p>
              <h2>Bring specialist dementia care to your facility.</h2>
              <p>Register your facility's interest and we'll be in touch to explore how we can work together.</p>
            </div>
            <div className="pats-cta-btns">
              <a className="btn btn-aqua" href="#register-nursing-home">
                Partner with us <svg aria-hidden="true"><use href="#i-arrow" /></svg>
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
          <a className="pn-card" href="#nurses-ots">
            <span className="pn-label">Who we support</span>
            <h3>Nurses &amp; OTs <svg aria-hidden="true"><use href="#i-arrow" /></svg></h3>
            <p>Connecting nursing and allied health professionals with coordinated specialist care.</p>
          </a>
        </div>
      </nav>
    </>
  );
}
