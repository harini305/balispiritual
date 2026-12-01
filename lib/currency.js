export function formatPrice(pair, currency) {
  if (!pair || pair[currency] == null) return "Contact for price";
  const value = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(pair[currency]);
  return `${currency} ${value}`;
}
