declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const trackWhatsAppClick = (location: string, label?: string) => {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: "whatsapp_click", location, label });
  window.gtag?.("event", "whatsapp_click", { location, label });
};
