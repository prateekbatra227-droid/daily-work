// Build a tap-to-chat WhatsApp link with a pre-filled message.
// Useful for "order on WhatsApp" buttons: the customer just taps send.

function whatsappLink(phone, message = "") {
  // Keep digits only, so "+91 98XXX XXXXX" and "9198XXXXXXXX" both work.
  const digits = String(phone).replace(/\D/g, "");
  if (digits.length < 10) {
    throw new Error("Phone number looks too short: " + phone);
  }
  const base = "https://wa.me/" + digits;
  return message ? base + "?text=" + encodeURIComponent(message) : base;
}

// Example:
// whatsappLink("91XXXXXXXXXX", "Hi! I want to order a Google review card.")
// -> "https://wa.me/91XXXXXXXXXX?text=Hi!%20I%20want%20to%20order..."
