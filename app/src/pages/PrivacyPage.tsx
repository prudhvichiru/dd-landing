import { PageHero } from '@/components/sections/PageHero';
import { Reveal } from '@/components/common/Reveal';

export function PrivacyPage() {
  return (
    <>
      <PageHero
        tag="Legal"
        title="Privacy Policy"
        lead="How Dementia Diagnostics collects, uses and protects your personal information."
        variant="legal"
      />
      <section className="sec">
        <div className="wrap prose">
          <Reveal>
            <p className="muted small">Last updated: to be confirmed before launch. This policy will be reviewed by a qualified privacy professional before publication.</p>

            <h2>1. About this policy</h2>
            <p>Dementia Diagnostics Pty Ltd (ABN 18 700 637 270) is committed to protecting the privacy of all individuals who interact with our services, website and clinical platform. This policy explains how we collect, use, disclose and protect personal information in accordance with the <em>Privacy Act 1988</em> (Cth) and the Australian Privacy Principles (APPs).</p>

            <h2>2. Information we collect</h2>
            <p>We may collect personal information including your name, contact details, health information and details about your enquiry. Health information is treated as sensitive information under the Privacy Act.</p>

            <h2>3. How we use your information</h2>
            <p>We use your information to provide clinical and administrative services, respond to enquiries, notify you of updates, and improve our services. We will not use your information for direct marketing without your consent.</p>

            <h2>4. Disclosure</h2>
            <p>We share your information only with members of your clinical care team (with your consent), our technology providers operating under strict confidentiality obligations, and regulatory bodies where required by law.</p>

            <h2>5. Security</h2>
            <p>Health information is handled only in secure, encrypted systems. We do not accept clinical information through ordinary email or web contact forms.</p>

            <h2>6. Access and correction</h2>
            <p>You have the right to access and correct your personal information. Contact us at the address below to make a request.</p>

            <h2>7. Contact</h2>
            <p>Privacy enquiries: <a href="#contact">Contact page</a>. Formal complaints may be directed to the <a href="https://www.oaic.gov.au" rel="noopener">Office of the Australian Information Commissioner</a>.</p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
