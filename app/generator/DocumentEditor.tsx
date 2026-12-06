
'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import CompanySection from './editor/CompanySection';
import ClientSection from './editor/ClientSection';
import CurrencySection from './editor/CurrencySection';
import ItemsSection from './editor/ItemsSection';
import PaymentSection from './editor/PaymentSection';
import NotesSection from './editor/NotesSection';
import TransportSection from './editor/TransportSection';
import CustomizationSection from './editor/CustomizationSection';
import SpecificDetailsSection from './editor/SpecificDetailsSection';

interface DocumentEditorProps {
  documentType: string;
  data: any;
  onChange: (data: any) => void;
}

const getDefaultDocumentData = () => ({
  company: {
    name: '',
    address: '',
    shippingAddress: '',
    phone: '',
    email: '',
    logo: null
  },
  client: {
    name: '',
    address: '',
    phone: '',
    email: '',
    company: '',
    city: '',
    state: '',
    zip: '',
    shippingAddress: '',
    shippingCity: '',
    shippingState: '',
    shippingZip: '',
    sameAsBinding: false
  },
  currency: {
    currency: 'USD',
    currencySymbol: '$',
    currencyName: 'US Dollar',
    currencyFormat: 'before',
    decimalPlaces: '2',
    thousandSeparator: 'comma',
    dateFormat: 'MM/DD/YYYY',
    timeZone: 'UTC'
  },
  document: {
    number: '',
    date: new Date().toISOString().split('T')[0],
    dueDate: '',
    terms: ''
  },
  documentNumber: '',
  documentDate: new Date().toISOString().split('T')[0],
  items: [],
  payment: {
    subtotal: 0,
    tax: 0,
    discount: 0,
    shipping: 0,
    advancePayment: 0,
    total: 0
  },
  transport: {},
  specificDetails: {},
  notes: '',
  signature: null
});

export default function DocumentEditor({ documentType, data, onChange }: DocumentEditorProps) {
  const [activeSection, setActiveSection] = useState('company');
  const [documentData, setDocumentData] = useState<any>(getDefaultDocumentData);
  const [ioMessage, setIoMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load saved draft from localStorage on mount or documentType change
  useEffect(() => {
    if (typeof window !== 'undefined' && documentType) {
      try {
        const saved = localStorage.getItem(`invoice_gen_draft_${documentType}`);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed && typeof parsed === 'object') {
            setDocumentData((prev: any) => ({ ...prev, ...parsed }));
          }
        }
      } catch (e) {
        console.error('Failed to load draft from localStorage:', e);
      }
    }
  }, [documentType]);

  // Persist to localStorage and notify parent
  useEffect(() => {
    onChange(documentData);
    if (typeof window !== 'undefined' && documentType) {
      try {
        localStorage.setItem(`invoice_gen_draft_${documentType}`, JSON.stringify(documentData));
      } catch (e) {
        // Ignore quota/serialization errors
      }
    }
  }, [documentData, documentType, onChange]);

  const handleReset = () => {
    if (window.confirm('Are you sure you want to clear the form? All entered details will be reset.')) {
      const resetData = getDefaultDocumentData();
      setDocumentData(resetData);
      if (typeof window !== 'undefined' && documentType) {
        localStorage.removeItem(`invoice_gen_draft_${documentType}`);
      }
    }
  };

  const handleExportJSON = () => {
    try {
      const payload = {
        documentType,
        exportedAt: new Date().toISOString(),
        data: documentData
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const docNum = documentData.document?.number || documentData.documentNumber || 'draft';
      a.href = url;
      a.download = `${documentType || 'document'}_${docNum}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setIoMessage({ type: 'success', text: 'Backup exported as JSON' });
      setTimeout(() => setIoMessage(null), 3000);
    } catch (err) {
      setIoMessage({ type: 'error', text: 'Failed to export JSON' });
      setTimeout(() => setIoMessage(null), 3000);
    }
  };

  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        const importedData = parsed?.data && typeof parsed.data === 'object' ? parsed.data : parsed;
        if (!importedData || typeof importedData !== 'object') {
          throw new Error('Invalid JSON structure');
        }
        const defaults = getDefaultDocumentData();
        setDocumentData({
          ...defaults,
          ...importedData,
          company: { ...defaults.company, ...(importedData.company || {}) },
          client: { ...defaults.client, ...(importedData.client || {}) },
          currency: { ...defaults.currency, ...(importedData.currency || {}) },
          document: { ...defaults.document, ...(importedData.document || {}) },
          payment: { ...defaults.payment, ...(importedData.payment || {}) },
        });
        setIoMessage({ type: 'success', text: 'Backup restored from JSON!' });
        setTimeout(() => setIoMessage(null), 3000);
      } catch (err) {
        setIoMessage({ type: 'error', text: 'Invalid JSON backup file' });
        setTimeout(() => setIoMessage(null), 3000);
      } finally {
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      }
    };
    reader.readAsText(file);
  };

  const updateSection = useCallback((section: string, sectionData: any) => {
    setDocumentData((prev: any) => {
      const updated = {
        ...prev,
        [section]: sectionData
      };

      if (section === 'currency' && sectionData.document?.number !== undefined) {
        updated.documentNumber = sectionData.document.number;
        updated.document = {
          ...updated.document,
          number: sectionData.document.number
        };
      }

      return updated;
    });
  }, [onChange]);

  const isLogisticsDoc = ['road-challan', 'delivery-instruction', 'eway-bill'].includes(documentType);
  const isPurchaseOrder = documentType === 'purchase-order';
  const isQuote = documentType === 'quotation';
  const isReceipt = documentType === 'receipt';

  const getBaseSections = () => [
    { id: 'company', name: isPurchaseOrder ? 'Buyer (Your Info)' : 'Company Info', icon: 'ri-building-line' },
    { id: 'client', name: isPurchaseOrder ? 'Vendor / Supplier' : isLogisticsDoc ? 'Consignee (Recipient)' : isReceipt ? 'Received From' : 'Client Info', icon: 'ri-user-line' },
    { id: 'currency', name: isQuote ? 'Currency & Validity' : 'Currency & Dates', icon: 'ri-money-dollar-circle-line' },
  ];

  const getTransportSections = () => {
    if (isLogisticsDoc) {
      return [{ id: 'transport', name: 'Transport & Shipment', icon: 'ri-truck-line' }];
    }
    if (documentType === 'work-order') {
      return [{ id: 'specificDetails', name: 'Job Details', icon: 'ri-tools-line' }];
    }
    if (documentType === 'credit-note') {
      return [{ id: 'specificDetails', name: 'Credit Reference', icon: 'ri-refund-line' }];
    }
    return [];
  };

  const getEndSections = () => [
    { id: 'items', name: isLogisticsDoc ? 'Goods / Packages' : 'Items & Quantities', icon: 'ri-list-check' },
    { id: 'payment', name: isLogisticsDoc ? 'Freight & Charges' : isQuote ? 'Estimate & Terms' : isReceipt ? 'Receipt Details' : 'Payment Summary', icon: 'ri-bank-card-line' },
    { id: 'notes', name: 'Notes & Signature', icon: 'ri-sticky-note-line' },
    { id: 'customize', name: 'Customize Design', icon: 'ri-palette-line' }
  ];

  const sections = [
    ...getBaseSections(),
    ...getTransportSections(),
    ...getEndSections()
  ];

  const getDocumentTitle = () => {
    switch (documentType) {
      case 'invoice': return 'Commercial Invoice';
      case 'work-order': return 'Work Order / Job Ticket';
      case 'purchase-order': return 'Purchase Order (PO)';
      case 'credit-note': return 'Credit Note / Memo';
      case 'quotation': return 'Quote / Estimate';
      case 'receipt': return 'Payment Receipt';
      case 'road-challan': return 'Delivery Note / Packing Slip';
      case 'delivery-instruction': return 'Shipping / Delivery Order';
      case 'eway-bill': return 'Bill of Lading / Waybill';
      default: return 'Document';
    }
  };

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'company':
        return (
          <CompanySection
            data={documentData.company}
            onChange={(data) => updateSection('company', data)}
          />
        );
      case 'client':
        return (
          <ClientSection
            data={documentData.client}
            onChange={(data) => updateSection('client', data)}
          />
        );
      case 'currency':
        return (
          <CurrencySection
            data={documentData.currency}
            onChange={(data) => updateSection('currency', data)}
          />
        );
      case 'transport':
        return (
          <TransportSection
            data={documentData.transport}
            onChange={(data) => updateSection('transport', data)}
            documentType={documentType}
          />
        );
      case 'specificDetails':
        return (
          <SpecificDetailsSection
            documentType={documentType}
            data={documentData.specificDetails}
            onChange={(data) => updateSection('specificDetails', data)}
          />
        );
      case 'items':
        return (
          <ItemsSection
            data={documentData.items}
            onChange={(data) => updateSection('items', data)}
            onPaymentUpdate={(payment) => updateSection('payment', payment)}
            documentType={documentType}
          />
        );
      case 'payment':
        return (
          <PaymentSection
            data={documentData.payment}
            onChange={(data) => updateSection('payment', data)}
          />
        );
      case 'notes':
        return (
          <NotesSection
            notes={documentData.notes}
            signature={documentData.signature}
            onNotesChange={(notes) => updateSection('notes', notes)}
            onSignatureChange={(signature) => updateSection('signature', signature)}
          />
        );
      case 'customize':
        return (
          <CustomizationSection
            data={documentData}
            onChange={(data) => {
              setDocumentData(data);
            }}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg h-fit">
      <div className="p-6 border-b border-gray-200 flex flex-wrap justify-between items-center gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-bold text-gray-900">
              Create {getDocumentTitle()}
            </h2>
            <span className="text-xs bg-green-100 text-green-700 font-medium px-2.5 py-0.5 rounded-full flex items-center gap-1">
              <i className="ri-check-line"></i> Auto-saved
            </span>
          </div>
          <p className="text-gray-600 text-sm mt-1">Fill in the details to generate your document</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleImportJSON}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="text-xs text-indigo-600 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-lg border border-indigo-200 font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Restore data from a JSON backup file"
          >
            <i className="ri-upload-2-line"></i>
            <span>Import JSON</span>
          </button>
          <button
            type="button"
            onClick={handleExportJSON}
            className="text-xs text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-lg border border-emerald-200 font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Download current document as JSON backup"
          >
            <i className="ri-download-2-line"></i>
            <span>Export JSON</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg border border-red-200 font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Clear all fields"
          >
            <i className="ri-delete-bin-line"></i>
            <span>Clear Form</span>
          </button>
        </div>
      </div>

      {ioMessage && (
        <div className={`mx-6 mt-4 px-4 py-2 rounded-lg text-xs font-medium flex items-center gap-2 ${
          ioMessage.type === 'success' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-red-50 text-red-700 border border-red-200'
        }`}>
          <i className={ioMessage.type === 'success' ? 'ri-check-line' : 'ri-error-warning-line'}></i>
          <span>{ioMessage.text}</span>
        </div>
      )}

      {/* Section Navigation */}
      <div className="px-6 py-4 border-b border-gray-200">
        <nav className="flex space-x-1 overflow-x-auto">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap ${
                activeSection === section.id
                  ? 'bg-indigo-100 text-indigo-700'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <i className={section.icon}></i>
              <span>{section.name}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Section Content */}
      <div className="p-6">
        {renderActiveSection()}
      </div>
    </div>
  );
}
