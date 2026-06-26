import { useScrollReveal } from '../hooks/useScrollReveal';
import './Trust.css';

const GoogleLogo = () => (
  <svg viewBox="0 0 24 24" className="company-logo">
    <text x="12" y="16" textAnchor="middle" className="logo-text">G</text>
  </svg>
);

const MicrosoftLogo = () => (
  <svg viewBox="0 0 24 24" className="company-logo">
    <rect x="2" y="2" width="4" height="4" fill="currentColor" opacity="0.8"/>
    <rect x="8" y="2" width="4" height="4" fill="currentColor" opacity="0.9"/>
    <rect x="14" y="2" width="4" height="4" fill="currentColor" opacity="0.7"/>
    <rect x="20" y="2" width="2" height="4" fill="currentColor" opacity="0.6"/>
    <rect x="2" y="8" width="4" height="4" fill="currentColor" opacity="0.9"/>
    <rect x="8" y="8" width="4" height="4" fill="currentColor" opacity="0.7"/>
    <rect x="14" y="8" width="4" height="4" fill="currentColor" opacity="0.8"/>
    <rect x="20" y="8" width="2" height="4" fill="currentColor" opacity="0.5"/>
  </svg>
);

const AWSLogo = () => (
  <svg viewBox="0 0 24 24" className="company-logo">
    <path d="M4 6L12 2L20 6V10L12 14L4 10Z" fill="currentColor" opacity="0.8"/>
    <path d="M4 14L12 10L20 14V18L12 22L4 18Z" fill="currentColor" opacity="0.6"/>
  </svg>
);

const StripeLogo = () => (
  <svg viewBox="0 0 24 24" className="company-logo">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m0 2c4.42 0 8 3.58 8 8s-3.58 8-8 8-8-3.58-8-8 3.58-8 8-8m3-2h2v4h-2zm-6 0h2v4h-2z" fill="currentColor"/>
  </svg>
);

const OpenAILogo = () => (
  <svg viewBox="0 0 24 24" className="company-logo">
    <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2"/>
    <path d="M12 7V17M7 12H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

export default function Trust() {
  const ref = useScrollReveal();
  const companies = [
    { name: 'Google', Logo: GoogleLogo },
    { name: 'Microsoft', Logo: MicrosoftLogo },
    { name: 'AWS', Logo: AWSLogo },
    { name: 'Stripe', Logo: StripeLogo },
    { name: 'OpenAI', Logo: OpenAILogo }
  ];

  // Duplicate companies for seamless loop
  const duplicatedCompanies = [...companies, ...companies];

  return (
    <section className="trust-section" ref={ref}>
      <div className="trust-label">Trusted by leading enterprises</div>
      <div className="marquee-wrapper">
        {/* Animated wave background inside marquee */}
        <svg className="waves-background" viewBox="0 0 1200 200" preserveAspectRatio="none">
          <path className="wave wave-1" d="M0,80 Q300,40 600,80 T1200,80 L1200,0 L0,0 Z" />
          <path className="wave wave-2" d="M0,100 Q300,60 600,100 T1200,100 L1200,0 L0,0 Z" />
          <path className="wave wave-3" d="M0,120 Q300,75 600,120 T1200,120 L1200,0 L0,0 Z" />
          <path className="wave wave-4" d="M0,140 Q300,90 600,140 T1200,140 L1200,0 L0,0 Z" />
        </svg>
        <div className="marquee-track">
          {duplicatedCompanies.map((company, idx) => (
            <div key={idx} className="company-card">
              <company.Logo />
              <span className="company-name">{company.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
