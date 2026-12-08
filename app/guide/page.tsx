'use client';

import Link from 'next/link';

export default function GuidePage() {
  const steps = [
    {
      step: '1',
      title: 'Choose Your Document Type',
      icon: 'ri-file-list-3-line',
      color: 'bg-indigo-600',
      description:
        'Start from the Generator and pick one of 9 international document types. Each type automatically adapts its labels, dates, transport fields, and signature blocks.',
      tips: [
        'Commercial Invoice: Standard billing with bank/payment details & due date.',
        'Quote / Estimate: Includes "Valid Until" date and Client Acceptance signature.',
        'Purchase Order (PO): Shows Vendor/Supplier & Expected Delivery date.',
        'Delivery Note / Packing Slip & Bill of Lading (BOL): Adds Shipment & Transport details and dual carrier/recipient sign-off.',
        'Payment Receipt: Displays a green "PAID" confirmation banner.'
      ]
    },
    {
      step: '2',
      title: 'Enter Company, Party & Currency Details',
      icon: 'ri-building-line',
      color: 'bg-blue-600',
      description:
        'Fill in your company name, address, contact info, and upload your logo. Add Client, Vendor, or Consignee details and choose your currency & date format.',
      tips: [
        'Use "Same as billing address" to copy billing details to shipping automatically.',
        'Supports USD ($), EUR (€), GBP (£), BDT (৳), INR (₹), and custom formats.'
      ]
    },
    {
      step: '3',
      title: 'Add Line Items & Tax Mode',
      icon: 'ri-calculator-line',
      color: 'bg-emerald-600',
      description:
        'Add products, tasks, or services with quantity, unit price, and per-item tax rates. Totals update in real time.',
      tips: [
        'Toggle between "Tax Exclusive" (tax added on top) and "Tax Inclusive" (tax extracted from unit price).',
        'Use the 0%, 5%, 10%, 20% quick chips or type any custom tax percentage.'
      ]
    },
    {
      step: '4',
      title: 'Customize Design & Visual Presets',
      icon: 'ri-palette-line',
      color: 'bg-purple-600',
      description:
        'Open the Customize Design tab to pick a one-click theme preset or fine-tune colors, fonts, table borders, and watermarks.',
      tips: [
        'Choose from Bold Indigo, Minimal Modern, Classic Corporate, or Emerald Executive presets.',
        'Add a custom watermark or footer text for branded documents.'
      ]
    },
    {
      step: '5',
      title: 'Preview, Print, Export PDF & Backup JSON',
      icon: 'ri-download-2-line',
      color: 'bg-gray-800',
      description:
        'Check the live preview as you type, switch to Full View for page-size inspection, print directly, or export a multi-page PDF.',
      tips: [
        'Multi-page PDFs automatically repeat your header on every page and add page numbers.',
        'Your work auto-saves in your browser. Use "Export JSON" to download a backup file and "Import JSON" to restore it anytime.'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-5">
            <Link href="/" className="text-2xl font-bold text-indigo-600" style={{ fontFamily: 'Pacifico, serif' }}>
              USAinvoice
            </Link>
            <nav className="flex items-center space-x-6">
              <Link href="/" className="text-gray-700 hover:text-indigo-600 transition-colors text-sm font-medium">
                Home
              </Link>
              <Link href="/guide" className="text-indigo-600 font-semibold text-sm">
                Guide
              </Link>
              <a
                href="https://invoicegenius.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-700 hover:text-indigo-600 transition-colors text-sm font-medium hidden sm:inline"
              >
                InvoiceGenius
              </a>
              <Link
                href="/generator"
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium"
              >
                Open Generator
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <span className="inline-block bg-indigo-100 text-indigo-700 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
            User Guide
          </span>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            How to Use USAinvoice
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Create professional invoices, quotes, purchase orders, and shipping documents in minutes — no account required.
          </p>
        </div>

        <div className="space-y-6">
          {steps.map((item) => (
            <div key={item.step} className="bg-white rounded-xl shadow-md p-6 sm:p-8 border border-gray-100">
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 ${item.color} text-white rounded-xl flex items-center justify-center shrink-0 shadow-sm`}>
                  <i className={`${item.icon} text-2xl`}></i>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                      Step {item.step}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h2>
                  <p className="text-gray-600 mb-4">{item.description}</p>
                  <ul className="space-y-2 bg-gray-50 rounded-lg p-4 border border-gray-100">
                    {item.tips.map((tip, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                        <i className="ri-checkbox-circle-line text-indigo-600 mt-0.5 shrink-0"></i>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 bg-indigo-600 rounded-2xl p-8 text-center text-white shadow-lg">
          <h2 className="text-2xl font-bold mb-2">Ready to create your document?</h2>
          <p className="text-indigo-100 mb-6">Everything runs locally in your browser with automatic draft saving.</p>
          <Link
            href="/generator"
            className="inline-flex items-center gap-2 bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            <span>Start Creating Now</span>
            <i className="ri-arrow-right-line"></i>
          </Link>
        </div>
      </main>
    </div>
  );
}
