import { useState } from 'react';
import { useScrollBlur } from '../hooks/useScrollBlur';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { usePageLoad } from '../hooks/usePageLoad';
import './Navbar.css';

export default function Navbar() {
  const isLoaded = usePageLoad();
  const isScrolled = useScrollBlur();
  const isMobile = useMediaQuery('(max-width: 768px)');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Features', href: '#features' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'About', href: '#about' }
  ];

  return (
    <header className={`navbar ${isLoaded ? 'navbar-loaded' : ''} ${isScrolled ? 'navbar-scrolled' : ''}`}>
      <nav className="nav-container">
        <div className="nav-logo">
          <span className="logo-text">NeuraFlow</span>
        </div>

        {isMobile ? (
          <>
            <button
              className="hamburger"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
            {mobileMenuOpen && (
              <div className="mobile-menu">
                {navLinks.map((link) => (
                  <a key={link.label} href={link.href} className="mobile-link">
                    {link.label}
                  </a>
                ))}
                <div className="mobile-actions">
                  <button className="btn-login">Login</button>
                  <button className="btn-start">Get Started</button>
                </div>
              </div>
            )}
          </>
        ) : (
          <>
            <div className="nav-links">
              {navLinks.map((link) => (
                <a key={link.label} href={link.href} className="nav-link">
                  {link.label}
                </a>
              ))}
            </div>
            <div className="nav-actions">
              <button className="btn-login">Login</button>
              <button className="btn-start">Get Started</button>
            </div>
          </>
        )}
      </nav>
    </header>
  );
}
