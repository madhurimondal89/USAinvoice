import type { Metadata } from "next";
import HomeClient from "./HomeClient";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "https://usainvoice.invoicegenius.in/",
      "en-IN": "https://invoicegenius.in/",
      "x-default": "https://invoicegenius.in/",
    },
  },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
};

export default function HomePage() {
  return <HomeClient />;
}
