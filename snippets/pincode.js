// Validate an Indian PIN code typed into a form.
// A PIN code is exactly 6 digits and never starts with 0.
// Spaces people type by mistake ("125 001") are removed first.

function cleanPincode(input) {
  return String(input ?? "").replace(/\s+/g, "");
}

function isValidPincode(input) {
  return /^[1-9][0-9]{5}$/.test(cleanPincode(input));
}

// Example:
// isValidPincode("125001")  -> true
// isValidPincode("125 001") -> true  (space removed)
// isValidPincode("012500")  -> false (starts with 0)
// isValidPincode("12501")   -> false (only 5 digits)

module.exports = { cleanPincode, isValidPincode };
