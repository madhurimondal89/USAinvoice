import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "/generator",
  },
  title: "Document Generator — Create Invoices, Quotes, POs & Packing Slips",
  description:
    "Interactive browser-based generator for Commercial Invoices, Quotes/Estimates, Purchase Orders, Work Orders, Credit Memos, Payment Receipts, Delivery Notes, and Bills of Lading with instant PDF export.",
};

export default function GeneratorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
