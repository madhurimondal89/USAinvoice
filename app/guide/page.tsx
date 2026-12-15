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
            How to Use USAinvoice: Complete Document &amp; Billing Guide
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-3">
            Create professional US commercial invoices, quotes, purchase orders, packing slips, and bills of lading in minutes — no account required.
          </p>
          <p className="text-xs text-gray-500">
            By <span className="font-medium text-gray-700">USAinvoice Editorial Team</span> · Last updated December 14, 2026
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

        {/* Detailed Document Type Reference */}
        <section className="mt-14 bg-white rounded-2xl shadow-md p-6 sm:p-10 border border-gray-100 space-y-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Complete Reference: 9 US &amp; International Business Documents
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              Choosing the right document format keeps your accounting, procurement, and freight compliance clean. Below is when to use each template and what details to include.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-gray-700 leading-relaxed">
            <div className="border border-gray-200 rounded-xl p-5 bg-gray-50">
              <h3 className="text-base font-bold text-gray-900 mb-1.5">
                <Link href="/commercial-invoice" className="hover:text-indigo-600">1. Commercial Invoice</Link>
              </h3>
              <p>
                Used for both US domestic B2B/freelance billing and international customs clearance. Include your legal business name, EIN or Tax ID, buyer billing and shipping addresses, Net 15/30/60 payment terms, itemized descriptions, and ACH/wire instructions.
              </p>
            </div>
            <div className="border border-gray-200 rounded-xl p-5 bg-gray-50">
              <h3 className="text-base font-bold text-gray-900 mb-1.5">
                <Link href="/quote" className="hover:text-indigo-600">2. Quote / Estimate</Link>
              </h3>
              <p>
                Sent to prospects before work begins so pricing and deliverables are agreed in writing. Always set a &quot;Valid Until&quot; expiration date, itemize labor or milestones, and enable the client acceptance signature block.
              </p>
            </div>
            <div className="border border-gray-200 rounded-xl p-5 bg-gray-50">
              <h3 className="text-base font-bold text-gray-900 mb-1.5">
                <Link href="/purchase-order" className="hover:text-indigo-600">3. Purchase Order (PO)</Link>
              </h3>
              <p>
                Issued by a buyer to a vendor or supplier to formally authorize a purchase. Include a unique PO number, ship-to dock address, expected delivery date, SKU quantities, agreed unit prices, and buyer authorization.
              </p>
            </div>
            <div className="border border-gray-200 rounded-xl p-5 bg-gray-50">
              <h3 className="text-base font-bold text-gray-900 mb-1.5">
                <Link href="/work-order" className="hover:text-indigo-600">4. Work Order / Job Ticket</Link>
              </h3>
              <p>
                Built for field service, HVAC, IT, repair, and contractor teams. Tracks assigned technician, priority level, job site location, scheduled and completion dates, parts, labor hours, and dual sign-off.
              </p>
            </div>
            <div className="border border-gray-200 rounded-xl p-5 bg-gray-50">
              <h3 className="text-base font-bold text-gray-900 mb-1.5">
                <Link href="/credit-note" className="hover:text-indigo-600">5. Credit Note / Credit Memo</Link>
              </h3>
              <p>
                Issued to reduce or refund an already-issued invoice due to returned goods, damaged shipments, or billing corrections. Always reference the original invoice number, date, reason for credit, and RMA number if applicable.
              </p>
            </div>
            <div className="border border-gray-200 rounded-xl p-5 bg-gray-50">
              <h3 className="text-base font-bold text-gray-900 mb-1.5">
                <Link href="/receipt" className="hover:text-indigo-600">6. Payment Receipt</Link>
              </h3>
              <p>
                Confirms that funds have been received via ACH, wire transfer, check, card, or cash. Displays a clear &quot;PAID - PAYMENT RECEIVED&quot; badge along with the payment reference number and settlement summary.
              </p>
            </div>
            <div className="border border-gray-200 rounded-xl p-5 bg-gray-50">
              <h3 className="text-base font-bold text-gray-900 mb-1.5">
                <Link href="/packing-slip" className="hover:text-indigo-600">7. Delivery Note / Packing Slip</Link>
              </h3>
              <p>
                Travels inside or alongside physical packages so receiving teams can verify box counts and SKU quantities. Toggle Packing Slip mode to hide unit prices and totals when shipping directly to end customers.
              </p>
            </div>
            <div className="border border-gray-200 rounded-xl p-5 bg-gray-50">
              <h3 className="text-base font-bold text-gray-900 mb-1.5">
                <Link href="/shipping-order" className="hover:text-indigo-600">8. Shipping / Delivery Order</Link>
              </h3>
              <p>
                Coordinates warehouse pick-and-pack teams and LTL/FTL freight carriers with clear dock schedules, handling instructions, and consignee contact information.
              </p>
            </div>
            <div className="border border-gray-200 rounded-xl p-5 bg-gray-50 md:col-span-2">
              <h3 className="text-base font-bold text-gray-900 mb-1.5">
                <Link href="/bill-of-lading" className="hover:text-indigo-600">9. Bill of Lading (BOL) / Waybill</Link>
              </h3>
              <p>
                Legal carrier consignment document detailing consignor (shipper), consignee (receiver), carrier name, trailer or container number, route details, cargo descriptions, weights, and dual shipper/carrier signatures.
              </p>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-8 grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-gray-700 leading-relaxed">
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-3">
                US Sales Tax vs. EU/UK VAT Explained
              </h2>
              <p className="mb-3">
                In the United States, sales tax is almost always <strong>Tax Exclusive</strong>: you quote and list net unit prices, and state/local sales tax is calculated on top of the subtotal.
              </p>
              <p>
                In the UK and European Union, consumer and many B2B prices are often <strong>Tax Inclusive</strong> (VAT is already built into the unit price). Switching to Tax Inclusive mode in USAinvoice automatically extracts the VAT component from each line item so your invoice shows the exact net amount, VAT amount, and gross total without inflating the final price.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-3">
                Paper Sizes, Multi-Page PDFs &amp; Local Privacy
              </h2>
              <p className="mb-3">
                USAinvoice supports <strong>US Letter (8.5 × 11 in)</strong>, <strong>US Legal (8.5 × 14 in)</strong>, <strong>A4 (210 × 297 mm)</strong>, and <strong>A3</strong>. When an invoice spans multiple pages, the PDF exporter automatically repeats table headers and adds page numbers on every page.
              </p>
              <p>
                Because all data stays in your browser&apos;s <code className="bg-gray-100 px-1.5 py-0.5 rounded">localStorage</code>, we recommend exporting a <strong>JSON backup</strong> after finishing important documents so you can restore or duplicate them later across devices.
              </p>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-3">
              Official Tax, Customs &amp; Freight References
            </h2>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <li>
                <a href="https://www.irs.gov/businesses/small-businesses-self-employed/recordkeeping" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">
                  IRS Business Recordkeeping Guidelines ↗
                </a>
              </li>
              <li>
                <a href="https://www.cbp.gov/trade/basic-import-export" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">
                  U.S. CBP Commercial Invoice &amp; Packing List Guide ↗
                </a>
              </li>
              <li>
                <a href="https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-373" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">
                  FMCSA 49 CFR Part 373 (Bills of Lading) ↗
                </a>
              </li>
              <li>
                <a href="https://taxation-customs.ec.europa.eu/taxation/vat_en" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">
                  European Commission — EU VAT Rules ↗
                </a>
              </li>
            </ul>
          </div>
        </section>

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
