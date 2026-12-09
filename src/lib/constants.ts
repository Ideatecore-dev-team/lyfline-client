export const WHATSAPP_NUMBER = "6281291578559";
export const WHATSAPP_MESSAGE = "Halo LYFLINE, saya ingin bertanya lebih lanjut mengenai layanan Anda. Bisa dibantu? Terima kasih.";
export const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
export const BASE_URL = "https://lyfline.id";


// Production unless NEXT_PUBLIC_SITE_URL points elsewhere (non-prod deploys stay out of search).
export const IS_PRODUCTION =
  !process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXT_PUBLIC_SITE_URL === "https://lyfline.id";
