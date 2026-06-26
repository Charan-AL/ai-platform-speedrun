import { useScrollReveal } from '../hooks/useScrollReveal';
import './Footer.css';

export default function Footer() {
  const ref = useScrollReveal();
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Product: ['Features', 'Pricing', 'Security', 'Enterprise'],
    Company: ['About', 'Blog', 'Careers', 'Press'],
    Resources: ['Documentation', 'API Docs', 'Community', 'Support'],
    Legal: ['Privacy', 'Terms', 'Cookie Policy', 'Compliance']
  };

  const socialLinks = [
    { icon: '𝕏', label: 'X' },
    { icon: '👥', label: 'LinkedIn' },
    { icon: '🐙', label: 'GitHub' },
    { icon: '💬', label: 'Discord' }
  ];

  return (
    <footer className="footer" ref={ref}>
      <div className="footer-content">
        <div className="footer-grid">
          <div className="footer-logo-section">
            <h3 className="footer-logo">NeuraFlow</h3>
            <p className="footer-tagline">
              Enterprise AI automation platform for the modern workforce.
            </p>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <nav key={category} className="footer-nav">
              <h4 className="footer-nav-title">{category}</h4>
              <ul className="footer-nav-list">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="footer-link">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="footer-bottom">
          <div className="footer-copyright">
            © {currentYear} NeuraFlow. All rights reserved.
          </div>
          <div className="footer-socials">
            {socialLinks.map((social) => (
              <a key={social.label} href="#" className="social-link" title={social.label}>
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
