import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About USAinvoice",
  description:
    "Learn about USAinvoice — a free, privacy-first, browser-based US & EU business invoice, quote, purchase order, and packing slip generator by InvoiceGenius.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-indigo-600" style={{ fontFamily: "Pacifico, serif" }}>
            USAinvoice
          </Link>
          <nav className="flex items-center gap-6 text-sm font-medium">
            <Link href="/guide" className="text-gray-700 hover:text-indigo-600">Guide</Link>
            <Link href="/generator" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
              Open Generator
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">About USAinvoice</h1>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 space-y-6 text-gray-700 leading-relaxed">
          <p>
            <strong>USAinvoice</strong> is a free, 100% browser-based business document generator built for freelancers, contractors, small businesses, and logistics teams across the United States, United Kingdom, Canada, Australia, and Europe.
          </p>
          <p>
            Unlike traditional cloud invoicing platforms that require account creation, monthly subscriptions, or uploading sensitive client records to remote servers, USAinvoice runs entirely in your browser. Your drafts are auto-saved locally using <code className="bg-gray-100 px-1.5 py-0.5 rounded text-sm">localStorage</code>, and multi-page PDFs are generated directly on your device.
          </p>
          <h2 className="text-2xl font-semibold text-gray-900 pt-2">What We Support</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>9 standard business documents: Commercial Invoices, Quotes/Estimates, Purchase Orders (PO), Work Orders, Credit Notes/Memos, Payment Receipts, Delivery Notes/Packing Slips, Shipping Orders, and Bills of Lading (BOL).</li>
            <li>US Sales Tax (Tax Exclusive) and EU/UK VAT (Tax Inclusive) per-item tax calculations.</li>
            <li>Multi-currency support including USD ($), EUR (€), GBP (£), CAD, AUD, and more.</li>
            <li>US Letter, Legal, A4, and A3 paper sizes with automatic multi-page repeating headers.</li>
          </ul>
          <h2 className="text-2xl font-semibold text-gray-900 pt-2">Part of InvoiceGenius</h2>
          <p>
            USAinvoice is the international (`en-US`) edition of{" "}
            <a href="https://invoicegenius.in/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">
              InvoiceGenius
            </a>
            . If you are looking for Indian GST tax invoicing (CGST/SGST/IGST, HSN/SAC codes), UPI QR payment codes, or Hand Bill / Kachha Bill formats, please visit{" "}
            <a href="https://invoicegenius.in/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">
              invoicegenius.in
            </a>.
          </p>
        </div>
      </main>

      <footer className="bg-white border-t py-6 text-center text-sm text-gray-500">
        <div className="max-w-5xl mx-auto px-4 flex flex-wrap justify-center gap-6">
          <Link href="/" className="hover:text-indigo-600">Home</Link>
          <Link href="/about" className="hover:text-indigo-600 font-medium text-gray-900">About</Link>
          <Link href="/privacy" className="hover:text-indigo-600">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-indigo-600">Terms of Service</Link>
          <Link href="/contact" className="hover:text-indigo-600">Contact</Link>
        </div>
      </footer>
    </div>
  );
}
