import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy" },
  title: "Privacy Policy",
  description:
    "USAinvoice Privacy Policy. Learn how our 100% client-side invoice generator keeps your company, client, and financial data private on your device.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
};

export default function PrivacyPage() {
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
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
        <p className="text-sm text-gray-500 mb-6">Last updated: December 14, 2026</p>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 space-y-6 text-gray-700 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">1. Client-Side Data Processing</h2>
            <p>
              USAinvoice operates 100% client-side in your web browser. We do not require registration, and we do not collect, transmit, or store your company details, client addresses, line items, logos, signatures, or exported PDFs on our servers.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">2. Local Storage &amp; Backups</h2>
            <p>
              To prevent accidental data loss, document drafts and customization preferences are saved locally in your browser&apos;s <code className="bg-gray-100 px-1.5 py-0.5 rounded text-sm">localStorage</code>. You have full control over this data and can export it as a JSON backup or clear it at any time via your browser settings or the generator controls.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">3. Server Logs &amp; Third-Party Resources</h2>
            <p>
              Standard web server access logs (such as IP address, user-agent, and requested URL) may be processed temporarily by our hosting and CDN infrastructure for security, caching, and reliability. External stylesheets or fonts loaded by your browser are subject to their respective providers&apos; privacy policies.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">4. Contact</h2>
            <p>
              If you have questions about this Privacy Policy, please reach out via our{" "}
              <Link href="/contact" className="text-indigo-600 hover:underline font-medium">Contact page</Link>.
            </p>
          </section>
        </div>
      </main>

      <footer className="bg-white border-t py-6 text-center text-sm text-gray-500">
        <div className="max-w-5xl mx-auto px-4 flex flex-wrap justify-center gap-6">
          <Link href="/" className="hover:text-indigo-600">Home</Link>
          <Link href="/about" className="hover:text-indigo-600">About</Link>
          <Link href="/privacy" className="hover:text-indigo-600 font-medium text-gray-900">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-indigo-600">Terms of Service</Link>
          <Link href="/contact" className="hover:text-indigo-600">Contact</Link>
        </div>
      </footer>
    </div>
  );
}
