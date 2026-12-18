import { PageHero } from '@/components/sections/PageHero';
import { Reveal } from '@/components/common/Reveal';

export function StoryPage() {
  return (
    <>
      <PageHero
        tag="Our Story"
        title="Clinical experience, built into technology."
        lead="Dementia Diagnostics began with clinicians who saw how hard it is for families to get timely answers and coordinated care. We are building a better pathway, together with the people who will use it."
        crumb={{ label: 'Home', href: '#home' }}
        variant="story"
        bgImage="/story-hero.png"
      />

      {/* WHY WE EXIST */}
      <section className="sec sec-why">
        <div className="wrap">
          <div className="why-split">
            <div className="why-text reveal">
              <p className="overline">Why we exist</p>
              <h2>Fixing a care system that's hard to navigate</h2>
              <p className="lead">The project brings clinical experience in dementia assessment and care together with technology designed to reduce delays, connect care teams and support people across homes, communities and residential aged care.</p>
              <p className="muted small">Founders' own account of the project's background and motivation to be supplied and verified before launch.</p>
            </div>
            <div className="why-art reveal" aria-hidden="true">
              <div className="why-quote">
                <svg className="wq-mark"><use href="#i-chat" /></svg>
                <p>"Families shouldn't have to coordinate specialist appointments, paperwork and follow-ups alone — especially at the hardest moment of their lives."</p>
                <span>— Our founding principle</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THREE PILLARS */}
      <section className="sec tint sec-pillars">
        <div className="wrap">
          <div className="sec-head reveal">
            <p className="overline">What we stand for</p>
            <h2>Three pillars guide every decision</h2>
          </div>
          <div className="pillar-grid">
            <article className="pillar-card reveal">
              <div className="pc-ic"><svg aria-hidden="true"><use href="#i-steth" /></svg></div>
              <h3>Clinical expertise</h3>
              <p>Led by clinicians with direct experience in dementia assessment and care. Every pathway decision is grounded in clinical reality.</p>
            </article>
            <article className="pillar-card reveal">
              <div className="pc-ic"><svg aria-hidden="true"><use href="#i-chat" /></svg></div>
              <h3>Co-designed</h3>
              <p>Shaped with patients, carers and healthcare professionals. The people who will use it have a voice in how it is built.</p>
            </article>
            <article className="pillar-card reveal">
              <div className="pc-ic"><svg aria-hidden="true"><use href="#i-net" /></svg></div>
              <h3>Collaborative</h3>
              <p>Working with GPs, geriatricians, nurses, OTs and aged-care providers across the whole care continuum.</p>
            </article>
          </div>
        </div>
      </section>

      {/* MILESTONES / JOURNEY */}
      <section className="sec sec-journey">
        <div className="wrap">
          <div className="sec-head reveal">
            <p className="overline">Milestones</p>
            <h2>Our journey</h2>
            <p className="lead">Key milestones. Dates and details are shown only once verified.</p>
          </div>
          <ol className="timeline" id="timeline">
            <Reveal as="li">
              <span className="dot" aria-hidden="true" />
              <div className="card">
                <p className="when"><span className="tbc">Date to be confirmed</span></p>
                <h3>Project founded</h3>
                <p>Dementia Diagnostics was established by clinicians with direct experience in dementia assessment, motivated by the gaps they saw in coordinated care pathways.</p>
              </div>
            </Reveal>
            <Reveal as="li">
              <span className="dot" aria-hidden="true" />
              <div className="card">
                <p className="when"><span className="tbc">Date to be confirmed</span></p>
                <h3>Clinical advisory board established</h3>
                <p>A multidisciplinary board of geriatricians, GPs, nurses and occupational therapists formed to guide the clinical direction of the platform.</p>
              </div>
            </Reveal>
            <Reveal as="li">
              <span className="dot" aria-hidden="true" />
              <div className="card">
                <p className="when"><span className="tbc">Date to be confirmed</span></p>
                <h3>Co-design research phase begins</h3>
                <p>Structured co-design activities launched with people living with dementia, families, carers and healthcare professionals across community and residential aged care settings.</p>
              </div>
            </Reveal>
            <Reveal as="li" className="future">
              <span className="dot" aria-hidden="true" />
              <div className="card">
                <p className="when"><span className="tbc">Date to be confirmed</span></p>
                <h3>Inaugural conference</h3>
                <p>Bringing together clinicians, researchers, consumers and technology partners to share progress and shape the next phase of development.</p>
              </div>
            </Reveal>
            <Reveal as="li" className="future">
              <span className="dot" aria-hidden="true" />
              <div className="card">
                <p className="when"><span className="tbc">Date to be confirmed</span></p>
                <h3>Pilot program launch</h3>
                <p>The clinical pathway platform enters pilot with selected GP practices and specialist services, delivering the first end-to-end coordinated dementia diagnostic experience.</p>
              </div>
            </Reveal>
          </ol>
        </div>
      </section>

      {/* CO-DESIGN */}
      <section className="sec tint sec-codesign">
        <div className="wrap">
          <div className="codesign-wrap">
            <div className="reveal">
              <p className="overline">Co-design</p>
              <h2>Designed with the people who will use it</h2>
              <p className="lead">Patient and carer involvement, and collaboration with healthcare professionals, are central to how the service is being developed.</p>
            </div>
            <ul className="ticks ticks-lg reveal">
              <li>Co-design activities with people living with dementia, families and carers</li>
              <li>Input from GPs, geriatricians, nurses and occupational therapists</li>
              <li>Collaboration with aged-care providers on residents' needs</li>
              <li>Our inaugural conference, bringing these voices together</li>
            </ul>
          </div>
        </div>
      </section>

      {/* VISION BAND */}
      <section className="sec dark band sec-vision">
        <div className="wrap band-in">
          <p className="overline-light">Our future vision</p>
          <h2>A connected, coordinated approach where anyone concerned about memory can reach timely assessment and ongoing care.</h2>
          <div className="btns">
            <a className="btn btn-aqua" href="#register">Register your interest <svg aria-hidden="true"><use href="#i-arrow" /></svg></a>
            <a className="btn btn-ghost" href="#register-research">Collaborate with us</a>
          </div>
        </div>
      </section>

      {/* PAGE NAV */}
      <nav className="page-nav" aria-label="Continue reading">
        <div className="wrap">
          <a className="pn-card" href="#about-team">
            <span className="pn-label">Next · About us</span>
            <h3>Meet the team <svg aria-hidden="true"><use href="#i-arrow" /></svg></h3>
            <p>The clinicians and technologists building Dementia Diagnostics.</p>
          </a>
          <a className="pn-card" href="#about-partners">
            <span className="pn-label">Then · About us</span>
            <h3>Our partners <svg aria-hidden="true"><use href="#i-arrow" /></svg></h3>
            <p>Organisations collaborating with us on better dementia care.</p>
          </a>
        </div>
      </nav>
    </>
  );
}
