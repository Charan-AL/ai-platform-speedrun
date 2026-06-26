import { useScrollReveal } from '../hooks/useScrollReveal';
import './Trust.css';

export default function Trust() {
  const ref = useScrollReveal();
  const companies = [
    { name: 'Google', icon: '🔍' },
    { name: 'Microsoft', icon: '⊞' },
    { name: 'Tesla', icon: '⚡' },
    { name: 'OpenAI', icon: '🤖' },
    { name: 'Spotify', icon: '🎵' }
  ];

  return (
    <section className="trust-section" ref={ref}>
      <div className="trust-label">Trusted by</div>
      <div className="company-grid">
        {companies.map((company) => (
          <div key={company.name} className="company-card">
            <span className="company-icon">{company.icon}</span>
            <span className="company-name">{company.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
