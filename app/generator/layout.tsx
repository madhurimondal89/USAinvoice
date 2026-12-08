import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "/generator",
  },
  title: "Free US Invoice & Document Generator",
  description:
    "Generate US commercial invoices, quotes, POs, work orders, credit memos, receipts, and bills of lading free with instant PDF export.",
};

export default function GeneratorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
