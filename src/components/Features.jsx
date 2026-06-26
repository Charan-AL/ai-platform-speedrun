import { useState, useEffect, useCallback } from 'react';
import { FEATURES_DATA } from '../data/features';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useScrollReveal } from '../hooks/useScrollReveal';
import cogIcon from '../assets/cog-8-tooth.svg';
import linkIcon from '../assets/link.svg';
import chartIcon from '../assets/chart-pie.svg';
import cubeIcon from '../assets/cube-16-solid.svg';
import xIcon from '../assets/x-mark.svg';
import arrowIcon from '../assets/arrow-path.svg';
import './Features.css';

const iconMap = {
  'cog-8-tooth': cogIcon,
  'link': linkIcon,
  'chart-pie': chartIcon,
  'cube-16-solid': cubeIcon,
  'x-mark': xIcon,
  'arrow-path': arrowIcon
};

export default function Features() {
  const ref = useScrollReveal();
  const isMobile = useMediaQuery('(max-width: 768px)');
  const [expandedId, setExpandedId] = useState(() => {
    if (typeof window === 'undefined') return null;
    const saved = localStorage.getItem('featuresExpandedId');
    return saved ? parseInt(saved, 10) : null;
  });

  useEffect(() => {
    if (!isMobile && expandedId !== null) {
      setExpandedId(null);
    }
  }, [isMobile]);

  const toggleFeature = useCallback((id) => {
    setExpandedId((prev) => {
      const newId = prev === id ? null : id;
      if (typeof window !== 'undefined') {
        localStorage.setItem('featuresExpandedId', newId || '');
      }
      return newId;
    });
  }, []);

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
                <img src={iconMap[feature.icon]} alt={feature.title} className="accordion-icon" />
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
            <img src={iconMap[feature.icon]} alt={feature.title} className="card-icon" />
            <h3 className="card-title">{feature.title}</h3>
            <p className="card-description">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
