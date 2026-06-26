export const PRICING_DATA = {
  Starter: {
    base: 19,
    description: 'Perfect for getting started',
    features: [
      'Up to 10 workflows',
      'Basic integrations',
      'Email support',
      '99% uptime SLA'
    ]
  },
  Professional: {
    base: 49,
    description: 'For growing teams',
    features: [
      'Unlimited workflows',
      '150+ integrations',
      'Priority support',
      '99.5% uptime SLA',
      'Advanced analytics',
      'Custom branding'
    ],
    highlighted: true
  },
  Enterprise: {
    base: 99,
    description: 'For large-scale operations',
    features: [
      'Everything in Pro',
      'Dedicated account manager',
      'Custom integrations',
      '99.99% uptime SLA',
      'Advanced security',
      'SSO & SAML',
      'On-premise option'
    ]
  }
};

export const CURRENCY_RATES = {
  USD: { symbol: '$', multiplier: 1 },
  EUR: { symbol: '€', multiplier: 0.92 },
  INR: { symbol: '₹', multiplier: 86 }
};

export const ANNUAL_DISCOUNT = 0.2; // 20% discount
