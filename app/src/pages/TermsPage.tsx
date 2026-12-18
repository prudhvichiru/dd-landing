import { PageHero } from '@/components/sections/PageHero';
import { Reveal } from '@/components/common/Reveal';

export function TermsPage() {
  return (
    <>
      <PageHero
        tag="Legal"
        title="Terms of Use"
        lead="The terms governing use of the Dementia Diagnostics website and services."
        variant="legal"
      />
      <section className="sec">
        <div className="wrap prose">
          <Reveal>
            <p className="muted small">Last updated: to be confirmed before launch. These terms will be reviewed by a qualified legal professional before publication.</p>

            <h2>1. Acceptance</h2>
            <p>By accessing this website, you agree to these Terms of Use. If you do not agree, please do not use this site.</p>

            <h2>2. Not a clinical service</h2>
            <p>This website contains general health information only. It is not a substitute for professional medical advice, diagnosis or treatment. Always seek advice from a qualified health professional for any health concerns.</p>

            <h2>3. Emergency situations</h2>
            <p>Dementia Diagnostics is not an emergency service. If you or someone else is in immediate danger, call <strong>000</strong>. For mental health crisis support, call Lifeline on <strong>13 11 14</strong>.</p>

            <h2>4. Intellectual property</h2>
            <p>All content on this website is owned by Dementia Diagnostics Pty Ltd or licensed to us. You may not reproduce, distribute or modify any content without our written permission.</p>

            <h2>5. Accuracy</h2>
            <p>We aim to keep information accurate and up to date but make no warranty about completeness or currency. Service statuses are updated as changes occur but may not always reflect real-time availability.</p>

            <h2>6. Limitation of liability</h2>
            <p>To the extent permitted by law, Dementia Diagnostics is not liable for any loss or damage arising from use of this website or reliance on its content.</p>

            <h2>7. Governing law</h2>
            <p>These terms are governed by the laws of New South Wales, Australia.</p>

            <h2>8. Changes</h2>
            <p>We may update these terms at any time. Continued use of the site constitutes acceptance of the updated terms.</p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
