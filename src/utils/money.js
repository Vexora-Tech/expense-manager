const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

/** Format a number as Indian Rupees, e.g. ₹45,000 */
export function formatINR(value) {
  return inr.format(Number(value) || 0);
}

/** Format a stored created_at value as e.g. "18 Dec 2026" */
export function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
