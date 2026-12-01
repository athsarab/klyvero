import type { Metadata } from "next";
import { AboutPage } from "@/components/landing/site-pages";
import { socialPreviewImage } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Klyvero, a software company building professional websites and intelligent business software.",
  openGraph: {
    title: "About Klyvero",
    description:
      "Technology that moves business forward. Get to know the Klyvero approach.",
    images: socialPreviewImage ? [socialPreviewImage] : undefined,
  },
  twitter: {
    card: socialPreviewImage ? "summary_large_image" : "summary",
    title: "About Klyvero",
    description:
      "Technology that moves business forward. Get to know the Klyvero approach.",
    images: socialPreviewImage ? [socialPreviewImage] : undefined,
  },
};

export default function Page() {
  return <AboutPage />;
}
