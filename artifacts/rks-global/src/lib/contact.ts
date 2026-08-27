export const WHATSAPP_NUMBER = "918750793248";

export function getWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_LINK = getWhatsAppUrl(
  "Hello RKS Global, I would like to learn more about your services."
);