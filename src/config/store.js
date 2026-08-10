// -----------------------------------------------------------------------
// STORE CONFIGURATION
// Replace these placeholder values with real Fashion Darbaar business
// details before going live. Nothing here is invented as fact anywhere
// else in the app — every page reads from this single source of truth.
// -----------------------------------------------------------------------

export const STORE_NAME = "Fashion Darbaar";
export const STORE_TAGLINE = "Style That Speaks.";

// Replace with the real WhatsApp business number, digits only,
// including country code, e.g. "919876543210".
export const WHATSAPP_NUMBER = "0000000000";

// Replace with the real store email address.
export const EMAIL_ADDRESS = "hello@fashiondarbaar.example";

// City-level location only — replace with the exact shop address once provided.
export const STORE_CITY = "Bhopal, Madhya Pradesh, India";

export const SOCIAL_LINKS = {
  instagram: "https://instagram.com/",
  facebook: "https://facebook.com/",
};

/**
 * Builds a WhatsApp deep link with a pre-filled message.
 * Falls back to a generic greeting when no product context is given.
 */
export function getWhatsAppLink(message) {
  const text = message || `Hello ${STORE_NAME}, I'd like to know more about your collection.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function getProductWhatsAppMessage(product) {
  return `Hello ${STORE_NAME}, I am interested in ${product.name}. Please share the price and availability.`;
}
