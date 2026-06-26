import { useParallax } from '../hooks/useParallax';
import { usePageLoad } from '../hooks/usePageLoad';
import './Hero.css';

export default function Hero() {
  const { elementRef, offset } = useParallax(1.2);
  const isLoaded = usePageLoad();

  return (
    <section
      id="hero"
      className={`hero-section ${isLoaded ? 'hero-loaded' : ''}`}
      ref={elementRef}
    >
      <div
        className="hero-background"
        style={{
          transform: `translate(${offset.x}px, ${offset.y}px)`,
          willChange: 'transform'
        }}
      >
        <div className="gradient-blob blob-1"></div>
        <div className="gradient-blob blob-2"></div>
        <div className="gradient-blob blob-3"></div>
      </div>

      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-headline">
            Enterprise <span className="gradient-text">AI</span>
            <br />
            Automation Without Limits
          </h1>
          <p className="hero-subtext">
            Connect databases, automate workflows, and predict trends with
            <br />
            NeuraFlow's AI-powered enterprise platform. Built for scale.
          </p>

          <div className="hero-buttons">
            <button className="btn-primary">Start Free Trial</button>
            <button className="btn-secondary">
              <span className="play-icon">▶</span>
              Watch Demo
            </button>
          </div>

          <div className="hero-metrics">
            <div className="metric">
              <div className="metric-value">10M+</div>
              <div className="metric-label">Automations Deployed</div>
            </div>
            <div className="metric">
              <div className="metric-value">99.9%</div>
              <div className="metric-label">Uptime Guarantee</div>
            </div>
            <div className="metric">
              <div className="metric-value">150+</div>
              <div className="metric-label">Integrations</div>
            </div>
          </div>
        </div>

        <div
          className="hero-illustration"
          style={{
            transform: `translate(${offset.x * 0.5}px, ${offset.y * 0.5}px)`,
            willChange: 'transform'
          }}
        >
          <div className="dashboard-preview">
            <div className="dashboard-header"></div>
            <div className="dashboard-content">
              <div className="chart-placeholder chart-1"></div>
              <div className="chart-placeholder chart-2"></div>
              <div className="node-connection"></div>
              <div className="floating-card card-1"></div>
              <div className="floating-card card-2"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
