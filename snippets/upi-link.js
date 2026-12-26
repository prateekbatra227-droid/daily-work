// Build a UPI payment link that opens any UPI app with amount filled in.
// Useful for "pay advance" buttons: customer just enters their UPI PIN.

function upiLink(upiId, payeeName, amount, note = "") {
  if (!/^[\w.\-]{2,}@[a-zA-Z]{2,}$/.test(String(upiId))) {
    throw new Error("UPI id looks wrong: " + upiId);
  }
  const value = Number(amount);
  if (!Number.isFinite(value) || value <= 0) {
    throw new Error("Amount must be more than zero: " + amount);
  }
  const params = new URLSearchParams({
    pa: upiId,
    pn: payeeName,
    am: value.toFixed(2),
    cu: "INR",
  });
  if (note) params.set("tn", note);
  return "upi://pay?" + params.toString();
}

// Example:
// upiLink("shop@okbank", "My Shop", 200, "Order advance")
// -> "upi://pay?pa=shop%40okbank&pn=My+Shop&am=200.00&cu=INR&tn=Order+advance"
