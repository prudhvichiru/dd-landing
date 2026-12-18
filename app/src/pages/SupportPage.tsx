import { PageHero } from '@/components/sections/PageHero';
import { CTABand } from '@/components/sections/CTABand';
import { Reveal } from '@/components/common/Reveal';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Button } from '@/components/common/Button';
import { Icon } from '@/components/common/Icon';
import { site } from '@/config/site.config';

export function SupportPage() {
  return (
    <>
      <PageHero
        tag="Who We Support"
        title="Support for everyone involved in dementia care"
        lead="Patients and families, clinicians, nursing homes and allied health professionals each have a place in a more connected approach."
        variant="support"
      />

      {/* PATIENTS */}
      <section className="sec aud-sec" id="sec-patients" aria-labelledby="pat-h">
        <div className="wrap aud-row">
          <Reveal className="aud-visual" aria-hidden="true"><svg><use href="#i-family"/></svg></Reveal>
          <Reveal>
            <p className="kick">A · Patients and families</p>
            <h2 id="pat-h">Clearer answers, with support along the way</h2>
            <ul className="ticks">
              <li>Improved access to assessment</li>
              <li>Clearer diagnostic pathways</li>
              <li>Coordinated and ongoing care</li>
              <li>Cognitive screening opportunities</li>
            </ul>
            <div className="note avail">
              <svg aria-hidden="true"><use href="#i-info"/></svg>
              <p><strong>Current availability</strong>{' '}{site.patientAvailability}{' '}<StatusBadge statusKey="assessment" /></p>
            </div>
            <Button href="#register-patient" variant="navy">
              Register your interest <Icon name="i-arrow" className="w-4 h-4" />
            </Button>
          </Reveal>
        </div>
      </section>

      {/* GPs & GERIATRICIANS */}
      <section className="sec tint aud-sec" id="sec-clinicians" aria-labelledby="clin-h">
        <div className="wrap aud-row aud-row-rev">
          <Reveal>
            <p className="kick">B · GPs and geriatricians</p>
            <h2 id="clin-h">Flexible, technology-enabled clinical work</h2>
            <p className="lead">Practise in-person or remotely through a supported, coordinated pathway.</p>
            <ul className="ticks">
              <li>Telehealth and face-to-face options</li>
              <li>Structured referral and assessment pathways</li>
              <li>Coordination support — less administrative burden</li>
              <li>Collaboration with specialist and allied health colleagues</li>
            </ul>
            <Button href="#register-gp" variant="navy">
              Join as a clinician <Icon name="i-arrow" className="w-4 h-4" />
            </Button>
          </Reveal>
          <Reveal className="aud-visual" aria-hidden="true"><svg><use href="#i-steth"/></svg></Reveal>
        </div>
      </section>

      {/* NURSING HOMES */}
      <section className="sec aud-sec" id="sec-nursing-homes" aria-labelledby="nh-h">
        <div className="wrap aud-row">
          <Reveal className="aud-visual" aria-hidden="true"><svg><use href="#i-home"/></svg></Reveal>
          <Reveal>
            <p className="kick">C · Nursing homes</p>
            <h2 id="nh-h">Better specialist input for your residents</h2>
            <ul className="ticks">
              <li>Access to GP and geriatrician input</li>
              <li>Structured assessment pathways for residents</li>
              <li>Shared care coordination with families</li>
              <li>Reduced burden on nursing staff</li>
            </ul>
            <Button href="#register-nursing-home" variant="navy">
              Partner with us <Icon name="i-arrow" className="w-4 h-4" />
            </Button>
          </Reveal>
        </div>
      </section>

      {/* NURSES & OTS */}
      <section className="sec tint aud-sec" id="sec-nurses-ots" aria-labelledby="not-h">
        <div className="wrap aud-row aud-row-rev">
          <Reveal>
            <p className="kick">D · Nurses and occupational therapists</p>
            <h2 id="not-h">Join a multidisciplinary service</h2>
            <p className="lead">Connect allied health expertise with a clinical team working toward better outcomes in dementia care.</p>
            <ul className="ticks">
              <li>Collaboration with GPs and geriatricians</li>
              <li>Technology-enabled care coordination</li>
              <li>Contribute to clinical workflows</li>
            </ul>
            <Button href="#register-nurse" variant="navy">
              Join our team <Icon name="i-arrow" className="w-4 h-4" />
            </Button>
          </Reveal>
          <Reveal className="aud-visual" aria-hidden="true"><svg><use href="#i-team"/></svg></Reveal>
        </div>
      </section>

      <CTABand />
    </>
  );
}
