import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact & Support",
  description:
    "Contact the USAinvoice team for support, feedback, or questions about our free US & EU business document generator.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
};

export default function ContactPage() {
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
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Contact &amp; Support</h1>
        <p className="text-gray-600 mb-8">
          Need help with US commercial invoices, packing slips, tax settings, or PDF exports? Review our self-service resources below or connect with the InvoiceGenius team.
        </p>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 space-y-8 text-gray-700 leading-relaxed">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-gray-200 rounded-lg p-5 bg-gray-50">
              <h2 className="text-lg font-semibold text-gray-900 mb-2">Documentation &amp; Billing Guide</h2>
              <p className="text-sm text-gray-600 mb-3">
                Step-by-step instructions on choosing between the 9 document templates, configuring US Sales Tax vs. EU/UK VAT, and exporting JSON backups.
              </p>
              <Link href="/guide" className="text-indigo-600 hover:underline text-sm font-medium">
                Read the Complete User Guide →
              </Link>
            </div>
            <div className="border border-gray-200 rounded-lg p-5 bg-gray-50">
              <h2 className="text-lg font-semibold text-gray-900 mb-2">InvoiceGenius Ecosystem</h2>
              <p className="text-sm text-gray-600 mb-3">
                USAinvoice is maintained under the InvoiceGenius product family. For Indian GST, UPI QR, and Hand Bill support, visit our main regional platform.
              </p>
              <a
                href="https://invoicegenius.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 hover:underline text-sm font-medium"
              >
                Visit InvoiceGenius India →
              </a>
            </div>
          </div>

          <section className="border-t border-gray-200 pt-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-3">Quick Troubleshooting</h2>
            <ul className="list-disc pl-5 space-y-2 text-sm text-gray-700">
              <li>
                <strong>Missing drafts?</strong> Drafts are stored in your browser&apos;s <code className="bg-gray-100 px-1.5 py-0.5 rounded">localStorage</code>. Using incognito mode or clearing site data removes local drafts—always export a JSON backup for long-term records.
              </li>
              <li>
                <strong>PDF layout issues?</strong> Switch between US Letter and A4 in the preview toolbar to match your regional printer or client requirements.
              </li>
              <li>
                <strong>Privacy &amp; Compliance:</strong> Because USAinvoice never transmits your financial data to a server, we cannot recover deleted browser drafts on your behalf. See our{" "}
                <Link href="/privacy" className="text-indigo-600 hover:underline">Privacy Policy</Link> and{" "}
                <Link href="/terms" className="text-indigo-600 hover:underline">Terms of Service</Link> for full details.
              </li>
            </ul>
          </section>
        </div>
      </main>

      <footer className="bg-white border-t py-6 text-center text-sm text-gray-500">
        <div className="max-w-5xl mx-auto px-4 flex flex-wrap justify-center gap-6">
          <Link href="/" className="hover:text-indigo-600">Home</Link>
          <Link href="/about" className="hover:text-indigo-600">About</Link>
          <Link href="/privacy" className="hover:text-indigo-600">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-indigo-600">Terms of Service</Link>
          <Link href="/contact" className="hover:text-indigo-600 font-medium text-gray-900">Contact</Link>
        </div>
      </footer>
    </div>
  );
}
