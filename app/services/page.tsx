import type { Metadata } from "next";
import { ServicesPage } from "@/components/landing/site-pages";
import { socialPreviewImage } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Professional business website development, restaurant and salon POS systems, and custom web application development by Klyvero.",
  openGraph: {
    title: "Klyvero Services",
    description:
      "Professional websites and intelligent business software designed around your workflows.",
    images: socialPreviewImage ? [socialPreviewImage] : undefined,
  },
  twitter: {
    card: socialPreviewImage ? "summary_large_image" : "summary",
    title: "Klyvero Services",
    description:
      "Professional websites and intelligent business software designed around your workflows.",
    images: socialPreviewImage ? [socialPreviewImage] : undefined,
  },
};

export default function Page() {
  return <ServicesPage />;
}
