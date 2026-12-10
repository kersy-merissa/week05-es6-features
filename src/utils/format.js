// Small pure helpers (named exports).
export const CURRENCY = "RWF";

export function formatPrice(amount, currency = CURRENCY) {
  return `${amount.toLocaleString("en-US")} ${currency}`;
}

export function pluralize(count, word) {
  return `${count} ${word}${count === 1 ? "" : "s"}`;
}