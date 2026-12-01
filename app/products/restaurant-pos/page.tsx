import type { Metadata } from "next";
import { ProductLandingPage } from "@/components/landing/site-pages";
import { socialPreviewImage } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Restaurant POS",
  description:
    "Explore Klyvero Restaurant POS for orders, tables, menu management and kitchen workflows. Request a live product demo.",
  openGraph: {
    title: "Klyvero Restaurant POS",
    description:
      "A restaurant point-of-sale and management experience designed around the pace of service.",
    images: socialPreviewImage ? [socialPreviewImage] : undefined,
  },
  twitter: {
    card: socialPreviewImage ? "summary_large_image" : "summary",
    title: "Klyvero Restaurant POS",
    description:
      "A restaurant point-of-sale and management experience designed around the pace of service.",
    images: socialPreviewImage ? [socialPreviewImage] : undefined,
  },
};

export default function Page() {
  return <ProductLandingPage productKey="restaurant" />;
}
