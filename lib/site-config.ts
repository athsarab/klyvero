const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const siteMetadataBase = configuredSiteUrl
  ? new URL(configuredSiteUrl)
  : undefined;

export const socialPreviewImage = siteMetadataBase
  ? new URL("/lg2.jpeg", siteMetadataBase)
  : undefined;

export function getWhatsAppUrl(message: string) {
  const phoneNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "");
  const recipient = phoneNumber ? `https://wa.me/${phoneNumber}` : "https://wa.me/";

  return `${recipient}?text=${encodeURIComponent(message)}`;
}
