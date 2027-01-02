// Clean and check the shape of a UPI ID typed into a form,
// e.g. "  Name@OkHDFC " -> "name@okhdfc".
// This only checks the format — it cannot tell whether the
// account behind the ID actually exists.

function cleanUpiId(input) {
  if (typeof input !== "string") return null;
  const id = input.trim().toLowerCase();
  // Local part: letters, digits, dot, dash, underscore (min 2 chars).
  // Handle after @: letters only, like okhdfc, paytm, ybl, upi.
  const ok = /^[a-z0-9][a-z0-9._-]{1,}@[a-z]{2,}$/.test(id);
  return ok ? id : null;
}

// Examples:
// cleanUpiId("  Name@OkHDFC ")  -> "name@okhdfc"
// cleanUpiId("9876543210@paytm") -> "9876543210@paytm"
// cleanUpiId("name@")            -> null
// cleanUpiId("just-a-name")      -> null
