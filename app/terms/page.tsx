import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/terms" },
  title: "Terms of Service",
  description:
    "Terms of Service for USAinvoice — free browser-based US & EU commercial invoice, quote, purchase order, and packing slip generator.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
};

export default function TermsPage() {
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
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Terms of Service</h1>
        <p className="text-sm text-gray-500 mb-6">Last updated: December 14, 2026</p>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 space-y-6 text-gray-700 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">1. Acceptance of Terms</h2>
            <p>
              By accessing and using USAinvoice (https://usainvoice.invoicegenius.in/), you agree to these Terms of Service. If you do not agree, please discontinue use of the application.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">2. Free &amp; As-Is Service</h2>
            <p>
              USAinvoice is provided free of charge on an &quot;as-is&quot; and &quot;as-available&quot; basis without warranties of any kind, either express or implied.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">3. Tax &amp; Legal Compliance</h2>
            <p>
              You are solely responsible for verifying the accuracy of calculations, tax rates (US Sales Tax, EU/UK VAT, or other regional taxes), and legal compliance of any invoices, purchase orders, bills of lading, or other business documents generated using this tool.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">4. User Data &amp; Backups</h2>
            <p>
              Because USAinvoice stores drafts locally in your browser&apos;s <code className="bg-gray-100 px-1.5 py-0.5 rounded text-sm">localStorage</code>, clearing your browser data will remove unsaved drafts. We recommend exporting JSON backups for important records.
            </p>
          </section>
        </div>
      </main>

      <footer className="bg-white border-t py-6 text-center text-sm text-gray-500">
        <div className="max-w-5xl mx-auto px-4 flex flex-wrap justify-center gap-6">
          <Link href="/" className="hover:text-indigo-600">Home</Link>
          <Link href="/about" className="hover:text-indigo-600">About</Link>
          <Link href="/privacy" className="hover:text-indigo-600">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-indigo-600 font-medium text-gray-900">Terms of Service</Link>
          <Link href="/contact" className="hover:text-indigo-600">Contact</Link>
        </div>
      </footer>
    </div>
  );
}
