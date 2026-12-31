export const WHATSAPP_NUMBER = "6281291578559";
export const WHATSAPP_MESSAGE = "Halo LYFLINE, saya ingin bertanya lebih lanjut mengenai layanan Anda. Bisa dibantu? Terima kasih.";
export const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

export function buildPartnerWhatsAppHref(hospitalName: string, lang: "id" | "en" = "id"): string {
  const message =
    lang === "en"
      ? `Hello LYFLINE, I would like to consult about treatment at ${hospitalName}`
      : `Halo LYFLINE, saya ingin konsultasi untuk berobat di ${hospitalName}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
export const BASE_URL = "https://lyfline.id";


// Production unless NEXT_PUBLIC_SITE_URL points elsewhere (non-prod deploys stay out of search).
export const IS_PRODUCTION =
  !process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXT_PUBLIC_SITE_URL === "https://lyfline.id";
