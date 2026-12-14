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

  const otherDocs = ALL_DOCUMENT_SLUGS.filter((s) => s !== config.slug).map(
    (s) => DOCUMENT_LANDING_PAGES[s]
  );

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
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

          <div>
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
