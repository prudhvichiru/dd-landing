import { useState, useRef, useEffect, useCallback } from 'react';

interface Props {
  currentGroup: string;
}

function useDropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  return { open, setOpen, ref };
}

export function Header({ currentGroup }: Props) {
  const [navOpen, setNavOpen] = useState(false);
  const about = useDropdown();
  const support = useDropdown();
  const resources = useDropdown();

  // Lock body scroll when mobile nav is open
  useEffect(() => {
    document.body.style.overflow = navOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [navOpen]);

  // Close nav on route change
  useEffect(() => { setNavOpen(false); }, [currentGroup]);

  const closeNav = useCallback(() => setNavOpen(false), []);

  const isActive = (group: string) => currentGroup === group;

  return (
    <>
    <header className="hdr">
      <div className="wrap">
        {/* Logo */}
        <a className="brand" href="#home" aria-label="Dementia Diagnostics — home">
          <img src="/logo-aqua.png" alt="Dementia Diagnostics" width="182" height="58" />
        </a>

        {/* Mobile burger */}
        <button
          className="burger"
          id="burger"
          aria-expanded={navOpen}
          aria-controls="nav"
          onClick={() => setNavOpen(o => !o)}
        >
          <svg aria-hidden="true" style={{ width: 20, height: 20 }}>
            <use href={navOpen ? '#i-x' : '#i-menu'} />
          </svg>
          <span>Menu</span>
        </button>
      </div>
    </header>

        {/* Navigation — sibling of header to avoid backdrop-filter containing block bug */}
        <nav className={`nav${navOpen ? ' open' : ''}`} id="nav" aria-label="Main">
          <ul>
            {/* Home */}
            <li>
              <a
                href="#home"
                aria-current={isActive('home') ? 'page' : undefined}
                onClick={closeNav}
              >
                Home
              </a>
            </li>

            {/* About Us dropdown */}
            <li
              className={`has-menu${isActive('about') ? ' is-current' : ''}`}
              ref={about.ref}
              data-group="about"
            >
              <button
                aria-expanded={about.open}
                aria-controls="m-about"
                onClick={() => about.setOpen(o => !o)}
              >
                About Us{' '}
                <svg className="chev" aria-hidden="true">
                  <use href="#i-chev" />
                </svg>
              </button>
              <ul className={`menu${about.open ? ' open' : ''}`} id="m-about">
                <li>
                  <a href="#about-story" aria-current={currentGroup === 'about' && currentGroup === 'about' ? undefined : undefined} onClick={() => { about.setOpen(false); setNavOpen(false); }}>
                    Our Story
                    <small>Background, vision and journey</small>
                  </a>
                </li>
                <li>
                  <a href="#about-team" onClick={() => { about.setOpen(false); setNavOpen(false); }}>
                    Our Team
                    <small>Founders and clinical expertise</small>
                  </a>
                </li>
                <li>
                  <a href="#about-partners" onClick={() => { about.setOpen(false); setNavOpen(false); }}>
                    Our Partners
                    <small>Organisations we work with</small>
                  </a>
                </li>
              </ul>
            </li>

            {/* Technology */}
            <li>
              <a
                href="#technology"
                aria-current={isActive('technology') ? 'page' : undefined}
                onClick={closeNav}
              >
                Our Technology
              </a>
            </li>

            {/* Who We Support dropdown */}
            <li
              className={`has-menu${isActive('support') ? ' is-current' : ''}`}
              ref={support.ref}
              data-group="support"
            >
              <button
                aria-expanded={support.open}
                aria-controls="m-support"
                onClick={() => support.setOpen(o => !o)}
              >
                Who We Support{' '}
                <svg className="chev" aria-hidden="true">
                  <use href="#i-chev" />
                </svg>
              </button>
              <ul className={`menu${support.open ? ' open' : ''}`} id="m-support">
                <li>
                  <a href="#patients" onClick={() => { support.setOpen(false); setNavOpen(false); }}>
                    Patients and Families
                  </a>
                </li>
                <li>
                  <a href="#clinicians" onClick={() => { support.setOpen(false); setNavOpen(false); }}>
                    GPs and Geriatricians
                  </a>
                </li>
                <li>
                  <a href="#nursing-homes" onClick={() => { support.setOpen(false); setNavOpen(false); }}>
                    Nursing Homes
                  </a>
                </li>
                <li>
                  <a href="#nurses-ots" onClick={() => { support.setOpen(false); setNavOpen(false); }}>
                    Nurses and Occupational Therapists
                  </a>
                </li>
              </ul>
            </li>

            {/* Resources dropdown */}
            <li
              className={`has-menu${isActive('screening') || isActive('conference') || isActive('videos') ? ' is-current' : ''}`}
              ref={resources.ref}
            >
              <button
                aria-expanded={resources.open}
                aria-controls="m-resources"
                onClick={() => resources.setOpen(o => !o)}
              >
                Resources{' '}
                <svg className="chev" aria-hidden="true">
                  <use href="#i-chev" />
                </svg>
              </button>
              <ul className={`menu${resources.open ? ' open' : ''}`} id="m-resources">
                <li>
                  <a href="#screening" onClick={() => { resources.setOpen(false); setNavOpen(false); }}>
                    Cognitive Screening
                    <small>How screening will work</small>
                  </a>
                </li>
                <li>
                  <a href="#conference" onClick={() => { resources.setOpen(false); setNavOpen(false); }}>
                    Conference
                    <small>Proposed for April or May 2027</small>
                  </a>
                </li>
                <li>
                  <a href="#videos" onClick={() => { resources.setOpen(false); setNavOpen(false); }}>
                    Conference Videos
                    <small>Voices from our inaugural conference</small>
                  </a>
                </li>
              </ul>
            </li>

            {/* Register CTA */}
            <li>
              <a
                className="cta-nav"
                href="#register"
                aria-current={isActive('register') ? 'page' : undefined}
                onClick={closeNav}
              >
                Register Your Interest
              </a>
            </li>
          </ul>
        </nav>
    </>
  );
}
