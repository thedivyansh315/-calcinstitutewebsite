import { useEffect, useRef, useState } from 'react';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'About Us', href: '#about' },
  {
    label: 'Services',
    href: '#services',
    dropdown: [
      { label: 'Software & Coding Training', href: '#services-software' },
      { label: 'NIELIT Certifications (CCC / O / A Level)', href: '#services-nielit' },
      { label: 'Data Analytics & AI Programs', href: '#services-data-ai' },
      { label: 'Web App & Accounting Batches', href: '#services-web-tally' },
    ],
  },
  { label: 'Courses', href: '#courses' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Placements', href: '#placements' },
  { label: 'Trainers', href: '#trainers' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navbar() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    function handleOutsideClick(event) {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    }

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  return (
    <header className="navbar-wrapper" ref={navRef}>
      <nav className="navbar-pill" aria-label="Primary Navigation">
        {/* Left: CAL C Official Logo */}
        <a href="#top" className="navbar-brand" aria-label="CAL C Kullu Home">
          <svg
            className="calc-logo-svg"
            viewBox="0 0 208 86"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="CAL C Logo"
          >
            <text
              x="4"
              y="61"
              fill="#F10A0A"
              fontFamily="'Poppins', Arial, sans-serif"
              fontSize="48"
              fontWeight="600"
              letterSpacing="2"
            >
              CAL
            </text>
            <path
              d="M118 26V7H201V79H118V61"
              stroke="#F10A0A"
              strokeWidth="5.2"
              strokeLinecap="square"
              strokeLinejoin="miter"
            />
            <text
              x="138"
              y="61"
              fill="#F10A0A"
              fontFamily="'Poppins', Arial, sans-serif"
              fontSize="48"
              fontWeight="600"
            >
              C
            </text>
          </svg>
        </a>

        {/* Center: Desktop Links */}
        <ul className="navbar-links">
          {NAV_LINKS.map((item) =>
            item.dropdown ? (
              <li
                key={item.label}
                className={`navbar-item has-dropdown ${servicesOpen ? 'is-open' : ''}`}
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <button
                  type="button"
                  className="navbar-link navbar-dropdown-trigger"
                  aria-expanded={servicesOpen}
                  aria-haspopup="true"
                  onClick={() => setServicesOpen((prev) => !prev)}
                >
                  <span>{item.label}</span>
                  <svg
                    className="chevron-icon"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 6L8 10L12 6"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                <div className="dropdown-menu" role="menu">
                  {item.dropdown.map((sub) => (
                    <a
                      key={sub.label}
                      href={sub.href}
                      className="dropdown-link"
                      role="menuitem"
                      onClick={() => setServicesOpen(false)}
                    >
                      <span className="dropdown-dot" aria-hidden="true" />
                      <span>{sub.label}</span>
                    </a>
                  ))}
                </div>
              </li>
            ) : (
              <li key={item.label} className="navbar-item">
                <a href={item.href} className="navbar-link">
                  {item.label}
                </a>
              </li>
            )
          )}
        </ul>

        {/* Right: Enquire Now CTA + Mobile Hamburger */}
        <div className="navbar-actions">
          <a href="#enquire" className="navbar-cta">
            <span>Enquire Now</span>
            <svg
              className="cta-arrow"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4.5 10H15.5M15.5 10L11 5.5M15.5 10L11 14.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>

          <button
            type="button"
            className="mobile-toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span className={`hamburger ${mobileOpen ? 'is-active' : ''}`}>
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile Navigation">
          <ul className="mobile-links">
            {NAV_LINKS.map((item) =>
              item.dropdown ? (
                <li key={item.label} className="mobile-item">
                  <button
                    type="button"
                    className="mobile-link mobile-dropdown-btn"
                    aria-expanded={mobileServicesOpen}
                    onClick={() => setMobileServicesOpen((prev) => !prev)}
                  >
                    <span>{item.label}</span>
                    <svg
                      className={`chevron-icon ${mobileServicesOpen ? 'rotated' : ''}`}
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M4 6L8 10L12 6"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                  {mobileServicesOpen && (
                    <div className="mobile-sublinks">
                      {item.dropdown.map((sub) => (
                        <a
                          key={sub.label}
                          href={sub.href}
                          className="mobile-sublink"
                          onClick={() => setMobileOpen(false)}
                        >
                          {sub.label}
                        </a>
                      ))}
                    </div>
                  )}
                </li>
              ) : (
                <li key={item.label} className="mobile-item">
                  <a
                    href={item.href}
                    className="mobile-link"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              )
            )}
          </ul>
          <a
            href="#enquire"
            className="mobile-cta"
            onClick={() => setMobileOpen(false)}
          >
            <span>Enquire Now</span>
            <svg className="cta-arrow" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M4.5 10H15.5M15.5 10L11 5.5M15.5 10L11 14.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      )}
    </header>
  );
}
