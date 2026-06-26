import { useState, useEffect } from 'react';
import { FEATURES_DATA } from '../data/features';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Features.css';

export default function Features() {
  const ref = useScrollReveal();
  const [expandedId, setExpandedId] = useState(null);
  const isMobile = useMediaQuery('(max-width: 768px)');

  useEffect(() => {
    if (!isMobile && expandedId !== null) {
      setExpandedId(null);
    }
  }, [isMobile, expandedId]);

  const toggleFeature = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  if (isMobile) {
    return (
      <section id="features" className="features-section" ref={ref}>
        <div className="section-header">
          <h2>Powerful Features</h2>
          <p>Everything you need to automate your enterprise workflows</p>
        </div>
        <div className="accordion-container">
          {FEATURES_DATA.map((feature) => (
            <div key={feature.id} className="accordion-item">
              <button
                className={`accordion-header ${
                  expandedId === feature.id ? 'expanded' : ''
                }`}
                onClick={() => toggleFeature(feature.id)}
              >
                <span className="accordion-icon">{feature.icon}</span>
                <span className="accordion-title">{feature.title}</span>
                <span className="accordion-toggle">+</span>
              </button>
              {expandedId === feature.id && (
                <div className="accordion-content">
                  <p>{feature.description}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section id="features" className="features-section" ref={ref}>
      <div className="section-header">
        <h2>Powerful Features</h2>
        <p>Everything you need to automate your enterprise workflows</p>
      </div>
      <div className="bento-grid">
        {FEATURES_DATA.map((feature) => (
          <div key={feature.id} className="bento-card">
            <div className="card-icon">{feature.icon}</div>
            <h3 className="card-title">{feature.title}</h3>
            <p className="card-description">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
