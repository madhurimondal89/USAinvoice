
'use client';

import Link from 'next/link';

export default function Home() {
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <div className="text-2xl font-bold text-indigo-600" style={{ fontFamily: 'Pacifico, serif' }}>
                USAinvoice
              </div>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#features" onClick={(e) => handleSmoothScroll(e, 'features')} className="text-gray-700 hover:text-indigo-600 transition-colors cursor-pointer">Features</a>
              <a href="#templates" onClick={(e) => handleSmoothScroll(e, 'templates')} className="text-gray-700 hover:text-indigo-600 transition-colors cursor-pointer">Templates</a>
              <a href="#personal-templates" onClick={(e) => handleSmoothScroll(e, 'personal-templates')} className="text-gray-700 hover:text-indigo-600 transition-colors cursor-pointer">Personal Templates</a>
              <Link href="/guide" className="text-gray-700 hover:text-indigo-600 transition-colors">Guide</Link>
              <a href="https://invoicegenius.in/" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-indigo-600 transition-colors">InvoiceGenius</a>
              <Link href="/generator" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
                Start Creating
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/10 to-blue-600/10"></div>
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1200&h=600)'
          }}
        ></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Create Professional
              <span className="block text-indigo-600">Business Documents</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Generate commercial invoices, quotes, purchase orders, credit memos, and delivery notes with our ultra-modern interface. Professional templates, auto-calculations, and seamless PDF export.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/generator" className="bg-indigo-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-indigo-700 transition-all transform hover:scale-105 shadow-lg">
                Start Creating Now
              </Link>
              <a href="#templates" onClick={(e) => handleSmoothScroll(e, 'templates')} className="bg-white text-indigo-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-50 transition-all border-2 border-indigo-600 flex items-center justify-center gap-2 cursor-pointer">
                <i className="ri-layout-3-line"></i>
                Explore Templates
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Powerful Features</h2>
            <p className="text-xl text-gray-600">Everything you need to create professional business documents</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Drag & Drop Interface",
                description: "Intuitive drag-and-drop document creation with real-time preview",
                icon: "ri-drag-drop-line",
                image: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&q=80&w=600&h=400"
              },
              {
                title: "Multiple Document Types",
                description: "Create invoices, quotes, purchase orders, credit memos, work orders, and packing slips",
                icon: "ri-file-list-3-line",
                image: "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&q=80&w=600&h=400"
              },
              {
                title: "Custom Templates",
                description: "Choose from beautiful templates or create your own custom designs",
                icon: "ri-layout-3-line",
                image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600&h=400"
              },
              {
                title: "Logo Upload",
                description: "Add your company logo and branding to all documents",
                icon: "ri-image-add-line",
                image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=600&h=400"
              },
              {
                title: "Digital Signatures",
                description: "Incorporate digital signatures or add signature spaces",
                icon: "ri-edit-line",
                image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=600&h=400"
              },
              {
                title: "Auto Calculations",
                description: "Automatic calculations for totals, taxes, and discounts",
                icon: "ri-calculator-line",
                image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=600&h=400"
              }
            ].map((feature, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-all transform hover:scale-105 border border-gray-100">
                <div className="w-full h-48 bg-gradient-to-br from-indigo-50 to-blue-100 rounded-lg mb-4 overflow-hidden relative flex items-center justify-center">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover object-center relative z-10"
                    onError={(e) => {
                      (e.currentTarget as HTMLElement).style.display = 'none';
                    }}
                  />
                  <i className={`${feature.icon} text-5xl text-indigo-300 absolute z-0`}></i>
                </div>
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                  <i className={`${feature.icon} text-2xl text-indigo-600`}></i>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Document Types Section */}
      <section id="templates" className="py-20 bg-gradient-to-r from-indigo-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Professional Templates</h2>
            <p className="text-xl text-gray-600">Choose from our collection of beautiful, professional document templates</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Commercial Invoice", icon: "ri-bill-line", color: "bg-blue-500", type: "invoice" },
              { name: "Quote / Estimate", icon: "ri-price-tag-3-line", color: "bg-pink-500", type: "quotation" },
              { name: "Purchase Order (PO)", icon: "ri-shopping-cart-line", color: "bg-purple-500", type: "purchase-order" },
              { name: "Work Order", icon: "ri-tools-line", color: "bg-green-500", type: "work-order" },
              { name: "Credit Note / Memo", icon: "ri-refund-line", color: "bg-orange-500", type: "credit-note" },
              { name: "Payment Receipt", icon: "ri-receipt-line", color: "bg-teal-500", type: "receipt" },
              { name: "Delivery Note / Slip", icon: "ri-truck-line", color: "bg-indigo-500", type: "road-challan" },
              { name: "Shipping Order", icon: "ri-ship-line", color: "bg-cyan-500", type: "delivery-instruction" },
              { name: "Bill of Lading (BOL)", icon: "ri-file-shield-line", color: "bg-emerald-500", type: "eway-bill" }
            ].map((doc, index) => (
              <Link key={index} href={`/generator?type=${doc.type}`} className="bg-white rounded-xl p-6 text-center hover:shadow-lg transition-all transform hover:scale-105 cursor-pointer border border-gray-100">
                <div className={`w-16 h-16 ${doc.color} rounded-lg flex items-center justify-center mx-auto mb-4 shadow-sm`}>
                  <i className={`${doc.icon} text-2xl text-white`}></i>
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{doc.name}</h3>
                <div className="mt-2 text-indigo-600 font-medium text-sm">
                  Create {doc.name} →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Personal Templates Section */}
      <section id="personal-templates" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Personal Templates</h2>
            <p className="text-xl text-gray-600">Quick access to your most used document templates</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Commercial Invoice",
                description: "Standard professional invoice with itemized line items and tax breakdown",
                icon: "ri-bill-line",
                color: "bg-blue-500",
                docType: "invoice",
                image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=600&h=400"
              },
              {
                name: "Quote / Estimate",
                description: "Professional formal price quotation and estimates for prospect proposals",
                icon: "ri-price-tag-3-line",
                color: "bg-pink-500",
                docType: "quotation",
                image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=600&h=400"
              },
              {
                name: "Purchase Order (PO)",
                description: "Official procurement document issued to suppliers and vendors",
                icon: "ri-shopping-cart-line",
                color: "bg-purple-500",
                docType: "purchase-order",
                image: "https://images.unsplash.com/photo-1586769852044-692d6e3703f0?auto=format&fit=crop&q=80&w=600&h=400"
              },
              {
                name: "Work Order Ticket",
                description: "Comprehensive work order template for task tracking and job assignments",
                icon: "ri-tools-line",
                color: "bg-green-500",
                docType: "work-order",
                image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=600&h=400"
              },
              {
                name: "Credit Note / Memo",
                description: "Official credit memo template for goods returns and account adjustments",
                icon: "ri-refund-line",
                color: "bg-orange-500",
                docType: "credit-note",
                image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=600&h=400"
              },
              {
                name: "Payment Receipt",
                description: "Clean payment confirmation receipt acknowledging received funds",
                icon: "ri-receipt-line",
                color: "bg-teal-500",
                docType: "receipt",
                image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=600&h=400"
              }
            ].map((template, index) => (
              <Link
                key={index}
                href={`/generator?type=${template.docType}`}
                className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-all transform hover:scale-105 cursor-pointer border border-gray-100"
              >
                <div className="w-full h-48 bg-gradient-to-br from-indigo-50 to-blue-100 rounded-lg mb-4 overflow-hidden relative flex items-center justify-center">
                  <img
                    src={template.image}
                    alt={template.name}
                    className="w-full h-full object-cover object-center relative z-10"
                    onError={(e) => {
                      (e.currentTarget as HTMLElement).style.display = 'none';
                    }}
                  />
                  <i className={`${template.icon} text-5xl text-indigo-300 absolute z-0`}></i>
                </div>
                <div className={`w-12 h-12 ${template.color} rounded-lg flex items-center justify-center mb-4`}>
                  <i className={`${template.icon} text-2xl text-white`}></i>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{template.name}</h3>
                <p className="text-gray-600 mb-4">{template.description}</p>
                <div className="text-indigo-600 font-medium">
                  Use Template →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section (AEO & GEO Optimized) */}
      <section id="faq" className="py-20 bg-gray-50 border-t border-gray-200">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": "Is USAinvoice free to use and does it require registration?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, USAinvoice is 100% free to use with no sign-up or account required. You can create, customize, print, and export unlimited business documents directly in your web browser."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Is my company and client data stored on your servers?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "No. USAinvoice runs 100% client-side in your browser. All form drafts are auto-saved locally in your browser's localStorage, and PDFs are generated on your device without uploading sensitive financial data to any server."
                  }
                },
                {
                  "@type": "Question",
                  "name": "What types of business documents can I create?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "You can create 9 US and EU standard business documents: Commercial Invoices, Quotes/Estimates, Purchase Orders (PO), Work Orders/Job Tickets, Credit Notes/Memos, Payment Receipts, Delivery Notes/Packing Slips, Shipping/Delivery Orders, and Bills of Lading (BOL)."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Does USAinvoice support US Sales Tax, EU VAT, USD/EUR/GBP, and Letter/A4 paper sizes?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes. USAinvoice is built for US, UK, and European businesses. It supports USD ($), EUR (€), GBP (£), and other global currencies, both Tax Exclusive (US Sales Tax) and Tax Inclusive (EU/UK VAT) calculations per item, and exports PDFs in US Letter (8.5 × 11 in), Legal, A4 (210 × 297 mm), and A3."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Does USAinvoice support multi-page PDFs, custom taxes, and backups?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes. Multi-page PDFs automatically repeat your header and add page numbers on every page. You can also toggle between Tax Exclusive and Tax Inclusive per item, print directly, or export and import your document data as a JSON backup file."
                  }
                }
              ]
            })
          }}
        />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Frequently Asked Questions</h2>
            <p className="text-lg text-gray-600">Quick answers about privacy, supported documents, and PDF exports</p>
          </div>
          <div className="space-y-4">
            {[
              {
                q: "Is USAinvoice free to use and does it require registration?",
                a: "Yes, USAinvoice is 100% free with zero sign-up required. You can create, customize, print, and download unlimited PDF documents instantly."
              },
              {
                q: "Is my company and client data stored on your servers?",
                a: "No. Everything runs 100% client-side inside your browser. Drafts auto-save to your browser's localStorage, and PDFs are generated locally on your device for complete privacy."
              },
              {
                q: "What types of business documents can I create?",
                a: "You can create 9 international US/EU standard documents: Commercial Invoices, Quotes/Estimates, Purchase Orders (PO), Work Orders, Credit Memos, Payment Receipts, Delivery Notes/Packing Slips, Shipping Orders, and Bills of Lading (BOL) — each with its own tailored layout."
              },
              {
                q: "Does USAinvoice support US Sales Tax, EU VAT, USD/EUR/GBP, and Letter/A4 paper sizes?",
                a: "Yes. USAinvoice is designed for US, UK, and European standards—supporting USD ($), EUR (€), GBP (£), Tax Exclusive (US Sales Tax) and Tax Inclusive (EU/UK VAT) per item, plus US Letter, Legal, A4, and A3 PDF sizes."
              },
              {
                q: "Does USAinvoice support multi-page PDFs, custom taxes, and backups?",
                a: "Yes. Multi-page PDFs automatically repeat headers and add page numbers on every page. You can also switch between Tax Exclusive and Tax Inclusive modes, hide prices for Packing Slips, and export/import JSON backups."
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.q}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-indigo-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
            Join thousands of businesses using our invoice generator to create professional documents
          </p>
          <Link href="/generator" className="bg-white text-indigo-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg">
            Start Creating Documents
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="text-2xl font-bold mb-4" style={{ fontFamily: 'Pacifico, serif' }}>
                USAinvoice
              </div>
              <p className="text-gray-400">
                Create professional business documents with ease
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Features</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Invoice Generator</li>
                <li>Work Orders</li>
                <li>Purchase Orders</li>
                <li>Credit Notes</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/guide" className="hover:text-white transition-colors">User Guide</Link></li>
                <li><Link href="/generator" className="hover:text-white transition-colors">Document Generator</Link></li>
                <li><a href="#faq" onClick={(e) => handleSmoothScroll(e, 'faq')} className="hover:text-white transition-colors cursor-pointer">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="https://invoicegenius.in/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">InvoiceGenius</a></li>
                <li>About Us</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-6">
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-gray-400">
              <span className="text-gray-500 font-medium">More Free Tools:</span>
              <a href="https://freeyoutubetools.com/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Free YouTube Tools</a>
              <a href="https://calculatorfree.in/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">CalculatorFree</a>
              <a href="https://imagecompress.in/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">ImageCompress</a>
              <a href="https://snowdaycalculatorfree.com/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Snow Day Calculator</a>
              <a href="https://mytempmails.com/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">MyTempMails</a>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-6 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} USAinvoice. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
