import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "/guide",
  },
  title: "User Guide — Create & Export Invoices",
  description:
    "Step-by-step guide to creating US commercial invoices, quotes, POs, and shipping documents with custom tax rates, themes, and JSON backups.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
};

const howToJsonLd = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to Create and Export a Business Invoice or Document with USAinvoice",
  description:
    "Create professional US/EU standard business documents free in your browser without signing up.",
  step: [
    {
      "@type": "HowToStep",
      name: "Choose Your Document Type",
      text: "Select from 9 document types including Commercial Invoice, Quote/Estimate, Purchase Order, Work Order, Credit Note, Payment Receipt, Delivery Note, Shipping Order, or Bill of Lading.",
    },
    {
      "@type": "HowToStep",
      name: "Enter Company, Party & Currency Details",
      text: "Fill in your company details, upload your logo, enter client or vendor info, and pick your currency and date format.",
    },
    {
      "@type": "HowToStep",
      name: "Add Line Items & Tax Mode",
      text: "Add items or services with quantities, unit prices, and per-item tax rates using Tax Exclusive or Tax Inclusive calculation.",
    },
    {
      "@type": "HowToStep",
      name: "Customize Design & Presets",
      text: "Apply one-click visual theme presets (Bold Indigo, Minimal Modern, Classic Corporate, Emerald Executive) or customize colors, fonts, and watermarks.",
    },
    {
      "@type": "HowToStep",
      name: "Preview, Print, Export PDF or Backup JSON",
      text: "Inspect the live preview or Full View, print directly, export a multi-page PDF with repeating headers, or download a JSON backup.",
    },
  ],
};

export default function GuideLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }}
      />
      {children}
    </>
  );
}
