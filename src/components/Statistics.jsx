import { useState, useEffect, useRef } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Statistics.css';

const Stat = ({ target, label, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const hasAnimatedRef = useRef(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !hasAnimatedRef.current) {
        hasAnimatedRef.current = true;

        const duration = 2000;
        const startTime = Date.now();

        const animate = () => {
          const elapsed = Date.now() - startTime;
          const progress = Math.min(elapsed / duration, 1);
          setCount(Math.floor(target * progress));

          if (progress < 1) {
            requestAnimationFrame(animate);
          }
        };

        animate();
      }
    });

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={elementRef} className="stat-item">
      <div className="stat-number">
        {count}
        {suffix}
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
};

export default function Statistics() {
  const ref = useScrollReveal();

  return (
    <section className="statistics-section" ref={ref}>
      <div className="section-header">
        <h2>Proven Results</h2>
        <p>Trusted by enterprises worldwide</p>
      </div>
      <div className="stats-grid">
        <Stat target={10} label="Million+ Automations Deployed" suffix="M+" />
        <Stat target={99.9} label="Uptime Guarantee" suffix="%" />
        <Stat target={150} label="API Integrations" suffix="+" />
        <Stat target={25} label="Thousand+ Customers" suffix="K+" />
      </div>
    </section>
  );
}
