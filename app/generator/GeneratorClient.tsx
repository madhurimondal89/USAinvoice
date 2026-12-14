'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import DocumentTypeSelector from './DocumentTypeSelector';
import DocumentEditor from './DocumentEditor';
import PreviewPanel from './PreviewPanel';
import PDFExporter from './PDFExporter';

export default function GeneratorClient({
  initialDocType = '',
}: {
  initialDocType?: string;
}) {
  const searchParams = useSearchParams();
  const [selectedDocType, setSelectedDocType] = useState<string>(initialDocType);
  const [documentData, setDocumentData] = useState<any>({});
  const [showPreview, setShowPreview] = useState(false);
  const [pageSize, setPageSize] = useState<string>('a4');
  const [isExporting, setIsExporting] = useState(false);
  const [exportStatus, setExportStatus] = useState<string>('');

  // Check for URL parameter to auto-select document type
  useEffect(() => {
    const type = searchParams.get('type');
    if (type) {
      setSelectedDocType(type);
      setDocumentData({});
      setShowPreview(false);
    }
  }, [searchParams]);

  const handleDocumentTypeSelect = (type: string) => {
    setSelectedDocType(type);
    setDocumentData({});
    setShowPreview(false);
  };

  const handleDocumentDataChange = (data: any) => {
    setDocumentData(data);
  };

  const handlePreview = () => {
    setShowPreview(true);
  };

  const handleBackToEditor = () => {
    setShowPreview(false);
  };

  const handlePageSizeChange = (size: string) => {
    setPageSize(size);
  };

  const handleExportPDF = async () => {
    if (!selectedDocType) {
      setExportStatus('Please select a document type first');
      return;
    }

    setIsExporting(true);
    setExportStatus('Generating PDF...');

    try {
      const { generatePDF } = PDFExporter({
        documentType: selectedDocType,
        data: documentData,
        pageSize: pageSize,
        onExportComplete: () => {
          setExportStatus('PDF exported successfully!');
          setTimeout(() => setExportStatus(''), 3000);
        }
      });
      const success = await generatePDF();
      if (!success) {
        setExportStatus('Export failed. Please try again.');
        setTimeout(() => setExportStatus(''), 3000);
      }
    } catch (error) {
      console.error('PDF Export Error:', error);
      setExportStatus('Export failed. Please try again.');
      setTimeout(() => setExportStatus(''), 3000);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-bold text-indigo-600 mr-8" style={{ fontFamily: 'Pacifico, serif' }}>
                USAinvoice
              </Link>
              <div className="text-gray-600 hidden sm:block">
                Document Generator
              </div>
            </div>
            <div className="flex items-center space-x-3 sm:space-x-4">
              <a
                href="https://invoicegenius.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-lg hover:bg-indigo-50 transition-colors hidden sm:flex items-center space-x-1.5 text-sm font-medium whitespace-nowrap"
              >
                <i className="ri-external-link-line"></i>
                <span>InvoiceGenius</span>
              </a>
              <Link
                href="/guide"
                className="text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-lg hover:bg-indigo-50 transition-colors flex items-center space-x-1.5 text-sm font-medium whitespace-nowrap"
              >
                <i className="ri-book-open-line"></i>
                <span>Guide</span>
              </Link>
              <button
                onClick={handlePreview}
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors flex items-center space-x-2 whitespace-nowrap"
                disabled={!selectedDocType}
              >
                <i className="ri-eye-line"></i>
                <span>Preview</span>
              </button>
              <button
                onClick={handleExportPDF}
                disabled={!selectedDocType || isExporting}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2 disabled:bg-gray-400 disabled:cursor-not-allowed whitespace-nowrap"
              >
                {isExporting ? (
                  <>
                    <i className="ri-loader-line animate-spin"></i>
                    <span>Exporting...</span>
                  </>
                ) : (
                  <>
                    <i className="ri-download-line"></i>
                    <span>Export PDF</span>
                  </>
                )}
              </button>
            </div>
          </div>
          {exportStatus && (
            <div className="pb-4">
              <div className={`px-4 py-2 rounded-lg text-sm flex items-center space-x-2 ${
                exportStatus.includes('success')
                  ? 'bg-green-100 text-green-800'
                  : exportStatus.includes('failed')
                  ? 'bg-red-100 text-red-800'
                  : 'bg-blue-100 text-blue-800'
              }`}>
                {exportStatus.includes('success') && <i className="ri-check-line"></i>}
                {exportStatus.includes('failed') && <i className="ri-error-warning-line"></i>}
                {exportStatus.includes('Generating') && <i className="ri-loader-line animate-spin"></i>}
                <span>{exportStatus}</span>
              </div>
            </div>
          )}
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!selectedDocType ? (
          <DocumentTypeSelector onSelect={handleDocumentTypeSelect} />
        ) : !showPreview ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <DocumentEditor
              documentType={selectedDocType}
              data={documentData}
              onChange={handleDocumentDataChange}
            />
            <PreviewPanel
              documentType={selectedDocType}
              data={documentData}
              pageSize={pageSize}
              onToggleFullPreview={handlePreview}
            />
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <button
                onClick={handleBackToEditor}
                className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors flex items-center space-x-2 whitespace-nowrap"
              >
                <i className="ri-arrow-left-line"></i>
                <span>Back to Editor</span>
              </button>
            </div>
            <PreviewPanel
              documentType={selectedDocType}
              data={documentData}
              fullPreview={true}
              pageSize={pageSize}
              onPageSizeChange={handlePageSizeChange}
              onToggleFullPreview={handleBackToEditor}
            />
          </div>
        )}
      </div>
    </div>
  );
}
