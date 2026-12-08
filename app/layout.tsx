import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://usainvoice.invoicegenius.in"),
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
  },
  alternates: {
    canonical: "/",
  },
  title: {
    default: "USAinvoice — Free US Invoice & Packing Slip Generator",
    template: "%s | USAinvoice",
  },
  description:
    "Create US commercial invoices, quotes, POs and packing slips free in your browser. No sign-up, auto-save, instant PDF export.",
  keywords: [
    "free invoice generator",
    "commercial invoice maker",
    "quote and estimate generator",
    "purchase order template online",
    "work order generator",
    "credit memo template",
    "delivery note packing slip",
    "bill of lading pdf generator",
    "browser based invoice app",
    "no signup invoice pdf",
  ],
  authors: [{ name: "USAinvoice" }],
  creator: "USAinvoice",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://usainvoice.invoicegenius.in",
    title: "USAinvoice — Free US Invoice & Packing Slip Generator",
    description:
      "Create US commercial invoices, quotes, POs and packing slips free in your browser. No sign-up, auto-save, instant PDF export.",
    siteName: "USAinvoice",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "USAinvoice — Free US Invoice & Packing Slip Generator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "USAinvoice — Free US Invoice & Packing Slip Generator",
    description:
      "Create US commercial invoices, quotes, POs and packing slips free in your browser. No sign-up, instant PDF export.",
    images: ["/opengraph-image.png"],
  },
};

const softwareAppJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "USAinvoice",
  url: "https://usainvoice.invoicegenius.in",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Any (Web Browser)",
  inLanguage: "en-US",
  areaServed: ["US", "EU", "GB", "CA", "AU"],
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  description:
    "A 100% client-side web application to create, customize, print, and export 9 international business documents including Commercial Invoices, Quotes, Purchase Orders, Work Orders, Credit Memos, Payment Receipts, Delivery Notes, Shipping Orders, and Bills of Lading.",
  featureList: [
    "9 US/EU standard business document templates",
    "Real-time live document preview and Full View mode",
    "Client-side multi-page PDF export with repeating headers",
    "Tax Exclusive and Tax Inclusive per-item calculations",
    "LocalStorage auto-save drafts and JSON backup/restore",
    "Direct print-friendly layout",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
