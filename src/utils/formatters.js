export const PRODUCT_CATEGORIES = [
  'Laptops',
  'Smartphones',
  'Audio',
  'Accessories',
  'Wearables',
];

/**
 * Formats a numeric price as USD currency (e.g., 1099 -> "$1,099.00").
 */
export function formatPrice(price) {
  const numericPrice = Number(price);
  if (Number.isNaN(numericPrice)) {
    return '$0.00';
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(numericPrice);
}

/**
 * Converts camelCase specification keys (e.g., "batteryLife") into readable labels.
 */
export function formatSpecLabel(key) {
  if (!key) {
    return '';
  }
  const spaced = String(key).replace(/([A-Z])/g, ' $1').trim();
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}
