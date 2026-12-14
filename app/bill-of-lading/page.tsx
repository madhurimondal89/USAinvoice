import type { Metadata } from "next";
import DocumentLandingTemplate from "../components/DocumentLandingTemplate";
import { DOCUMENT_LANDING_PAGES } from "../lib/documentLandingConfig";

const config = DOCUMENT_LANDING_PAGES["bill-of-lading"];

export const metadata: Metadata = {
  alternates: { canonical: `/${config.slug}` },
  title: config.metaTitle,
  description: config.metaDescription,
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

export default function BillOfLadingPage() {
  return <DocumentLandingTemplate config={config} />;
}
