import { PageHero } from '@/components/sections/PageHero';
import { Reveal } from '@/components/common/Reveal';
import { site } from '@/config/site.config';

export function PartnersPage() {
  const partners = (site.partners || []).filter(p => p.permissionOnFile === true);

  return (
    <>
      <PageHero
        tag="Our Partners"
        title="Better care is built together."
        lead="We work with clinical, academic and community organisations across Australia to shape a coordinated model of dementia care. Organisations appear here only after they have given permission to be identified."
        crumb={{ label: 'Home', href: '#home' }}
        variant="partners"
        bgImage="/partners-hero.png"
      />

      {/* PARTNER LOGOS */}
      <section className="sec sec-partners-list">
        <div className="wrap">
          <div className="sec-head reveal">
            <p className="overline">Partners</p>
            <h2>Organisations we work with</h2>
          </div>
          <div id="partner-grid">
            {partners.length > 0 ? (
              <div className="logos">
                {partners.map((p, i) => (
                  <Reveal as="article" key={i} className="logo-card">
                    <div className="lg">
                      {p.logo
                        ? <img src={p.logo} alt={`${p.name} logo`} loading="lazy" />
                        : <b>{p.name}</b>
                      }
                    </div>
                    <h3>{p.url ? <a href={p.url} rel="noopener">{p.name}</a> : p.name}</h3>
                    {p.description && <p className="muted small">{p.description}</p>}
                  </Reveal>
                ))}
              </div>
            ) : (
              <div className="empty">
                <svg aria-hidden="true"><use href="#i-net" /></svg>
                <h3>Partners to be announced</h3>
                <p>We'll list partner organisations once they have agreed to be named.</p>
                <a className="btn btn-line" href="#register-research">Become a partner</a>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* PARTNERSHIP TYPES */}
      <section className="sec tint sec-partner-types">
        <div className="wrap">
          <div className="sec-head reveal">
            <p className="overline">How we partner</p>
            <h2>Three kinds of partnerships</h2>
            <p className="lead">Whether you're a clinical service, a research group or a community organisation — there's a way to collaborate.</p>
          </div>
          <div className="ptype-grid">
            <article className="ptype-card reveal">
              <div className="pt-ic"><svg aria-hidden="true"><use href="#i-steth" /></svg></div>
              <h3>Clinical partners</h3>
              <p>GP practices, memory services, geriatric medicine and allied health services who work with us on assessment and care pathways.</p>
              <a href="#register-gp" className="pt-link">Discuss a clinical partnership <svg aria-hidden="true"><use href="#i-arrow" /></svg></a>
            </article>
            <article className="ptype-card reveal">
              <div className="pt-ic"><svg aria-hidden="true"><use href="#i-layers" /></svg></div>
              <h3>Research partners</h3>
              <p>Universities, research groups and funders who collaborate on evaluation, evidence and continuous improvement.</p>
              <a href="#register-research" className="pt-link">Discuss a research partnership <svg aria-hidden="true"><use href="#i-arrow" /></svg></a>
            </article>
            <article className="ptype-card reveal">
              <div className="pt-ic"><svg aria-hidden="true"><use href="#i-home" /></svg></div>
              <h3>Aged-care partners</h3>
              <p>Residential aged-care and community care providers who want better specialist input for their residents.</p>
              <a href="#register-nursing-home" className="pt-link">Discuss an aged-care partnership <svg aria-hidden="true"><use href="#i-arrow" /></svg></a>
            </article>
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="sec dark band">
        <div className="wrap band-in">
          <p className="overline-light">Become a partner</p>
          <h2>Help us build a coordinated pathway for Australians living with dementia.</h2>
          <div className="btns">
            <a className="btn btn-aqua" href="#register-research">Become a partner <svg aria-hidden="true"><use href="#i-arrow" /></svg></a>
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
          <a className="pn-card" href="#about-team">
            <span className="pn-label">Also · About us</span>
            <h3>Our team <svg aria-hidden="true"><use href="#i-arrow" /></svg></h3>
            <p>The clinicians and technologists building Dementia Diagnostics.</p>
          </a>
        </div>
      </nav>
    </>
  );
}
