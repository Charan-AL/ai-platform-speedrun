import { useScrollReveal } from '../hooks/useScrollReveal';
import './CTA.css';

export default function CTA() {
  const ref = useScrollReveal();

  return (
    <section className="cta-section" ref={ref}>
      <div className="cta-container">
        <h2 className="cta-heading">Ready to transform your business?</h2>
        <p className="cta-subtext">
          Join thousands of enterprises automating their workflows with NeuraFlow AI.
        </p>
        <div className="cta-buttons">
          <button className="btn-cta-primary">Start Your Free Trial</button>
          <button className="btn-cta-secondary">Schedule a Demo</button>
        </div>
      </div>
    </section>
  );
}
