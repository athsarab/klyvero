import type { Metadata } from "next";
import { PortfolioPage } from "@/components/landing/site-pages";
import { socialPreviewImage } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore illustrative Klyvero project concepts for restaurant POS, salon management, business websites and custom applications.",
  openGraph: {
    title: "Klyvero Portfolio",
    description:
      "Illustrative project concepts showing how Klyvero approaches useful digital experiences.",
    images: socialPreviewImage ? [socialPreviewImage] : undefined,
  },
  twitter: {
    card: socialPreviewImage ? "summary_large_image" : "summary",
    title: "Klyvero Portfolio", 
    description:
      "Illustrative project concepts showing how Klyvero approaches useful digital experiences.",
    images: socialPreviewImage ? [socialPreviewImage] : undefined,
  },
}; 

export default function Page() {
  return <PortfolioPage />;
}
