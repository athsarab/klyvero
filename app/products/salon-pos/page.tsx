import type { Metadata } from "next";
import { ProductLandingPage } from "@/components/landing/site-pages";
import { socialPreviewImage } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Salon POS",
  description:
    "Explore Klyvero Salon POS for appointment planning, client details, staff schedules and salon checkout. Request a live product demo.",
  openGraph: {
    title: "Klyvero Salon POS",
    description:
      "A salon point-of-sale and appointment management experience built for service businesses.",
    images: socialPreviewImage ? [socialPreviewImage] : undefined,
  },
  twitter: {
    card: socialPreviewImage ? "summary_large_image" : "summary",
    title: "Klyvero Salon POS",
    description:
      "A salon point-of-sale and appointment management experience built for service businesses.",
    images: socialPreviewImage ? [socialPreviewImage] : undefined,
  },
};

export default function Page() {
  return <ProductLandingPage productKey="salon" />;
}
