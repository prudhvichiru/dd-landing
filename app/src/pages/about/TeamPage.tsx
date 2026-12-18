import { PageHero } from '@/components/sections/PageHero';
import { Reveal } from '@/components/common/Reveal';
import { site } from '@/config/site.config';

export function TeamPage() {
  const team = site.team;

  return (
    <>
      <PageHero
        tag="Our Team"
        title="Clinicians and technologists, building together."
        lead="A multi-disciplinary team bringing together deep clinical experience in dementia care with modern healthcare technology. Profiles are published only once biographies and qualifications have been verified."
        crumb={{ label: 'Home', href: '#home' }}
        variant="team"
        bgImage="/team-hero.png"
      />

      {/* TEAM GRID */}
      <section className="sec sec-team-grid">
        <div className="wrap">
          <div className="sec-head reveal">
            <p className="overline">Founding team</p>
            <h2>People behind Dementia Diagnostics</h2>
            <p className="lead">Each profile will appear here with name, role, credentials and a short biography.</p>
          </div>
          <div className="grid g3" id="team-grid">
            {team.map((person, i) =>
              person.placeholder || !person.name ? (
                <Reveal as="article" key={i} className="card person">
                  <div className="ph"><svg aria-hidden="true"><use href="#i-user" /></svg></div>
                  <p className="role">{person.role || 'Team member'}</p>
                  <h3>Profile to be confirmed</h3>
                  <p className="muted">Name, qualifications and clinical experience will appear once verified.</p>
                </Reveal>
              ) : (
                <Reveal as="article" key={i} className="card person">
                  {person.photo
                    ? <img src={person.photo} alt={`Portrait of ${person.name}`} loading="lazy" />
                    : <div className="ph"><svg aria-hidden="true"><use href="#i-user" /></svg></div>
                  }
                  <p className="role">{person.role}</p>
                  <h3>{person.name}</h3>
                  {person.credentials && <p className="small">{person.credentials}</p>}
                  {person.bio && <p>{person.bio}</p>}
                </Reveal>
              )
            )}
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="sec tint sec-values">
        <div className="wrap">
          <div className="sec-head reveal">
            <p className="overline">What drives us</p>
            <h2>The values that shape our work</h2>
          </div>
          <div className="value-grid">
            {[
              { n: '01', h: 'Patient first', p: 'Every design decision starts with the person living with dementia and their family.' },
              { n: '02', h: 'Clinically rigorous', p: 'Evidence-based, clinically-led, and transparent about what works and what doesn\'t.' },
              { n: '03', h: 'Honest by default', p: 'We publish what\'s live, what\'s planned, and what\'s not yet ready. No overselling.' },
              { n: '04', h: 'Built together', p: 'With patients, carers, clinicians and partners — not for them, with them.' },
            ].map(({ n, h, p }) => (
              <article className="value-card reveal" key={n}>
                <div className="vc-num">{n}</div>
                <h3>{h}</h3>
                <p>{p}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="sec dark band">
        <div className="wrap band-in">
          <p className="overline-light">Join us</p>
          <h2>Help build a better pathway for people living with dementia.</h2>
          <div className="btns">
            <a className="btn btn-aqua" href="#register">Register your interest <svg aria-hidden="true"><use href="#i-arrow" /></svg></a>
            <a className="btn btn-ghost" href="#contact">Contact us</a>
          </div>
        </div>
      </section>

      {/* PAGE NAV */}
      <nav className="page-nav" aria-label="Continue reading">
        <div className="wrap">
          <a className="pn-card" href="#about-story">
            <span className="pn-label">Previous · About us</span>
            <h3>Our story <svg aria-hidden="true"><use href="#i-arrow" /></svg></h3>
            <p>Why we started Dementia Diagnostics, and the pillars that guide our work.</p>
          </a>
          <a className="pn-card" href="#about-partners">
            <span className="pn-label">Next · About us</span>
            <h3>Our partners <svg aria-hidden="true"><use href="#i-arrow" /></svg></h3>
            <p>Organisations collaborating with us on better dementia care.</p>
          </a>
        </div>
      </nav>
    </>
  );
}
