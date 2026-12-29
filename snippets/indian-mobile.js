// Normalise an Indian mobile number typed into a form.
// Accepts +91, 91 or 0 prefixes and spaces/dashes; returns the
// bare 10-digit number, or null if it does not look valid.

function normaliseIndianMobile(input) {
  const digits = String(input ?? "").replace(/\D/g, "");
  const local =
    digits.startsWith("91") && digits.length === 12
      ? digits.slice(2)
      : digits.startsWith("0") && digits.length === 11
        ? digits.slice(1)
        : digits;
  return /^[6-9]\d{9}$/.test(local) ? local : null;
}

// Examples
// normaliseIndianMobile("+91 98765 43210") -> "9876543210"
// normaliseIndianMobile("09876543210")     -> "9876543210"
// normaliseIndianMobile("12345")           -> null

if (typeof module !== "undefined") {
  module.exports = { normaliseIndianMobile };
}
