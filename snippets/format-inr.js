// Format a rupee amount the Indian way, with the rupee sign.
// Indian grouping is lakh/crore style: 1,00,000 — not 100,000.
// Intl.NumberFormat with the "en-IN" locale handles that for us,
// so there is no need to write comma logic by hand.

const wholeRupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const withPaise = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

// Pass { paise: true } when the amount can have paise (e.g. a bill total).
// Returns "" for anything that is not a real number, so a broken value
// never shows up on a page as "NaN".
function formatINR(amount, options = {}) {
  const value = Number(amount);
  if (!Number.isFinite(value)) return "";
  return options.paise ? withPaise.format(value) : wholeRupees.format(value);
}

// Example:
// formatINR(499)                    -> "₹499"
// formatINR(100000)                 -> "₹1,00,000"
// formatINR(1234.5, { paise: true }) -> "₹1,234.50"
// formatINR("abc")                  -> ""

module.exports = { formatINR };
