import { useParallax } from '../hooks/useParallax';
import { usePageLoad } from '../hooks/usePageLoad';
import { useCountUp } from '../hooks/useCountUp';
import cogIcon from '../assets/cog-8-tooth.svg';
import linkIcon from '../assets/link.svg';
import chartIcon from '../assets/chart-pie.svg';
import arrowTrendingIcon from '../assets/arrow-trending-up.svg';
import './Hero.css';

export default function Hero() {
  const { elementRef, offset } = useParallax(1.2);
  const isLoaded = usePageLoad();
  const automations = useCountUp(isLoaded ? 10000000 : 0, 1500);
  const uptime = useCountUp(isLoaded ? 999 : 0, 1500);
  const integrations = useCountUp(isLoaded ? 150 : 0, 1500);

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
            Automation
          </h1>
          <p className="hero-subtext">
            Automate workflows, connect enterprise systems,
            <br />
            and unlock AI-driven insights from your data.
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
              <div className="metric-value">{automations > 0 ? `${(automations / 1000000).toFixed(1)}M+` : '0'}</div>
              <div className="metric-label">Automations Deployed</div>
            </div>
            <div className="metric">
              <div className="metric-value">{uptime > 0 ? `${(uptime / 10).toFixed(1)}%` : '0%'}</div>
              <div className="metric-label">Uptime Guarantee</div>
            </div>
            <div className="metric">
              <div className="metric-value">{Math.round(integrations)}+</div>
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
          <div className="dashboard-container">
            <div className="dashboard-frame">
              <div className="dashboard-header">
                <div className="header-dots">
                  <div className="dot"></div>
                  <div className="dot"></div>
                  <div className="dot"></div>
                </div>
                <div className="header-title">NeuraFlow Dashboard</div>
              </div>

              <div className="dashboard-body">
                <div className="workflow-section">
                  <h3 className="workflow-title">AI Workflow Pipeline</h3>
                  <div className="workflow-nodes">
                    <div className="workflow-node node-crm">
                      <img src={chartIcon} alt="CRM" className="node-icon" />
                      <div className="node-label">CRM</div>
                    </div>
                    <div className="connection-line line-1"></div>
                    <div className="workflow-node node-ai">
                      <img src={cogIcon} alt="AI Engine" className="node-icon ai-pulse" />
                      <div className="node-label">AI Engine</div>
                    </div>
                    <div className="connection-line line-2"></div>
                    <div className="workflow-node node-data">
                      <img src={linkIcon} alt="Process" className="node-icon" />
                      <div className="node-label">Process</div>
                    </div>
                    <div className="connection-line line-3"></div>
                    <div className="workflow-node node-analytics">
                      <img src={arrowTrendingIcon} alt="Analytics" className="node-icon" />
                      <div className="node-label">Analytics</div>
                    </div>
                  </div>
                </div>

                <div className="metrics-grid">
                  <div className="kpi-card kpi-1">
                    <div className="kpi-header">
                      <span className="kpi-label">Automations</span>
                      <span className="status-badge">Active</span>
                    </div>
                    <div className="kpi-value">2,847</div>
                    <div className="kpi-chart">
                      <div className="chart-bar bar-1"></div>
                      <div className="chart-bar bar-2"></div>
                      <div className="chart-bar bar-3"></div>
                      <div className="chart-bar bar-4"></div>
                    </div>
                  </div>

                  <div className="kpi-card kpi-2">
                    <div className="kpi-header">
                      <span className="kpi-label">Success Rate</span>
                      <span className="status-badge success">98.7%</span>
                    </div>
                    <div className="progress-ring">
                      <svg className="ring-svg" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="40" className="ring-bg"></circle>
                        <circle cx="50" cy="50" r="40" className="ring-progress"></circle>
                      </svg>
                      <div className="ring-text">98.7%</div>
                    </div>
                  </div>

                  <div className="kpi-card kpi-3">
                    <div className="kpi-header">
                      <span className="kpi-label">Revenue Impact</span>
                      <span className="status-badge positive">+24%</span>
                    </div>
                    <div className="mini-chart">
                      <div className="chart-line"></div>
                      <div className="chart-fill"></div>
                    </div>
                  </div>
                </div>

                <div className="activity-panel">
                  <div className="activity-header">
                    <h4 className="activity-title">Live Activity</h4>
                    <div className="activity-indicator">
                      <span className="pulse-dot"></span>
                      Live
                    </div>
                  </div>
                  <div className="activity-items">
                    <div className="activity-item item-1">
                      <div className="item-icon">✓</div>
                      <div className="item-text">
                        <div className="item-action">Workflow executed</div>
                        <div className="item-time">2s ago</div>
                      </div>
                    </div>
                    <div className="activity-item item-2">
                      <div className="item-icon">✓</div>
                      <div className="item-text">
                        <div className="item-action">Data processed</div>
                        <div className="item-time">12s ago</div>
                      </div>
                    </div>
                    <div className="activity-item item-3">
                      <div className="item-icon">✓</div>
                      <div className="item-text">
                        <div className="item-action">Report generated</div>
                        <div className="item-time">34s ago</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="floating-widgets">
                  <div className="widget widget-1">
                    <div className="widget-value">847</div>
                    <div className="widget-label">Tasks</div>
                  </div>
                  <div className="widget widget-2">
                    <div className="widget-value">156</div>
                    <div className="widget-label">APIs</div>
                  </div>
                  <div className="widget widget-3">
                    <div className="widget-value">24/7</div>
                    <div className="widget-label">Uptime</div>
                  </div>
                </div>
              </div>

              <div className="floating-notification">
                <div className="notification-icon">✓</div>
                <div className="notification-content">
                  <div className="notification-title">AI Report Complete</div>
                  <div className="notification-time">Now</div>
                </div>
              </div>

              <div className="floating-kpi">
                <div className="floating-value">+18%</div>
                <div className="floating-label">Efficiency</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
