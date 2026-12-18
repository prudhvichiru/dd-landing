export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="ftr">
      <div className="wrap">

        {/* Top row: brand left + columns right */}
        <div className="ftr-main">
          {/* Brand */}
          <div className="ftr-brand">
            <a href="#home" className="ftr-brand-link">
              <img className="ftr-logo" src="/logo-aqua.png" alt="Dementia Diagnostics" />
            </a>
            <p className="ftr-tagline"><strong>Dementia Diagnostics Pty Ltd</strong> · ABN 18 700 637 270.</p>
            <p className="ftr-tagline">A clinical service delivered by registered health practitioners: geriatricians, old-age psychiatrists and nurses, using secure video consultation. Assessment and diagnosis are carried out by a clinician, not by software.</p>
            <p className="ftr-tagline">If you are worried about someone's immediate safety, contact your GP or call <strong>000</strong>. For information and support at any time, Dementia Australia's National Dementia Helpline is available on <strong>1800 100 500</strong>.</p>
          </div>

          {/* Nav columns */}
          <div className="ftr-cols">
            <div>
              <h2>About</h2>
              <ul>
                <li><a href="#about-story">Our story</a></li>
                <li><a href="#about-team">Our team</a></li>
                <li><a href="#about-partners">Our partners</a></li>
                <li><a href="#technology">Our technology</a></li>
              </ul>
            </div>
            <div>
              <h2>Who we support</h2>
              <ul>
                <li><a href="#patients">Patients and families</a></li>
                <li><a href="#clinicians">GPs and geriatricians</a></li>
                <li><a href="#nursing-homes">Nursing homes</a></li>
                <li><a href="#nurses-ots">Nurses and OTs</a></li>
              </ul>
            </div>
            <div>
              <h2>Resources</h2>
              <ul>
                <li><a href="#screening">Cognitive screening</a></li>
                <li><a href="#conference">Conference</a></li>
                <li><a href="#videos">Conference videos</a></li>
                <li><a href="#register">Register your interest</a></li>
              </ul>
            </div>
            <div>
              <h2>Legal</h2>
              <ul>
                <li><a href="#privacy">Privacy policy</a></li>
                <li><a href="#terms">Terms and conditions</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Base bar */}
        <div className="base">
          <p>© {year} Dementia Diagnostics Pty Ltd. All rights reserved.</p>
          <p>
            <a href="#privacy">Privacy policy</a>
            {' · '}
            <a href="#terms">Terms and conditions</a>
          </p>
        </div>

      </div>
    </footer>
  );
}
