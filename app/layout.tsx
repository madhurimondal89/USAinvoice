import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#4f46e5",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://usainvoice.invoicegenius.in"),
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  title: {
    default: "USAinvoice — Free US Invoice & Packing Slip Generator",
    template: "%s | USAinvoice",
  },
  description:
    "Create US commercial invoices, quotes, POs and packing slips free in your browser. No sign-up, auto-save, instant PDF export.",
  authors: [{ name: "USAinvoice" }],
  creator: "USAinvoice",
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

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://usainvoice.invoicegenius.in/#organization",
  name: "USAinvoice",
  alternateName: ["USAinvoice by InvoiceGenius", "InvoiceGenius USA"],
  url: "https://usainvoice.invoicegenius.in/",
  logo: "https://usainvoice.invoicegenius.in/icon.svg",
  disambiguatingDescription:
    "Free browser-based US, UK, and European commercial invoice, quote, purchase order, and packing slip generator (distinct from InvoiceGenius India at invoicegenius.in, which specializes in Indian GST, UPI QR, and Hand Bill invoicing).",
  parentOrganization: {
    "@type": "Organization",
    name: "InvoiceGenius",
    url: "https://invoicegenius.in/",
  },
  sameAs: ["https://invoicegenius.in/"],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://usainvoice.invoicegenius.in/#website",
  name: "USAinvoice",
  alternateName: "USAinvoice — Free US Invoice & Packing Slip Generator",
  url: "https://usainvoice.invoicegenius.in/",
  inLanguage: "en-US",
  publisher: {
    "@id": "https://usainvoice.invoicegenius.in/#organization",
  },
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate:
        "https://usainvoice.invoicegenius.in/generator?type={search_term_string}",
    },
    "query-input": "required name=search_term_string",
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
  screenshot: "https://usainvoice.invoicegenius.in/opengraph-image.png",
  publisher: {
    "@id": "https://usainvoice.invoicegenius.in/#organization",
  },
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
