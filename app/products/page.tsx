import type { Metadata } from "next";
import { ProductsPage } from "@/components/landing/site-pages";
import { socialPreviewImage } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore Klyvero restaurant POS and salon POS systems for managing orders, appointments, clients and daily operations.",
  openGraph: {
    title: "Klyvero Products",
    description:
      "Purpose-built point-of-sale and management experiences for restaurants and salons.",
    images: socialPreviewImage ? [socialPreviewImage] : undefined,
  },
  twitter: {
    card: socialPreviewImage ? "summary_large_image" : "summary",
    title: "Klyvero Products",
    description:
      "Purpose-built point-of-sale and management experiences for restaurants and salons.",
    images: socialPreviewImage ? [socialPreviewImage] : undefined,
  },
};

export default function Page() {
  return <ProductsPage />;
}
