import Link from "next/link";
import { Suspense } from "react";
import GeneratorClient from "../generator/GeneratorClient";
import {
  ALL_DOCUMENT_SLUGS,
  DOCUMENT_LANDING_PAGES,
  type DocumentLandingConfig,
} from "../lib/documentLandingConfig";

export default function DocumentLandingTemplate({
  config,
}: {
  config: DocumentLandingConfig;
}) {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://usainvoice.invoicegenius.in/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: config.name,
        item: `https://usainvoice.invoicegenius.in/${config.slug}`,
      },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: config.faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  const otherDocs = ALL_DOCUMENT_SLUGS.filter((s) => s !== config.slug).map(
    (s) => DOCUMENT_LANDING_PAGES[s]
  );

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <nav aria-label="Breadcrumb" className="text-xs text-gray-500 mb-2 flex items-center gap-1.5">
            <Link href="/" className="hover:text-indigo-600">Home</Link>
            <span>/</span>
            <span className="text-gray-800 font-medium">{config.name}</span>
          </nav>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            {config.h1}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-gray-600 max-w-3xl">
            {config.intro}
          </p>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="py-16 flex items-center justify-center">
            <div className="text-center">
              <i className="ri-loader-line animate-spin text-4xl text-indigo-600 mb-4"></i>
              <p className="text-gray-600">Loading {config.name} editor...</p>
            </div>
          </div>
        }
      >
        <GeneratorClient initialDocType={config.docType} />
      </Suspense>

      <section className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
          {/* Overview + Preview Image */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-2xl font-bold text-gray-900">
                What Is a {config.name} &amp; How It Works
              </h2>
              {config.overviewParagraphs.map((para, idx) => (
                <p key={idx} className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  {para}
                </p>
              ))}
              <h3 className="text-lg font-semibold text-gray-900 pt-2">
                How to Create a {config.name} in 4 Steps
              </h3>
              <ol className="list-decimal pl-5 space-y-1.5 text-sm text-gray-700">
                {config.howToSteps.map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
              </ol>
            </div>
            <div className="lg:col-span-5">
              <div className="border border-gray-200 rounded-xl overflow-hidden bg-gray-50 shadow-sm">
                <img
                  src={config.previewImage}
                  alt={config.previewAlt}
                  width={600}
                  height={400}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto block"
                />
              </div>
            </div>
          </div>

          {/* Use Cases + Essential Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-3">
                When to Use a {config.name}
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-sm text-gray-700">
                {config.useCases.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-indigo-700 bg-indigo-50 border border-indigo-100 rounded-lg p-3">
                <strong>Pro Tip:</strong> {config.complianceTip}
              </p>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-3">
                Essential Fields Included
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-sm text-gray-700">
                {config.requiredFields.map((field, idx) => (
                  <li key={idx}>{field}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Visible FAQ Section (matches FAQPage JSON-LD byte-for-byte) */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Frequently Asked Questions — {config.name}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {config.faqs.map((item, idx) => (
                <div key={idx} className="bg-gray-50 border border-gray-200 rounded-xl p-5">
                  <h3 className="text-base font-semibold text-gray-900 mb-2">
                    {item.q}
                  </h3>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Authoritative References */}
          {config.references.length > 0 && (
            <div className="border-t border-gray-200 pt-6">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-3">
                Official Compliance &amp; Reference Resources
              </h2>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                {config.references.map((ref, idx) => (
                  <li key={idx}>
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-600 hover:underline"
                    >
                      {ref.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Cross-links to other document types */}
          <div className="border-t border-gray-200 pt-8">
            <h2 className="text-lg font-bold text-gray-900 mb-4">
              Other Free Business Document Generators
            </h2>
            <div className="flex flex-wrap gap-3">
              {otherDocs.map((doc) => (
                <Link
                  key={doc.slug}
                  href={`/${doc.slug}`}
                  className="px-4 py-2 rounded-lg border border-gray-200 bg-gray-50 text-sm font-medium text-gray-700 hover:border-indigo-400 hover:text-indigo-600 transition-colors"
                >
                  {doc.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
