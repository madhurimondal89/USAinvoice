import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "/generator",
  },
  title: "Free US Invoice & Document Generator",
  description:
    "Generate US commercial invoices, quotes, POs, work orders, credit memos, receipts, and bills of lading free with instant PDF export.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://usainvoice.invoicegenius.in/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Document Generator",
      item: "https://usainvoice.invoicegenius.in/generator",
    },
  ],
};

export default function GeneratorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {children}
    </>
  );
}
