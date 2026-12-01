import type { Metadata } from "next";
import { ContactPage } from "@/components/landing/site-pages";
import { socialPreviewImage } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Klyvero about a business website, restaurant or salon POS system, or custom web application.",
  openGraph: {
    title: "Contact Klyvero",
    description:
      "Tell Klyvero what your business needs and start a project enquiry.",
    images: socialPreviewImage ? [socialPreviewImage] : undefined,
  },
  twitter: {
    card: socialPreviewImage ? "summary_large_image" : "summary",
    title: "Contact Klyvero",
    description:
      "Tell Klyvero what your business needs and start a project enquiry.",
    images: socialPreviewImage ? [socialPreviewImage] : undefined,
  },
};

export default function Page() {
  return <ContactPage />;
}
