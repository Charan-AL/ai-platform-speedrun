import { CURRENCY_RATES, ANNUAL_DISCOUNT } from '../data/pricing';

export function calculatePrice(basePrice, currency, isAnnual) {
  const rate = CURRENCY_RATES[currency];
  if (!rate) throw new Error(`Unsupported currency: ${currency}`);

  let price = basePrice * rate.multiplier;

  if (isAnnual) {
    price = price * 12 * (1 - ANNUAL_DISCOUNT);
  }

  return Math.round(price);
}

export function formatPrice(price, currency) {
  const symbol = CURRENCY_RATES[currency]?.symbol || '$';
  return `${symbol}${price}`;
}

export function getDisplayPrice(basePrice, currency, isAnnual) {
  const price = calculatePrice(basePrice, currency, isAnnual);
  const formatted = formatPrice(price, currency);
  const period = isAnnual ? '/year' : '/month';
  return `${formatted}${period}`;
}
