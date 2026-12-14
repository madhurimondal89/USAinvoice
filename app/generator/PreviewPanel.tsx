
'use client';

import PDFExporter from './PDFExporter';
import { useState } from 'react';

interface PreviewPanelProps {
  documentType: string;
  data: any;
  fullPreview?: boolean;
  pageSize?: string;
  onPageSizeChange?: (size: string) => void;
  onToggleFullPreview?: () => void;
}

export default function PreviewPanel({ documentType, data = {}, fullPreview = false, pageSize = 'a4', onPageSizeChange, onToggleFullPreview }: PreviewPanelProps) {
  const [isExporting, setIsExporting] = useState(false);
  const [exportStatus, setExportStatus] = useState<string>('');

  const isLogisticsDoc = ['road-challan', 'delivery-instruction', 'eway-bill'].includes(documentType);
  const isQuote = documentType === 'quotation';
  const isPurchaseOrder = documentType === 'purchase-order';
  const isReceipt = documentType === 'receipt';
  const isCreditNote = documentType === 'credit-note';
  const isWorkOrder = documentType === 'work-order';
  const hidePrices = Boolean(data.transport?.hidePrices);

  const hasWorkOrderDetails = () => {
    const d = data.specificDetails;
    return isWorkOrder && d && (d.assignedTo || d.jobSite || d.priority || d.scheduledDate || d.completionDate);
  };

  const hasCreditNoteDetails = () => {
    const d = data.specificDetails;
    return isCreditNote && d && (d.originalInvoiceNumber || d.originalInvoiceDate || d.creditReason || d.rmaNumber);
  };

  const getSecondaryDateLabel = () => {
    if (isQuote) return 'Valid Until';
    if (isPurchaseOrder) return 'Delivery Expected';
    if (isLogisticsDoc) return 'Dispatch Date';
    if (isReceipt) return 'Payment Date';
    return 'Due Date';
  };

  const getFirstPartyTitle = () => {
    if (isPurchaseOrder) return 'VENDOR / SUPPLIER';
    if (isLogisticsDoc) return 'CONSIGNOR (DISPATCH FROM)';
    if (isReceipt) return 'RECEIVED FROM (CLIENT)';
    return 'BILL TO';
  };

  const getSecondPartyTitle = () => {
    if (isPurchaseOrder) return 'DELIVER TO / SHIP TO';
    if (isLogisticsDoc) return 'CONSIGNEE (DELIVER TO)';
    if (isReceipt) return 'PAYMENT DETAILS';
    return 'SHIP TO';
  };

  const hasTransportData = () => {
    return data.transport && (
      data.transport.vehicleNumber ||
      data.transport.transporterName ||
      data.transport.lrNumber ||
      data.transport.ewayBillNumber ||
      data.transport.driverName ||
      data.transport.fromAddress ||
      data.transport.toAddress
    );
  };

  const getDocumentTitle = () => {
    switch (documentType) {
      case 'invoice': return 'COMMERCIAL INVOICE';
      case 'work-order': return 'WORK ORDER';
      case 'purchase-order': return 'PURCHASE ORDER';
      case 'credit-note': return 'CREDIT NOTE / MEMO';
      case 'quotation': return 'QUOTE / ESTIMATE';
      case 'receipt': return 'PAYMENT RECEIPT';
      case 'road-challan': return 'DELIVERY NOTE / PACKING SLIP';
      case 'delivery-instruction': return 'SHIPPING / DELIVERY ORDER';
      case 'eway-bill': return 'BILL OF LADING (BOL)';
      default: return 'DOCUMENT';
    }
  };

  const getPaymentMethodIcon = (method: string) => {
    const iconMap: Record<string, string> = {
      'bank_transfer': 'ri-bank-line',
      'credit_card': 'ri-bank-card-line',
      'paypal': 'ri-paypal-line',
      'check': 'ri-file-check-line',
      'cash': 'ri-money-dollar-circle-line',
      'crypto': 'ri-bit-coin-line',
      'wire_transfer': 'ri-exchange-line',
      'mobile_payment': 'ri-smartphone-line'
    };
    return iconMap[method] || 'ri-money-dollar-circle-line';
  };

  const formatCurrency = (amount: number) => {
    const currencySymbol = data.currency?.currencySymbol || '$';
    const decimalPlaces = parseInt(data.currency?.decimalPlaces || '2');
    const currencyFormat = data.currency?.currencyFormat || 'before';

    const formattedAmount = amount.toFixed(decimalPlaces);

    if (currencyFormat === 'after') {
      return `${formattedAmount}${currencySymbol}`;
    } else {
      return `${currencySymbol}${formattedAmount}`;
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return new Date().toLocaleDateString();
    return new Date(dateString).toLocaleDateString();
  };

  const getShippingAddress = () => {
    if (data.client?.sameAsBilling) {
      return {
        address: data.client?.address || '',
        city: data.client?.city || '',
        state: data.client?.state || '',
        zip: data.client?.zip || ''
      };
    } else {
      return {
        address: data.client?.shippingAddress || '',
        city: data.client?.shippingCity || '',
        state: data.client?.shippingState || '',
        zip: data.client?.shippingZip || ''
      };
    }
  };

  const getPageDimensions = () => {
    switch (pageSize) {
      case 'a4':
        return { width: '210mm', height: '297mm' };
      case 'letter':
        return { width: '8.5in', height: '11in' };
      case 'legal':
        return { width: '8.5in', height: '14in' };
      case 'a3':
        return { width: '297mm', height: '420mm' };
      default:
        return { width: '210mm', height: '297mm' };
    }
  };

  const getDocumentNumber = () => {
    return data.document?.number || data.documentNumber || '';
  };

  const hasCompanyData = () => {
    return data.company?.name || data.company?.address || data.company?.phone || data.company?.email;
  };

  const hasClientData = () => {
    return data.client?.name || data.client?.address || data.client?.phone || data.client?.email || data.client?.company;
  };

  const hasItems = () => {
    return data.items && data.items.length > 0;
  };

  const hasPaymentData = () => {
    return data.payment && (data.payment.subtotal > 0 || data.payment.tax > 0 || data.payment.discount > 0 || data.payment.shipping > 0 || data.payment.advancePayment > 0);
  };

  const hasNotes = () => {
    return data.notes && data.notes.trim() !== '';
  };

  const hasTerms = () => {
    return data.document?.terms && data.document.terms.trim() !== '';
  };

  const hasSignature = () => {
    return data.signature;
  };

  const customization = data.customization || {};
  const layoutCustomization = customization.layout || {};
  const colorCustomization = customization.colors || {};
  const fontCustomization = customization.fonts || {};
  const companyCustomization = customization.company || {};
  const clientCustomization = customization.client || {};
  const itemsCustomization = customization.items || {};
  const brandingCustomization = customization.branding || {};

  const getCustomStyles = () => {
    const primaryColor = colorCustomization.primary || 'indigo';
    const backgroundColor = colorCustomization.background || '#ffffff';
    const textColor = colorCustomization.text || '#000000';
    const headerFont = fontCustomization.header !== 'default' ? fontCustomization.header : undefined;
    const bodyFont = fontCustomization.body !== 'default' ? fontCustomization.body : undefined;
    const headerSize = fontCustomization.headerSize || 24;
    const bodySize = fontCustomization.bodySize || 12;
    const spacing = layoutCustomization.spacing || 20;

    return {
      backgroundColor,
      color: textColor,
      fontFamily: bodyFont,
      fontSize: `${bodySize}px`,
      lineHeight: fontCustomization.lineHeight || 1.4,
      '--primary-color': primaryColor,
      '--header-font': headerFont,
      '--header-size': `${headerSize}px`,
      '--spacing': `${spacing}px`,
    };
  };

  const getHeaderGradient = () => {
    const primaryColor = colorCustomization.primary || 'indigo';
    const gradientMap: Record<string, string> = {
      indigo: 'linear-gradient(135deg, rgb(67, 56, 202) 0%, rgb(79, 70, 229) 55%, rgb(109, 40, 217) 100%)',
      blue: 'linear-gradient(135deg, rgb(29, 78, 216) 0%, rgb(37, 99, 235) 55%, rgb(3, 105, 161) 100%)',
      purple: 'linear-gradient(135deg, rgb(109, 40, 217) 0%, rgb(124, 58, 237) 55%, rgb(147, 51, 234) 100%)',
      green: 'linear-gradient(135deg, rgb(21, 128, 61) 0%, rgb(22, 163, 74) 55%, rgb(13, 148, 136) 100%)',
      red: 'linear-gradient(135deg, rgb(185, 28, 28) 0%, rgb(220, 38, 38) 55%, rgb(225, 29, 72) 100%)',
      orange: 'linear-gradient(135deg, rgb(194, 65, 12) 0%, rgb(234, 88, 12) 55%, rgb(217, 119, 6) 100%)',
      gray: 'linear-gradient(135deg, rgb(55, 65, 81) 0%, rgb(75, 85, 99) 55%, rgb(107, 114, 128) 100%)',
      black: 'linear-gradient(135deg, rgb(17, 24, 39) 0%, rgb(31, 41, 55) 55%, rgb(55, 65, 81) 100%)'
    };
    return gradientMap[primaryColor] || gradientMap.indigo;
  };

  const getCompanyNameStyle = () => {
    const style = companyCustomization.nameStyle || 'bold';
    const styles: Record<string, React.CSSProperties> = {
      normal: {},
      bold: { fontWeight: 'bold' },
      italic: { fontStyle: 'italic' },
      underline: { textDecoration: 'underline' }
    };
    return styles[style] || styles.bold;
  };

  const getLogoPosition = () => {
    const position = companyCustomization.logoPosition || 'left';
    const positionMap: Record<string, string> = {
      left: 'justify-start',
      center: 'justify-center',
      right: 'justify-end'
    };
    return positionMap[position] || positionMap.left;
  };

  const getClientBorderStyle = () => {
    const borderStyle = clientCustomization.borderStyle || 'rounded';
    const styleMap: Record<string, string> = {
      none: '',
      solid: 'border-2 border-gray-400',
      rounded: 'border border-gray-200 rounded-lg',
      shadow: 'border border-gray-200 rounded-lg shadow-md'
    };
    return styleMap[borderStyle] || styleMap.rounded;
  };

  const getTableStyle = () => {
    const tableStyle = itemsCustomization.tableStyle || 'bordered';
    const headerBg = itemsCustomization.headerBackground || '#f9fafb';
    const alternateBg = itemsCustomization.alternateRowColor || '#f9fafb';

    return {
      tableStyle,
      headerBg,
      alternateBg
    };
  };

  const pageDimensions = getPageDimensions();
  const containerClass = fullPreview
    ? "bg-white shadow-2xl max-w-4xl mx-auto"
    : "bg-white rounded-xl shadow-lg h-fit";

  return (
    <div className={containerClass}>
      {/* Header */}
      <div className="p-4 border-b border-gray-200 bg-gray-50 rounded-t-xl print:hidden">
        <div className="flex flex-wrap justify-between items-center gap-3">
          <h3 className="text-lg font-semibold text-gray-900">Document Preview</h3>
          <div className="flex items-center gap-3">
            {fullPreview && onPageSizeChange && (
              <div className="flex items-center space-x-2">
                <label className="text-sm font-medium text-gray-700">Page Size:</label>
                <select
                  value={pageSize}
                  onChange={(e) => onPageSizeChange(e.target.value)}
                  className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                >
                  <option value="a4">A4 (210 × 297 mm)</option>
                  <option value="letter">Letter (8.5 × 11 in)</option>
                  <option value="legal">Legal (8.5 × 14 in)</option>
                  <option value="a3">A3 (297 × 420 mm)</option>
                </select>
              </div>
            )}
            {onToggleFullPreview && (
              <button
                type="button"
                onClick={onToggleFullPreview}
                className="bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 px-3 py-1.5 rounded-lg text-sm font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                title={fullPreview ? 'Exit Full View' : 'Open Full View'}
              >
                <i className={fullPreview ? 'ri-fullscreen-exit-line' : 'ri-fullscreen-line'}></i>
                <span>{fullPreview ? 'Back to Editor' : 'Full View'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => window.print()}
              className="bg-gray-800 hover:bg-gray-900 text-white px-3 py-1.5 rounded-lg text-sm font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Print document directly"
            >
              <i className="ri-printer-line"></i>
              <span>Print</span>
            </button>
          </div>
        </div>
      </div>

      {/* Preview Container - Fits available space cleanly without horizontal cut-off */}
      <div className="overflow-x-hidden overflow-y-auto print:overflow-visible" style={{ maxHeight: fullPreview ? 'none' : '80vh' }}>
        <div className="p-4 sm:p-6 bg-gray-100 print:p-0 print:bg-white">
          <div
            id="printable-document"
            className="bg-white shadow-lg mx-auto break-inside-avoid relative"
            style={{
              width: '100%',
              maxWidth: fullPreview ? pageDimensions.width : '100%',
              minHeight: fullPreview ? pageDimensions.height : 'auto',
              padding: fullPreview ? (layoutCustomization.spacing ? `${layoutCustomization.spacing}px` : '20mm') : '24px',
              pageBreakAfter: 'always',
              ...getCustomStyles()
            }}
          >
            {/* Watermark */}
            {brandingCustomization.showWatermark && brandingCustomization.watermarkText && (
              <div
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
                style={{
                  fontSize: '60px',
                  color: colorCustomization.text || '#000000',
                  opacity: brandingCustomization.watermarkOpacity || 0.1,
                  transform: 'rotate(-45deg)',
                  zIndex: 1,
                  fontWeight: 'bold'
                }}
              >
                {brandingCustomization.watermarkText}
              </div>
            )}

            {/* Header with Gradient Background - Apply Customization */}
            <div
              className="relative mb-8 p-6 sm:p-8 rounded-lg overflow-hidden"
              style={{
                background: getHeaderGradient(),
                minHeight: layoutCustomization.headerHeight ? `${layoutCustomization.headerHeight}px` : '120px',
                zIndex: 2
              }}
            >
              <div className="flex justify-between items-start gap-6">
                <div className={`flex items-center gap-4 flex-1 min-w-0 ${getLogoPosition()}`}>
                  {companyCustomization.showLogo !== false && data.company?.logo && (
                    <div className="w-20 h-16 bg-white rounded-lg flex items-center justify-center p-2 shadow-md shrink-0">
                      <img src={data.company.logo} alt="Company Logo" className="w-full h-full object-contain" />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <div
                      className="text-2xl font-bold text-white mb-1.5 break-words"
                      style={{
                        ...getCompanyNameStyle(),
                        fontSize: fontCustomization.headerSize ? `${fontCustomization.headerSize}px` : '24px',
                        fontFamily: fontCustomization.header !== 'default' ? fontCustomization.header : undefined
                      }}
                    >
                      {hasCompanyData() ? (data.company?.name || 'Company Name') : 'Company Name'}
                    </div>
                    {hasCompanyData() && companyCustomization.showAddress !== false && (
                      <div className="text-white/90 text-sm">
                        {data.company?.address && <div className="break-words">{data.company.address}</div>}
                        {companyCustomization.showContact !== false && (
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1">
                            {data.company?.phone && (
                              <span className="flex items-center space-x-1">
                                <i className="ri-phone-line text-xs"></i>
                                <span>{data.company.phone}</span>
                              </span>
                            )}
                            {data.company?.email && (
                              <span className="flex items-center space-x-1 break-all">
                                <i className="ri-mail-line text-xs shrink-0"></i>
                                <span>{data.company.email}</span>
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
                <div className="text-right shrink-0 max-w-[45%]">
                  <div
                    className="font-bold text-white mb-1.5 leading-tight break-words"
                    style={{
                      fontSize: fontCustomization.headerSize ? `${Math.min(fontCustomization.headerSize + 2, 26)}px` : '24px',
                      fontFamily: fontCustomization.header !== 'default' ? fontCustomization.header : undefined
                    }}
                  >
                    {getDocumentTitle()}
                  </div>
                  <div className="text-white/90 space-y-0.5">
                    {getDocumentNumber() && (
                      <div className="text-sm font-medium">#{getDocumentNumber()}</div>
                    )}
                    <div className="text-sm">Date: {formatDate(data.document?.date || data.documentDate)}</div>
                    {data.document?.dueDate && (
                      <div className="text-sm">{getSecondaryDateLabel()}: {formatDate(data.document.dueDate)}</div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Client / Party Information Cards */}
            {hasClientData() && (
              <div className={`grid gap-6 mb-8 ${clientCustomization.layout === 'stacked' ? 'grid-cols-1' : clientCustomization.layout === 'compact' ? 'grid-cols-1 md:grid-cols-2 gap-2' : 'grid-cols-1 md:grid-cols-2'}`}>
                {/* First Party Card */}
                {clientCustomization.showBillTo !== false && (
                  <div className={`bg-gray-50 overflow-hidden ${getClientBorderStyle()}`}>
                    <div className="bg-indigo-600 text-white px-4 py-3 rounded-t-lg">
                      <div className="font-bold text-sm">{getFirstPartyTitle()}</div>
                    </div>
                    <div className="p-4">
                      <div className="font-bold text-gray-900 mb-1">{data.client?.name || (isPurchaseOrder ? 'Vendor / Supplier Name' : 'Client Name')}</div>
                      {data.client?.company && (
                        <div className="text-gray-600 text-sm mb-2">{data.client.company}</div>
                      )}
                      <div className="text-gray-600 text-sm">
                        {data.client?.address && <div>{data.client.address}</div>}
                        <div>
                          {data.client?.city && `${data.client.city}, `}
                          {data.client?.state && `${data.client.state} `}
                          {data.client?.zip}
                        </div>
                        {clientCustomization.showContact !== false && (
                          <div>
                            {data.client?.phone && <div>{data.client.phone}</div>}
                            {data.client?.email && <div>{data.client.email}</div>}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Second Party Card */}
                {clientCustomization.showShipTo !== false && (
                  <div className={`bg-gray-50 overflow-hidden ${getClientBorderStyle()}`}>
                    <div className="bg-blue-600 text-white px-4 py-3 rounded-t-lg">
                      <div className="font-bold text-sm">{getSecondPartyTitle()}</div>
                    </div>
                    <div className="p-4">
                      <div className="font-bold text-gray-900 mb-1">{data.client?.name || 'Client Name'}</div>
                      {data.client?.company && (
                        <div className="text-gray-600 text-sm mb-2">{data.client.company}</div>
                      )}
                      <div className="text-gray-600 text-sm">
                        {data.client?.sameAsBilling ? (
                          <div>
                            {data.client?.address && <div>{data.client.address}</div>}
                            <div>
                              {data.client?.city && `${data.client.city}, `}
                              {data.client?.state && `${data.client.state} `}
                              {data.client?.zip}
                            </div>
                            <div className="text-xs text-green-600 mt-2 flex items-center space-x-1">
                              <i className="ri-check-line"></i>
                              <span>Same as billing address</span>
                            </div>
                          </div>
                        ) : isWorkOrder ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="border-t-2 border-gray-400 pt-3">
                    <div className="font-bold text-gray-900 text-sm">CLIENT / SITE SUPERVISOR SIGN-OFF</div>
                    <div className="text-xs text-gray-500 mt-1">Work inspected and completed satisfactorily</div>
                    <div className="h-12 mt-2 flex items-end">
                      <span className="text-xs text-gray-400 italic">Client Signature & Date</span>
                    </div>
                  </div>
                  <div className="border-t-2 border-gray-400 pt-3 md:text-right">
                    <div className="font-bold text-gray-900 text-sm">TECHNICIAN / CONTRACTOR</div>
                    <div className="text-xs text-gray-500 mt-1">{data.specificDetails?.assignedTo || (data.company?.name || 'Authorized Technician')}</div>
                    <div className="h-12 mt-2 flex items-end md:justify-end">
                      {data.signature ? (
                        <img src={data.signature} alt="Signature" className="max-h-12 object-contain" />
                      ) : (
                        <span className="text-xs text-gray-400 italic">Technician Signature</span>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                          <div>
                            {getShippingAddress().address && <div>{getShippingAddress().address}</div>}
                            <div>
                              {getShippingAddress().city && `${getShippingAddress().city}, `}
                              {getShippingAddress().state && `${getShippingAddress().state} `}
                              {getShippingAddress().zip}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Transport & Shipment Information (Only for Logistics Documents or when Transport data is provided) */}
            {(isLogisticsDoc || hasTransportData()) && (
              <div className="mb-8 bg-indigo-50/50 border border-indigo-200 rounded-lg p-5">
                <div className="flex items-center space-x-2 text-indigo-700 font-bold text-sm mb-3">
                  <i className="ri-truck-line text-lg"></i>
                  <span>SHIPMENT & TRANSPORT DETAILS</span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div className="bg-white p-3 rounded-lg border border-indigo-100 shadow-sm">
                    <span className="text-gray-500 text-xs block font-medium">Transport Mode</span>
                    <span className="font-semibold text-gray-900 capitalize flex items-center gap-1.5 mt-0.5">
                      <i className="ri-route-line text-indigo-600"></i>
                      {data.transport?.transportMode || 'Road Freight'}
                    </span>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-indigo-100 shadow-sm">
                    <span className="text-gray-500 text-xs block font-medium">Vehicle / Container No</span>
                    <span className="font-semibold text-gray-900 block mt-0.5">{data.transport?.vehicleNumber || '—'}</span>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-indigo-100 shadow-sm">
                    <span className="text-gray-500 text-xs block font-medium">Carrier / Transporter</span>
                    <span className="font-semibold text-gray-900 block mt-0.5">{data.transport?.transporterName || '—'}</span>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-indigo-100 shadow-sm">
                    <span className="text-gray-500 text-xs block font-medium">Tracking / BOL / LR No</span>
                    <span className="font-semibold text-gray-900 block mt-0.5">{data.transport?.lrNumber || data.transport?.ewayBillNumber || '—'}</span>
                  </div>
                  {data.transport?.driverName && (
                    <div className="bg-white p-3 rounded-lg border border-indigo-100 shadow-sm">
                      <span className="text-gray-500 text-xs block font-medium">Driver Contact</span>
                      <span className="font-semibold text-gray-900 block mt-0.5">{data.transport.driverName} {data.transport.driverPhone ? `(${data.transport.driverPhone})` : ''}</span>
                    </div>
                  )}
                  {data.transport?.fromAddress && (
                    <div className="bg-white p-3 rounded-lg border border-indigo-100 shadow-sm">
                      <span className="text-gray-500 text-xs block font-medium">Origin Port / Address</span>
                      <span className="font-semibold text-gray-900 block mt-0.5">{data.transport.fromAddress}</span>
                    </div>
                  )}
                  {data.transport?.toAddress && (
                    <div className="bg-white p-3 rounded-lg border border-indigo-100 shadow-sm">
                      <span className="text-gray-500 text-xs block font-medium">Destination / Delivery Address</span>
                      <span className="font-semibold text-gray-900 block mt-0.5">{data.transport.toAddress}</span>
                    </div>
                  )}
                  {data.transport?.approxDistance && (
                    <div className="bg-white p-3 rounded-lg border border-indigo-100 shadow-sm">
                      <span className="text-gray-500 text-xs block font-medium">Approx Distance</span>
                      <span className="font-semibold text-gray-900 block mt-0.5">{data.transport.approxDistance} km</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Work Order Job Details Card */}
            {hasWorkOrderDetails() && (
              <div className="mb-8 bg-emerald-50/70 border border-emerald-200 rounded-lg p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2 text-emerald-800 font-bold text-sm">
                    <i className="ri-tools-line text-lg"></i>
                    <span>WORK ORDER & JOB SPECIFICATIONS</span>
                  </div>
                  {data.specificDetails?.priority && (
                    <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full uppercase ${
                      data.specificDetails.priority === 'Urgent' ? 'bg-red-100 text-red-700' :
                      data.specificDetails.priority === 'High' ? 'bg-orange-100 text-orange-700' :
                      'bg-emerald-100 text-emerald-700'
                    }`}>
                      Priority: {data.specificDetails.priority}
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                  {data.specificDetails?.assignedTo && (
                    <div className="bg-white p-3 rounded-lg border border-emerald-100">
                      <span className="text-gray-500 text-xs block font-medium">Assigned Technician</span>
                      <span className="font-semibold text-gray-900 block mt-0.5">{data.specificDetails.assignedTo}</span>
                    </div>
                  )}
                  {data.specificDetails?.jobSite && (
                    <div className="bg-white p-3 rounded-lg border border-emerald-100 sm:col-span-2">
                      <span className="text-gray-500 text-xs block font-medium">Job Site / Location</span>
                      <span className="font-semibold text-gray-900 block mt-0.5">{data.specificDetails.jobSite}</span>
                    </div>
                  )}
                  {data.specificDetails?.scheduledDate && (
                    <div className="bg-white p-3 rounded-lg border border-emerald-100">
                      <span className="text-gray-500 text-xs block font-medium">Scheduled Start</span>
                      <span className="font-semibold text-gray-900 block mt-0.5">{formatDate(data.specificDetails.scheduledDate)}</span>
                    </div>
                  )}
                  {data.specificDetails?.completionDate && (
                    <div className="bg-white p-3 rounded-lg border border-emerald-100">
                      <span className="text-gray-500 text-xs block font-medium">Target Completion</span>
                      <span className="font-semibold text-gray-900 block mt-0.5">{formatDate(data.specificDetails.completionDate)}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Credit Note Reference Banner */}
            {hasCreditNoteDetails() && (
              <div className="mb-8 bg-orange-50/70 border border-orange-200 rounded-lg p-5">
                <div className="flex items-center space-x-2 text-orange-800 font-bold text-sm mb-3">
                  <i className="ri-refund-line text-lg"></i>
                  <span>CREDIT MEMO REFERENCE & ADJUSTMENT</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                  {data.specificDetails?.originalInvoiceNumber && (
                    <div className="bg-white p-3 rounded-lg border border-orange-100">
                      <span className="text-gray-500 text-xs block font-medium">Original Invoice #</span>
                      <span className="font-semibold text-gray-900 block mt-0.5">{data.specificDetails.originalInvoiceNumber}</span>
                    </div>
                  )}
                  {data.specificDetails?.originalInvoiceDate && (
                    <div className="bg-white p-3 rounded-lg border border-orange-100">
                      <span className="text-gray-500 text-xs block font-medium">Original Invoice Date</span>
                      <span className="font-semibold text-gray-900 block mt-0.5">{formatDate(data.specificDetails.originalInvoiceDate)}</span>
                    </div>
                  )}
                  {data.specificDetails?.creditReason && (
                    <div className="bg-white p-3 rounded-lg border border-orange-100">
                      <span className="text-gray-500 text-xs block font-medium">Reason for Credit</span>
                      <span className="font-semibold text-gray-900 block mt-0.5">{data.specificDetails.creditReason}</span>
                    </div>
                  )}
                  {data.specificDetails?.rmaNumber && (
                    <div className="bg-white p-3 rounded-lg border border-orange-100">
                      <span className="text-gray-500 text-xs block font-medium">RMA / Ref #</span>
                      <span className="font-semibold text-gray-900 block mt-0.5">{data.specificDetails.rmaNumber}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Items Table - Only show if items exist */}
            {hasItems() && (
              <div className="mb-8">
                <div className="overflow-x-auto border border-gray-300 rounded-lg">
                  <table className="w-full border-collapse min-w-full">
                    <thead>
                      <tr style={{ backgroundColor: getTableStyle().headerBg }}>
                        {itemsCustomization.showItemNumbers !== false && (
                          <th className="border border-gray-300 px-4 py-3 text-left font-bold text-sm text-gray-900 min-w-12">#</th>
                        )}
                        <th className="border border-gray-300 px-4 py-3 text-left font-bold text-sm text-gray-900 min-w-64">Description</th>
                        <th className="border border-gray-300 px-4 py-3 text-center font-bold text-sm text-gray-900 min-w-20">Qty</th>
                        {!hidePrices && (
                          <th className="border border-gray-300 px-4 py-3 text-right font-bold text-sm text-gray-900 min-w-24">Rate</th>
                        )}
                        {!hidePrices && itemsCustomization.showTaxColumn !== false && (
                          <th className="border border-gray-300 px-4 py-3 text-center font-bold text-sm text-gray-900 min-w-24">Tax (%)</th>
                        )}
                        {!hidePrices && (
                          <th className="border border-gray-300 px-4 py-3 text-right font-bold text-sm text-gray-900 min-w-28">Amount</th>
                        )}
                      </tr>
                    </thead>
                    <tbody>
                      {data.items.map((item: any, index: number) => (
                        <tr key={index} style={{
                          backgroundColor: getTableStyle().tableStyle === 'zebra' && index % 2 === 1 ? getTableStyle().alternateBg : 'white'
                        }}>
                          {itemsCustomization.showItemNumbers !== false && (
                            <td className="border border-gray-300 px-4 py-3 text-center text-sm">{index + 1}</td>
                          )}
                          <td className="border border-gray-300 px-4 py-3 text-sm">{item.description}</td>
                          <td className="border border-gray-300 px-4 py-3 text-center text-sm">{item.quantity}</td>
                          {!hidePrices && (
                            <td className="border border-gray-300 px-4 py-3 text-right text-sm">{formatCurrency(item.rate)}</td>
                          )}
                          {!hidePrices && itemsCustomization.showTaxColumn !== false && (
                            <td className="border border-gray-300 px-4 py-3 text-center text-sm">{item.tax}%</td>
                          )}
                          {!hidePrices && (
                            <td className="border border-gray-300 px-4 py-3 text-right text-sm font-bold">{formatCurrency(item.amount)}</td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Payment / Summary Section (hidden when Packing Slip hidePrices is enabled) */}
            {!hidePrices && hasPaymentData() && (
              <div className="mb-8">
                {isReceipt && (
                  <div className="mb-4 bg-green-50 border-2 border-dashed border-green-500 rounded-lg p-4 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                        <i className="ri-check-line"></i>
                      </div>
                      <div>
                        <div className="text-green-900 font-bold text-sm">PAYMENT RECEIVED WITH THANKS</div>
                        <div className="text-green-700 text-xs">Official receipt confirming payment received in full.</div>
                      </div>
                    </div>
                    <div className="border-2 border-green-600 text-green-700 font-black px-3 py-1 rounded text-sm uppercase tracking-wider">
                      PAID
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Left Side */}
                  <div className="space-y-6">
                    {isLogisticsDoc ? (
                      <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
                        <div className="font-bold text-indigo-900 mb-2 text-sm flex items-center gap-1.5">
                          <i className="ri-shield-check-line text-indigo-600"></i>
                          <span>DISPATCH & VERIFICATION STATUS</span>
                        </div>
                        <div className="space-y-1.5 text-sm text-gray-700">
                          <div><strong>Status:</strong> Dispatched & Handed to Carrier</div>
                          <div><strong>Condition:</strong> Goods inspected and verified in sound order</div>
                          {data.transport?.vehicleNumber && <div><strong>Vehicle No:</strong> {data.transport.vehicleNumber}</div>}
                          {data.transport?.transporterName && <div><strong>Carrier:</strong> {data.transport.transporterName}</div>}
                        </div>
                      </div>
                    ) : isWorkOrder ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="border-t-2 border-gray-400 pt-3">
                    <div className="font-bold text-gray-900 text-sm">CLIENT / SITE SUPERVISOR SIGN-OFF</div>
                    <div className="text-xs text-gray-500 mt-1">Work inspected and completed satisfactorily</div>
                    <div className="h-12 mt-2 flex items-end">
                      <span className="text-xs text-gray-400 italic">Client Signature & Date</span>
                    </div>
                  </div>
                  <div className="border-t-2 border-gray-400 pt-3 md:text-right">
                    <div className="font-bold text-gray-900 text-sm">TECHNICIAN / CONTRACTOR</div>
                    <div className="text-xs text-gray-500 mt-1">{data.specificDetails?.assignedTo || (data.company?.name || 'Authorized Technician')}</div>
                    <div className="h-12 mt-2 flex items-end md:justify-end">
                      {data.signature ? (
                        <img src={data.signature} alt="Signature" className="max-h-12 object-contain" />
                      ) : (
                        <span className="text-xs text-gray-400 italic">Technician Signature</span>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                      <>
                        {/* Payment Method */}
                        {data.payment?.paymentMethod && (
                          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                            <div className="font-bold text-gray-900 mb-2 text-sm">PAYMENT METHOD</div>
                            <div className="flex items-center space-x-2">
                              <i className={`${getPaymentMethodIcon(data.payment.paymentMethod)} text-green-600`}></i>
                              <span className="text-gray-700 text-sm capitalize">{data.payment.paymentMethod.replace('_', ' ')}</span>
                            </div>
                          </div>
                        )}

                        {/* Bank Details */}
                        {data.payment?.paymentMethod === 'bank_transfer' && (
                          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                            <div className="font-bold text-gray-900 mb-2 text-sm">BANK DETAILS</div>
                            <div className="space-y-1 text-sm text-gray-700">
                              {data.payment.bankName && <div><strong>Bank:</strong> {data.payment.bankName}</div>}
                              {data.payment.accountName && <div><strong>Account:</strong> {data.payment.accountName}</div>}
                              {data.payment.accountNumber && <div><strong>Account No:</strong> {data.payment.accountNumber}</div>}
                              {data.payment.routingNumber && <div><strong>Routing/SWIFT:</strong> {data.payment.routingNumber}</div>}
                            </div>
                          </div>
                        )}

                        {/* Payment Instructions */}
                        {data.payment?.paymentInstructions && (
                          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                            <div className="font-bold text-gray-900 mb-2 text-sm">PAYMENT INSTRUCTIONS</div>
                            <div className="text-gray-700 text-sm whitespace-pre-wrap">{data.payment.paymentInstructions}</div>
                          </div>
                        )}
                      </>
                    )}
                  </div>

                  {/* Right Side - Payment Summary */}
                  <div className="bg-gray-50 border border-gray-200 rounded-lg overflow-hidden">
                    <div className="bg-gray-900 text-white px-4 py-3">
                      <div className="font-bold text-sm">
                        {isReceipt ? 'RECEIPT SETTLEMENT' : isLogisticsDoc ? 'CHARGES & GOODS SUMMARY' : isQuote ? 'ESTIMATE SUMMARY' : isPurchaseOrder ? 'ORDER VALUE SUMMARY' : isCreditNote ? 'CREDIT ADJUSTMENT SUMMARY' : 'PAYMENT SUMMARY'}
                      </div>
                    </div>
                    <div className="p-4 space-y-2">
                      <div className="flex justify-between text-sm text-gray-600">
                        <span>Subtotal:</span>
                        <span>{formatCurrency(data.payment?.subtotal || 0)}</span>
                      </div>
                      <div className="flex justify-between text-sm text-gray-600">
                        <span>Tax / VAT:</span>
                        <span>{formatCurrency(data.payment?.tax || 0)}</span>
                      </div>
                      {data.payment?.discount > 0 && (
                        <div className="flex justify-between text-sm text-red-600">
                          <span>Discount:</span>
                          <span>-{formatCurrency(data.payment.discount)}</span>
                        </div>
                      )}
                      {data.payment?.shipping > 0 && (
                        <div className="flex justify-between text-sm text-gray-600">
                          <span>Shipping / Freight:</span>
                          <span>{formatCurrency(data.payment.shipping)}</span>
                        </div>
                      )}
                      {data.payment?.advancePayment > 0 && (
                        <div className="flex justify-between text-sm text-red-600">
                          <span>{isReceipt ? 'Amount Received:' : 'Advance Payment:'}</span>
                          <span>-{formatCurrency(data.payment.advancePayment)}</span>
                        </div>
                      )}
                      <div className="border-t border-indigo-600 pt-2 mt-3">
                        <div className="flex justify-between font-bold text-indigo-600">
                          <span>{isQuote ? 'ESTIMATED TOTAL:' : isCreditNote ? 'TOTAL CREDIT VALUE:' : isReceipt ? 'TOTAL AMOUNT:' : 'TOTAL:'}</span>
                          <span>{formatCurrency(data.payment?.total || 0)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Notes Section - Only show if notes exist */}
            {hasNotes() && (
              <div className="mb-8">
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                  <div className="font-bold text-gray-900 mb-2 text-sm">{isQuote ? 'QUOTATION NOTES & CONDITIONS' : isLogisticsDoc ? 'DISPATCH INSTRUCTIONS' : 'NOTES'}</div>
                  <div className="text-gray-600 text-sm whitespace-pre-wrap">{data.notes}</div>
                </div>
              </div>
            )}

            {/* Terms Section - Only show if terms exist */}
            {hasTerms() && (
              <div className="mb-8">
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                  <div className="font-bold text-gray-900 mb-2 text-sm">{isQuote ? 'PROPOSAL TERMS & ACCEPTANCE' : 'TERMS & CONDITIONS'}</div>
                  <div className="text-gray-600 text-sm whitespace-pre-wrap">{data.document.terms}</div>
                </div>
              </div>
            )}

            {/* Footer with Document-Specific Signatures */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-6">
              {isLogisticsDoc ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="border-t-2 border-gray-400 pt-3">
                    <div className="font-bold text-gray-900 text-sm">RECEIVED IN GOOD CONDITION</div>
                    <div className="text-xs text-gray-500 mt-1">Consignee / Recipient Signature & Official Stamp</div>
                    <div className="h-12 mt-2 flex items-end">
                      <span className="text-xs text-gray-400 italic">Sign / Stamp on delivery</span>
                    </div>
                  </div>
                  <div className="border-t-2 border-gray-400 pt-3 md:text-right">
                    <div className="font-bold text-gray-900 text-sm">AUTHORIZED DISPATCHER / CARRIER</div>
                    <div className="text-xs text-gray-500 mt-1">For {data.company?.name || 'Company Name'}</div>
                    <div className="h-12 mt-2 flex items-end md:justify-end">
                      {data.signature ? (
                        <img src={data.signature} alt="Signature" className="max-h-12 object-contain" />
                      ) : isWorkOrder ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="border-t-2 border-gray-400 pt-3">
                    <div className="font-bold text-gray-900 text-sm">CLIENT / SITE SUPERVISOR SIGN-OFF</div>
                    <div className="text-xs text-gray-500 mt-1">Work inspected and completed satisfactorily</div>
                    <div className="h-12 mt-2 flex items-end">
                      <span className="text-xs text-gray-400 italic">Client Signature & Date</span>
                    </div>
                  </div>
                  <div className="border-t-2 border-gray-400 pt-3 md:text-right">
                    <div className="font-bold text-gray-900 text-sm">TECHNICIAN / CONTRACTOR</div>
                    <div className="text-xs text-gray-500 mt-1">{data.specificDetails?.assignedTo || (data.company?.name || 'Authorized Technician')}</div>
                    <div className="h-12 mt-2 flex items-end md:justify-end">
                      {data.signature ? (
                        <img src={data.signature} alt="Signature" className="max-h-12 object-contain" />
                      ) : (
                        <span className="text-xs text-gray-400 italic">Technician Signature</span>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                        <span className="text-xs text-gray-400 italic">Authorized Signature</span>
                      )}
                    </div>
                  </div>
                </div>
              ) : isQuote ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="border-t-2 border-gray-400 pt-3">
                    <div className="font-bold text-gray-900 text-sm">CLIENT ACCEPTANCE & APPROVAL</div>
                    <div className="text-xs text-gray-500 mt-1">I approve the quoted specifications & pricing above</div>
                    <div className="h-12 mt-2 flex items-end">
                      <span className="text-xs text-gray-400 italic">Client Signature & Date</span>
                    </div>
                  </div>
                  <div className="border-t-2 border-gray-400 pt-3 md:text-right">
                    <div className="font-bold text-gray-900 text-sm">PREPARED BY</div>
                    <div className="text-xs text-gray-500 mt-1">For {data.company?.name || 'Company Name'}</div>
                    <div className="h-12 mt-2 flex items-end md:justify-end">
                      {data.signature ? (
                        <img src={data.signature} alt="Signature" className="max-h-12 object-contain" />
                      ) : isWorkOrder ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="border-t-2 border-gray-400 pt-3">
                    <div className="font-bold text-gray-900 text-sm">CLIENT / SITE SUPERVISOR SIGN-OFF</div>
                    <div className="text-xs text-gray-500 mt-1">Work inspected and completed satisfactorily</div>
                    <div className="h-12 mt-2 flex items-end">
                      <span className="text-xs text-gray-400 italic">Client Signature & Date</span>
                    </div>
                  </div>
                  <div className="border-t-2 border-gray-400 pt-3 md:text-right">
                    <div className="font-bold text-gray-900 text-sm">TECHNICIAN / CONTRACTOR</div>
                    <div className="text-xs text-gray-500 mt-1">{data.specificDetails?.assignedTo || (data.company?.name || 'Authorized Technician')}</div>
                    <div className="h-12 mt-2 flex items-end md:justify-end">
                      {data.signature ? (
                        <img src={data.signature} alt="Signature" className="max-h-12 object-contain" />
                      ) : (
                        <span className="text-xs text-gray-400 italic">Technician Signature</span>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                        <span className="text-xs text-gray-400 italic">Authorized Representative</span>
                      )}
                    </div>
                  </div>
                </div>
              ) : isPurchaseOrder ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="border-t-2 border-gray-400 pt-3">
                    <div className="font-bold text-gray-900 text-sm">SUPPLIER ACKNOWLEDGMENT</div>
                    <div className="text-xs text-gray-500 mt-1">Accepted order & confirmed delivery schedule</div>
                    <div className="h-12 mt-2 flex items-end">
                      <span className="text-xs text-gray-400 italic">Vendor Signature & Date</span>
                    </div>
                  </div>
                  <div className="border-t-2 border-gray-400 pt-3 md:text-right">
                    <div className="font-bold text-gray-900 text-sm">AUTHORIZED PURCHASING AGENT</div>
                    <div className="text-xs text-gray-500 mt-1">For {data.company?.name || 'Company Name'}</div>
                    <div className="h-12 mt-2 flex items-end md:justify-end">
                      {data.signature ? (
                        <img src={data.signature} alt="Signature" className="max-h-12 object-contain" />
                      ) : isWorkOrder ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="border-t-2 border-gray-400 pt-3">
                    <div className="font-bold text-gray-900 text-sm">CLIENT / SITE SUPERVISOR SIGN-OFF</div>
                    <div className="text-xs text-gray-500 mt-1">Work inspected and completed satisfactorily</div>
                    <div className="h-12 mt-2 flex items-end">
                      <span className="text-xs text-gray-400 italic">Client Signature & Date</span>
                    </div>
                  </div>
                  <div className="border-t-2 border-gray-400 pt-3 md:text-right">
                    <div className="font-bold text-gray-900 text-sm">TECHNICIAN / CONTRACTOR</div>
                    <div className="text-xs text-gray-500 mt-1">{data.specificDetails?.assignedTo || (data.company?.name || 'Authorized Technician')}</div>
                    <div className="h-12 mt-2 flex items-end md:justify-end">
                      {data.signature ? (
                        <img src={data.signature} alt="Signature" className="max-h-12 object-contain" />
                      ) : (
                        <span className="text-xs text-gray-400 italic">Technician Signature</span>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                        <span className="text-xs text-gray-400 italic">Authorized Signature</span>
                      )}
                    </div>
                  </div>
                </div>
              ) : isWorkOrder ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="border-t-2 border-gray-400 pt-3">
                    <div className="font-bold text-gray-900 text-sm">CLIENT / SITE SUPERVISOR SIGN-OFF</div>
                    <div className="text-xs text-gray-500 mt-1">Work inspected and completed satisfactorily</div>
                    <div className="h-12 mt-2 flex items-end">
                      <span className="text-xs text-gray-400 italic">Client Signature & Date</span>
                    </div>
                  </div>
                  <div className="border-t-2 border-gray-400 pt-3 md:text-right">
                    <div className="font-bold text-gray-900 text-sm">TECHNICIAN / CONTRACTOR</div>
                    <div className="text-xs text-gray-500 mt-1">{data.specificDetails?.assignedTo || (data.company?.name || 'Authorized Technician')}</div>
                    <div className="h-12 mt-2 flex items-end md:justify-end">
                      {data.signature ? (
                        <img src={data.signature} alt="Signature" className="max-h-12 object-contain" />
                      ) : (
                        <span className="text-xs text-gray-400 italic">Technician Signature</span>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex justify-between items-end">
                  <div className="text-xs text-gray-500">
                    <div>Thank you for your business!</div>
                    <div>Generated on {new Date().toLocaleDateString()}</div>
                  </div>
                  <div className="border-t-2 border-gray-400 pt-2 text-right min-w-[200px]">
                    <div className="text-xs text-gray-500 mb-1">For {data.company?.name || 'Company Name'}</div>
                    <div className="h-12 flex items-end justify-end">
                      {data.signature ? (
                        <img src={data.signature} alt="Signature" className="max-h-12 object-contain" />
                      ) : isWorkOrder ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="border-t-2 border-gray-400 pt-3">
                    <div className="font-bold text-gray-900 text-sm">CLIENT / SITE SUPERVISOR SIGN-OFF</div>
                    <div className="text-xs text-gray-500 mt-1">Work inspected and completed satisfactorily</div>
                    <div className="h-12 mt-2 flex items-end">
                      <span className="text-xs text-gray-400 italic">Client Signature & Date</span>
                    </div>
                  </div>
                  <div className="border-t-2 border-gray-400 pt-3 md:text-right">
                    <div className="font-bold text-gray-900 text-sm">TECHNICIAN / CONTRACTOR</div>
                    <div className="text-xs text-gray-500 mt-1">{data.specificDetails?.assignedTo || (data.company?.name || 'Authorized Technician')}</div>
                    <div className="h-12 mt-2 flex items-end md:justify-end">
                      {data.signature ? (
                        <img src={data.signature} alt="Signature" className="max-h-12 object-contain" />
                      ) : (
                        <span className="text-xs text-gray-400 italic">Technician Signature</span>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                        <div className="text-xs font-semibold text-gray-600">Authorized Signature</div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Custom Footer - Only show if enabled */}
            {brandingCustomization.showFooter !== false && brandingCustomization.footerText && (
              <div className="mt-8 pt-4 border-t border-gray-200">
                <div className="text-center text-sm text-gray-600">
                  {brandingCustomization.footerText}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
