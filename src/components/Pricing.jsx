import { useState, useRef, useMemo, useCallback } from 'react';
import { PRICING_DATA, CURRENCY_RATES } from '../data/pricing';
import { calculatePrice, formatPrice } from '../utils/pricingEngine';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Pricing.css';

export default function Pricing() {
  const ref = useScrollReveal();
  const [currency, setCurrency] = useState('USD');
  const [isAnnual, setIsAnnual] = useState(false);

  const handleCurrencyChange = useCallback((e) => {
    setCurrency(e.target.value);
  }, []);

  const handleBillingToggle = useCallback((annual) => {
    setIsAnnual(annual);
  }, []);

  const plans = useMemo(() => Object.entries(PRICING_DATA), []);

  return (
    <section id="pricing" className="pricing-section" ref={ref}>
      <div className="section-header">
        <h2>Simple, Transparent Pricing</h2>
        <p>Choose the perfect plan for your needs</p>
      </div>

      <div className="pricing-controls">
        <div className="billing-toggle">
          <button
            className={`toggle-btn ${!isAnnual ? 'active' : ''}`}
            onClick={() => handleBillingToggle(false)}
          >
            Monthly
          </button>
          <button
            className={`toggle-btn ${isAnnual ? 'active' : ''}`}
            onClick={() => handleBillingToggle(true)}
          >
            Annual
            <span className="discount-badge">Save 20%</span>
          </button>
        </div>

        <div className="currency-select">
          <select
            value={currency}
            onChange={handleCurrencyChange}
            className="currency-dropdown"
          >
            {Object.keys(CURRENCY_RATES).map((curr) => (
              <option key={curr} value={curr}>
                {curr}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="pricing-grid">
        {plans.map(([planName, planData]) => (
          <div
            key={planName}
            className={`pricing-card ${planData.highlighted ? 'highlighted' : ''}`}
          >
            {planData.highlighted && (
              <div className="popular-badge">Most Popular</div>
            )}

            <h3 className="plan-name">{planName}</h3>
            <p className="plan-description">{planData.description}</p>

            <div className="price-container">
              <div className="price" key={`${currency}-${isAnnual}`}>
                {formatPrice(calculatePrice(planData.base, currency, isAnnual), currency)}
              </div>
              <div className="price-period">
                {isAnnual ? '/year' : '/month'}
              </div>
            </div>

            <button className="plan-button">
              {planName === 'Enterprise' ? 'Contact Sales' : 'Get Started'}
            </button>

            <div className="features-list">
              {planData.features.map((feature, idx) => (
                <div key={idx} className="feature-item">
                  <span className="feature-check">✓</span>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
