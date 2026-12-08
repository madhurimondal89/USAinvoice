import Link from 'next/link';
import { Suspense } from 'react';
import GeneratorClient from './GeneratorClient';

const DOCUMENT_GUIDES = [
  {
    id: 'invoice',
    title: 'Commercial Invoice',
    summary:
      'Used for US domestic billing and international customs clearance. Supports itemized SKUs, HS codes, Incoterms, EIN/Tax IDs, payment terms (Net 15/30/60), and per-line tax exclusive or tax inclusive calculations.',
  },
  {
    id: 'quotation',
    title: 'Quote / Estimate',
    summary:
      'Send formal price proposals and project estimates to prospective clients before work begins. Includes validity dates, itemized scopes, optional discounts, and clear acceptance terms.',
  },
  {
    id: 'purchase-order',
    title: 'Purchase Order (PO)',
    summary:
      'Issue official commercial purchase orders to suppliers and vendors with PO numbers, ship-to addresses, requested delivery dates, and authorized buyer signatures.',
  },
  {
    id: 'work-order',
    title: 'Work Order / Job Ticket',
    summary:
      'Authorize and document field service, repair, maintenance, or contractor labor tasks with job descriptions, parts, labor hours, and completion sign-off.',
  },
  {
    id: 'credit-note',
    title: 'Credit Note / Credit Memo',
    summary:
      'Record customer refunds, returned merchandise, billing corrections, or post-invoice price adjustments while referencing the original invoice number.',
  },
  {
    id: 'receipt',
    title: 'Payment Receipt',
    summary:
      'Provide formal proof of payment for ACH transfers, wire payments, checks, credit cards, or cash transactions with payment reference numbers and balance summaries.',
  },
  {
    id: 'road-challan',
    title: 'Delivery Note / Packing Slip',
    summary:
      'Accompany physical shipments with box counts, item quantities, package weights, and recipient delivery confirmation without exposing sensitive pricing when needed.',
  },
  {
    id: 'delivery-instruction',
    title: 'Shipping / Delivery Order',
    summary:
      'Coordinate warehouse pick-and-pack teams and freight carriers with clear dispatch instructions, dock details, special handling notes, and consignee contacts.',
  },
  {
    id: 'eway-bill',
    title: 'Bill of Lading / Waybill',
    summary:
      'Create carrier consignment documents detailing shipper, consignee, carrier name, vehicle or container numbers, cargo descriptions, and freight terms.',
  },
];

export default function GeneratorPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Free US Invoice &amp; Business Document Generator
          </h1>
          <p className="mt-2 text-sm sm:text-base text-gray-600 max-w-3xl">
            Create, customize, and export 9 US and international business documents directly in your browser.
            Every draft auto-saves locally on your device with zero sign-up required, multi-page PDF export,
            and support for US Letter and A4 paper sizes.
          </p>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="py-16 flex items-center justify-center">
            <div className="text-center">
              <i className="ri-loader-line animate-spin text-4xl text-indigo-600 mb-4"></i>
              <p className="text-gray-600">Loading document generator...</p>
            </div>
          </div>
        }
      >
        <GeneratorClient />
      </Suspense>

      <section className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">
            9 Supported Business Document Types
          </h2>
          <p className="text-gray-600 mb-8 max-w-3xl">
            Select any template below to launch the interactive editor pre-configured with industry-standard
            fields, US dollar ($) or multi-currency formatting, custom branding, and instant PDF generation.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DOCUMENT_GUIDES.map((doc) => (
              <div
                key={doc.id}
                className="border border-gray-200 rounded-xl p-5 bg-gray-50 hover:border-indigo-300 transition-colors"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  <Link href={`/generator?type=${doc.id}`} className="hover:text-indigo-600">
                    {doc.title}
                  </Link>
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">{doc.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
