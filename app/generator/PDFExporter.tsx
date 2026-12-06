
'use client';

import { jsPDF } from 'jspdf';
import 'jspdf-autotable';

interface PDFExporterProps {
  documentType: string;
  data: any;
  pageSize?: string;
  onExportComplete?: () => void;
}

declare module 'jspdf' {
  interface jsPDF {
    autoTable: (options: any) => jsPDF;
  }
}

export default function PDFExporter({ documentType, data, pageSize = 'a4', onExportComplete }: PDFExporterProps) {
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
    if (isPurchaseOrder) return 'Delivery By';
    if (isLogisticsDoc) return 'Dispatch Date';
    if (isReceipt) return 'Payment Date';
    return 'Due Date';
  };

  const getFirstPartyTitle = () => {
    if (isPurchaseOrder) return 'VENDOR / SUPPLIER';
    if (isLogisticsDoc) return 'CONSIGNOR (SENDER)';
    if (isReceipt) return 'RECEIVED FROM';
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

  const processImageForPDF = (imageData: string): Promise<{ data: string; format: string; width: number; height: number } | null> => {
    return new Promise((resolve) => {
      if (!imageData || typeof imageData !== 'string') {
        resolve(null);
        return;
      }

      try {
        const img = new Image();
        img.onload = () => {
          try {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');

            if (!ctx) {
              resolve(null);
              return;
            }

            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img, 0, 0);

            const processedData = canvas.toDataURL('image/jpeg', 0.9);

            resolve({
              data: processedData,
              format: 'JPEG',
              width: img.width,
              height: img.height
            });
          } catch (error) {
            console.warn('Error processing image:', error);
            resolve(null);
          }
        };

        img.onerror = () => {
          console.warn('Error loading image');
          resolve(null);
        };

        img.src = imageData;
      } catch (error) {
        console.warn('Error creating image:', error);
        resolve(null);
      }
    });
  };

  const getPrimaryColorRGB = (colorInput: string): [number, number, number] => {
    // Handle Hex codes
    if (colorInput.startsWith('#')) {
      const hex = colorInput.replace('#', '');
      const r = parseInt(hex.substring(0, 2), 16);
      const g = parseInt(hex.substring(2, 4), 16);
      const b = parseInt(hex.substring(4, 6), 16);
      return [r, g, b];
    }

    const colors: { [key: string]: [number, number, number] } = {
      indigo: [79, 70, 229],
      blue: [37, 99, 235],
      purple: [124, 58, 237],
      green: [34, 197, 94],
      red: [239, 68, 68],
      orange: [249, 115, 22],
      gray: [75, 85, 99],
      black: [31, 41, 55],
    };
    return colors[colorInput] || colors.indigo;
  };

  const customization = data.customization || {};
  const layoutCustomization = customization.layout || {};
  const colorCustomization = customization.colors || {};
  const fontCustomization = customization.fonts || {};
  const companyCustomization = customization.company || {};
  const clientCustomization = customization.client || {};
  const itemsCustomization = customization.items || {};
  const brandingCustomization = customization.branding || {};

  // Check if we need a new page
  const checkPageBreak = (doc: jsPDF, currentY: number, requiredHeight: number, onNewPage?: () => number) => {
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 20;

    if (currentY + requiredHeight > pageHeight - margin) {
      doc.addPage();
      return onNewPage ? onNewPage() : 20;
    }

    return currentY;
  };

  // Safe text splitting that respects page width
  const safeTextSplit = (doc: jsPDF, text: string, maxWidth: number) => {
    if (!text) return [];
    try {
      return doc.splitTextToSize(text, maxWidth);
    } catch (error) {
      // If splitting fails, manually break the text
      const words = text.split(' ');
      const lines = [];
      let currentLine = '';

      for (const word of words) {
        const testLine = currentLine ? `${currentLine} ${word}` : word;
        const testWidth = doc.getTextWidth(testLine);

        if (testWidth <= maxWidth) {
          currentLine = testLine;
        } else {
          if (currentLine) {
            lines.push(currentLine);
            currentLine = word;
          } else {
            // Single word is too long, force break
            lines.push(word);
          }
        }
      }

      if (currentLine) {
        lines.push(currentLine);
      }

      return lines;
    }
  };

  const generatePDF = async () => {
    try {
      let format: any = 'a4';
      switch (pageSize) {
        case 'a4': format = 'a4'; break;
        case 'letter': format = 'letter'; break;
        case 'legal': format = 'legal'; break;
        case 'a3': format = 'a3'; break;
        default: format = 'a4';
      }

      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: format
      });

      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      const margin = 15;
      const contentWidth = pageWidth - (margin * 2);
      let yPosition = margin;

      const customSpacing = layoutCustomization.spacing ? layoutCustomization.spacing / 5 : 4;
      const primaryColor = getPrimaryColorRGB(colorCustomization.primary || 'indigo');

      // Draw page border
      doc.setDrawColor(229, 231, 235); // Gray-200
      doc.rect(margin - 5, margin - 5, pageWidth - (margin * 2) + 10, pageHeight - (margin * 2) + 10);

      // Add page borders to all pages
      const addPageBorder = () => {
        doc.setDrawColor(229, 231, 235);
        doc.rect(margin - 5, margin - 5, pageWidth - (margin * 2) + 10, pageHeight - (margin * 2) + 10);
      };

      // Watermark
      if (brandingCustomization.showWatermark && brandingCustomization.watermarkText) {
        doc.setFontSize(60);
        doc.setTextColor(150, 150, 150);
        doc.setFont('helvetica', 'bold');

        const watermarkWidth = doc.getTextWidth(brandingCustomization.watermarkText);
        const watermarkX = (pageWidth - watermarkWidth) / 2;
        const watermarkY = pageHeight / 2;

        doc.text(brandingCustomization.watermarkText, watermarkX, watermarkY, {
          angle: -45,
          opacity: brandingCustomization.watermarkOpacity || 0.1
        } as any);
      }

      // Header Section Helper (reused on every page)
      const headerHeight = layoutCustomization.headerHeight ? layoutCustomization.headerHeight / 5 : 35;
      const headerFontSize = fontCustomization.headerSize || 18;

      const drawHeader = (startY: number) => {
        // Draw Header Background
        doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
        doc.roundedRect(margin - 2, startY - 2, contentWidth + 4, headerHeight + 10, 3, 3, 'F');

        doc.setFontSize(headerFontSize);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(255, 255, 255); // White text for header

        // Company Info (Left)
        let leftHeaderY = startY + 5;
        if (hasCompanyData()) {
          const companyNameSize = fontCustomization.headerSize ? fontCustomization.headerSize - 2 : 16;
          doc.setFontSize(companyNameSize);
          doc.setFont('helvetica', 'bold');

          doc.text(data.company?.name || 'COMPANY NAME', margin + 2, leftHeaderY);

          if (companyCustomization.showAddress !== false && data.company?.address) {
            leftHeaderY += 6;
            doc.setFontSize(fontCustomization.bodySize || 10);
            doc.setFont('helvetica', 'normal');
            doc.setTextColor(224, 231, 255);

            const addressLines = safeTextSplit(doc, data.company.address, contentWidth / 2);
            addressLines.forEach((line: string) => {
              doc.text(line, margin + 2, leftHeaderY);
              leftHeaderY += 5;
            });
          }
          // Company contact details
          if (companyCustomization.showContact !== false) {
            if (data.company?.phone) {
              leftHeaderY += 1;
              doc.text(`Phone: ${data.company.phone}`, margin + 2, leftHeaderY);
              leftHeaderY += 5;
            }
            if (data.company?.email) {
              doc.text(`Email: ${data.company.email}`, margin + 2, leftHeaderY);
              leftHeaderY += 5;
            }
          }
        }

        // Document Info (Right)
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(headerFontSize + 6);
        doc.setFont('helvetica', 'bold');
        const title = getDocumentTitle();
        doc.text(title, pageWidth - margin - 5, startY + 5, { align: 'right' });

        let rightHeaderY = startY + 5 + 8;
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(224, 231, 255);

        if (getDocumentNumber()) {
          doc.text(`#${getDocumentNumber()}`, pageWidth - margin - 5, rightHeaderY, { align: 'right' });
          rightHeaderY += 5;
        }
        doc.text(`Date: ${formatDate(data.document?.date || data.documentDate)}`, pageWidth - margin - 5, rightHeaderY, { align: 'right' });
        if (data.document?.dueDate) {
          rightHeaderY += 5;
          doc.text(`${getSecondaryDateLabel()}: ${formatDate(data.document.dueDate)}`, pageWidth - margin - 5, rightHeaderY, { align: 'right' });
        }

        doc.setTextColor(0, 0, 0);
        return startY + headerHeight + 8;
      };

      const onNewPage = () => {
        addPageBorder();
        return drawHeader(margin);
      };

      const checkBreak = (currentY: number, requiredHeight: number) => {
        return checkPageBreak(doc, currentY, requiredHeight, onNewPage);
      };

      // Draw Header on Page 1
      yPosition = drawHeader(yPosition);

      // Client Information Section (Cards)
      if (hasClientData()) {
        // Calculate required height for Bill To
        let billToHeight = 18; // Base height (header + padding)
        if (clientCustomization.showBillTo !== false) {
          if (data.client?.name) billToHeight += 5;
          if (data.client?.company) billToHeight += 5;
          if (data.client?.address) {
            const lines = safeTextSplit(doc, data.client.address, (contentWidth / 2) - 10);
            billToHeight += lines.length * 5;
          }
          if (data.client?.phone) billToHeight += 5;
          if (data.client?.email) billToHeight += 5;
        }

        // Calculate required height for Ship To
        let shipToHeight = 18;
        if (clientCustomization.showShipTo !== false) {
          if (data.client?.name) shipToHeight += 5;
          if (data.client?.company) shipToHeight += 5;

          const shippingAddress = data.client?.sameAsBilling || !data.client?.shippingAddress
            ? data.client?.address
            : data.client?.shippingAddress;
          if (shippingAddress) {
            const lines = safeTextSplit(doc, shippingAddress, (contentWidth / 2) - 10);
            shipToHeight += lines.length * 5;
          }
          if (data.client?.sameAsBilling) shipToHeight += 5;
        }

        const clientSectionHeight = Math.max(billToHeight, shipToHeight, 30);

        yPosition = checkBreak(yPosition, clientSectionHeight);

        const cardWidth = (contentWidth / 2) - 3;
        const leftCardX = margin;
        const rightCardX = margin + cardWidth + 6;

        // Bill To Card
        if (clientCustomization.showBillTo !== false) {
          // Draw Card Background
          doc.setFillColor(249, 250, 251); // Gray-50
          doc.setDrawColor(229, 231, 235); // Gray-200
          doc.roundedRect(leftCardX, yPosition, cardWidth, clientSectionHeight, 2, 2, 'FD');

          // Header
          doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
          doc.roundedRect(leftCardX, yPosition, cardWidth, 8, 2, 2, 'F');

          doc.setTextColor(255, 255, 255);
          doc.setFontSize(9);
          doc.setFont('helvetica', 'bold');
          doc.text(getFirstPartyTitle(), leftCardX + 3, yPosition + 5);

          doc.setTextColor(0, 0, 0);
          let billY = yPosition + 14;

          if (data.client?.name) {
            doc.setFont('helvetica', 'bold');
            doc.text(data.client.name, leftCardX + 3, billY);
            billY += 5;
          }
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(9);

          if (data.client?.company) {
            doc.text(data.client.company, leftCardX + 3, billY);
            billY += 5;
          }
          if (data.client?.address) {
            const addressLines = safeTextSplit(doc, data.client.address, cardWidth - 6);
            addressLines.forEach((line: string) => {
              doc.text(line, leftCardX + 3, billY);
              billY += 5;
            });
          }
        }

        // Ship To Card
        if (clientCustomization.showShipTo !== false) {
          // Draw Card Background
          doc.setFillColor(249, 250, 251); // Gray-50
          doc.setDrawColor(229, 231, 235); // Gray-200
          doc.roundedRect(rightCardX, yPosition, cardWidth, clientSectionHeight, 2, 2, 'FD');

          // Header - Using Blue for Ship To
          doc.setFillColor(37, 99, 235); // Blue-600
          doc.roundedRect(rightCardX, yPosition, cardWidth, 8, 2, 2, 'F');

          doc.setTextColor(255, 255, 255);
          doc.setFontSize(9);
          doc.setFont('helvetica', 'bold');
          doc.text(getSecondPartyTitle(), rightCardX + 3, yPosition + 5);

          doc.setTextColor(0, 0, 0);
          let shipY = yPosition + 14;
          if (data.client?.name) {
            doc.setFont('helvetica', 'bold');
            doc.text(data.client.name, rightCardX + 3, shipY);
            shipY += 5;
          }
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(9);

          if (data.client?.company) {
            doc.text(data.client.company, rightCardX + 3, shipY);
            shipY += 5;
          }

          const shippingAddress = data.client?.sameAsBilling || !data.client?.shippingAddress
            ? data.client?.address
            : data.client?.shippingAddress;

          if (shippingAddress) {
            const shippingLines = safeTextSplit(doc, shippingAddress, cardWidth - 6);
            shippingLines.forEach((line: string) => {
              doc.text(line, rightCardX + 3, shipY);
              shipY += 5;
            });
          }
          if (data.client?.sameAsBilling) {
            doc.setFontSize(8);
            doc.setTextColor(22, 163, 74); // Green
            doc.text('Same as billing address', rightCardX + 3, shipY);
            doc.setTextColor(0, 0, 0);
          }
        }

        yPosition += clientSectionHeight + 6;
      }

      // Transport / Shipment Details for Logistics Documents
      if (isLogisticsDoc || hasTransportData()) {
        yPosition = checkBreak(yPosition, 30);
        doc.setFillColor(238, 242, 255); // Indigo-50
        doc.setDrawColor(199, 210, 254); // Indigo-200
        doc.roundedRect(margin, yPosition, contentWidth, 24, 2, 2, 'FD');

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.5);
        doc.setTextColor(67, 56, 202);
        doc.text('SHIPMENT & TRANSPORT DETAILS', margin + 3, yPosition + 5);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7.5);
        doc.setTextColor(31, 41, 55);

        const colW = contentWidth / 4;
        let tY = yPosition + 12;
        doc.text(`Mode: ${(data.transport?.transportMode || 'Road').toUpperCase()}`, margin + 3, tY);
        doc.text(`Vehicle: ${data.transport?.vehicleNumber || '—'}`, margin + colW + 3, tY);
        doc.text(`Carrier: ${data.transport?.transporterName || '—'}`, margin + colW * 2 + 3, tY);
        doc.text(`Tracking/BOL: ${data.transport?.lrNumber || data.transport?.ewayBillNumber || '—'}`, margin + colW * 3 + 3, tY);

        tY += 6;
        if (data.transport?.driverName) {
          doc.text(`Driver: ${data.transport.driverName}`, margin + 3, tY);
        }
        if (data.transport?.fromAddress) {
          doc.text(`From: ${data.transport.fromAddress.substring(0, 25)}`, margin + colW + 3, tY);
        }
        if (data.transport?.toAddress) {
          doc.text(`To: ${data.transport.toAddress.substring(0, 25)}`, margin + colW * 2 + 3, tY);
        }
        if (data.transport?.approxDistance) {
          doc.text(`Dist: ${data.transport.approxDistance} km`, margin + colW * 3 + 3, tY);
        }

        yPosition += 28;
      }

      // Work Order Job Specifications Box
      if (hasWorkOrderDetails()) {
        yPosition = checkBreak(yPosition, 26);
        doc.setFillColor(236, 253, 245); // emerald-50
        doc.setDrawColor(167, 243, 208); // emerald-200
        doc.roundedRect(margin, yPosition, contentWidth, 22, 2, 2, 'FD');

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.5);
        doc.setTextColor(6, 95, 70);
        doc.text('WORK ORDER & JOB SPECIFICATIONS', margin + 3, yPosition + 5);
        if (data.specificDetails?.priority) {
          doc.text(`PRIORITY: ${String(data.specificDetails.priority).toUpperCase()}`, pageWidth - margin - 3, yPosition + 5, { align: 'right' });
        }

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7.5);
        doc.setTextColor(31, 41, 55);
        const colW = contentWidth / 3;
        doc.text(`Technician: ${data.specificDetails?.assignedTo || '—'}`, margin + 3, yPosition + 12);
        doc.text(`Start Date: ${data.specificDetails?.scheduledDate ? formatDate(data.specificDetails.scheduledDate) : '—'}`, margin + colW + 3, yPosition + 12);
        doc.text(`Target Completion: ${data.specificDetails?.completionDate ? formatDate(data.specificDetails.completionDate) : '—'}`, margin + colW * 2 + 3, yPosition + 12);

        if (data.specificDetails?.jobSite) {
          doc.text(`Job Site: ${String(data.specificDetails.jobSite).substring(0, 90)}`, margin + 3, yPosition + 18);
        }
        yPosition += 26;
      }

      // Credit Note Reference Banner
      if (hasCreditNoteDetails()) {
        yPosition = checkBreak(yPosition, 24);
        doc.setFillColor(255, 247, 237); // orange-50
        doc.setDrawColor(254, 215, 170); // orange-200
        doc.roundedRect(margin, yPosition, contentWidth, 18, 2, 2, 'FD');

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.5);
        doc.setTextColor(154, 52, 18);
        doc.text('CREDIT MEMO REFERENCE & ADJUSTMENT', margin + 3, yPosition + 5);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7.5);
        doc.setTextColor(31, 41, 55);
        const colW = contentWidth / 4;
        doc.text(`Orig. Invoice: ${data.specificDetails?.originalInvoiceNumber || '—'}`, margin + 3, yPosition + 12);
        doc.text(`Inv. Date: ${data.specificDetails?.originalInvoiceDate ? formatDate(data.specificDetails.originalInvoiceDate) : '—'}`, margin + colW + 3, yPosition + 12);
        doc.text(`Reason: ${data.specificDetails?.creditReason || '—'}`, margin + colW * 2 + 3, yPosition + 12);
        doc.text(`RMA/Ref: ${data.specificDetails?.rmaNumber || '—'}`, margin + colW * 3 + 3, yPosition + 12);

        yPosition += 22;
      }

      // Items Table
      if (hasItems()) {
        yPosition = checkBreak(yPosition, 20);

        const tableColumns = hidePrices
          ? [
              ...(itemsCustomization.showItemNumbers !== false ? [{ header: '#', dataKey: 'index' }] : []),
              { header: 'Item / Description', dataKey: 'description' },
              { header: 'Code / SKU', dataKey: 'hsn' },
              { header: 'Qty', dataKey: 'quantity' }
            ]
          : [
              ...(itemsCustomization.showItemNumbers !== false ? [{ header: '#', dataKey: 'index' }] : []),
              { header: 'Item / Description', dataKey: 'description' },
              { header: 'Code / SKU', dataKey: 'hsn' },
              { header: 'Unit Price', dataKey: 'rate' },
              { header: 'Qty', dataKey: 'quantity' },
              { header: 'Taxable Val', dataKey: 'taxableValue' },
              ...(itemsCustomization.showTaxColumn !== false ? [{ header: 'Tax', dataKey: 'taxAmount' }] : []),
              { header: 'Total', dataKey: 'amount' }
            ];

        const tableRows = data.items.map((item: any, index: number) => {
          if (hidePrices) {
            return {
              ...(itemsCustomization.showItemNumbers !== false ? { index: (index + 1).toString() } : {}),
              description: item.description || '',
              hsn: item.hsn || '',
              quantity: item.quantity?.toString() || '0'
            };
          }
          const row = {
            ...(itemsCustomization.showItemNumbers !== false ? { index: (index + 1).toString() } : {}),
            description: item.description || '',
            hsn: item.hsn || '',
            rate: formatCurrency(item.rate || 0),
            quantity: item.quantity?.toString() || '0',
            taxableValue: formatCurrency(item.rate * item.quantity || 0),
            ...(itemsCustomization.showTaxColumn !== false ? { taxAmount: formatCurrency((item.rate * item.quantity * item.tax / 100) || 0) } : {}),
            amount: formatCurrency(item.amount || 0)
          };
          return row;
        });

        doc.autoTable({
          columns: tableColumns,
          body: tableRows,
          startY: yPosition,
          theme: 'grid',
          styles: {
            fontSize: fontCustomization.bodySize || 9,
            cellPadding: 3,
            lineColor: [229, 231, 235], // Gray-200
            lineWidth: 0.1,
            textColor: [0, 0, 0],
          },
          headStyles: {
            fillColor: [249, 250, 251], // Gray-50
            textColor: [17, 24, 39], // Gray-900
            fontStyle: 'bold',
            lineColor: [229, 231, 235],
          },
          columnStyles: {
            amount: { halign: 'right', fontStyle: 'bold' },
            rate: { halign: 'right' },
            quantity: { halign: 'center' },
            taxableValue: { halign: 'right' },
            taxAmount: { halign: 'right' }
          },
          margin: { top: margin + headerHeight + 8, left: margin, right: margin },
          didDrawPage: (hookData: any) => {
            addPageBorder();
            if (hookData.pageNumber > 1) {
              drawHeader(margin);
            }
          }
        });

        yPosition = (doc as any).lastAutoTable.finalY + 7;
      }

      // Payment Section (hidden in Packing Slip hidePrices mode)
      if (!hidePrices && hasPaymentData()) {
        yPosition = checkBreak(yPosition, 55);

        const leftColX = margin;
        const rightColX = pageWidth / 2 + 5;
        const colWidth = (contentWidth / 2) - 5;

        let leftY = yPosition;
        let rightY = yPosition;

        // Left Side
        if (isReceipt) {
          // Status PAID badge
          doc.setFillColor(240, 253, 244); // green-50
          doc.setDrawColor(34, 197, 94); // green-500
          doc.roundedRect(leftColX, leftY, colWidth, 20, 2, 2, 'FD');

          doc.setFontSize(8.5);
          doc.setFont('helvetica', 'bold');
          doc.setTextColor(22, 101, 52);
          doc.text('STATUS: FULLY PAID & RECEIVED', leftColX + 3, leftY + 7);

          doc.setFont('helvetica', 'normal');
          doc.setFontSize(7.5);
          doc.text('Official receipt acknowledging received funds.', leftColX + 3, leftY + 14);
          leftY += 26;
        } else if (isLogisticsDoc) {
          // Carrier Status Card
          doc.setFillColor(238, 242, 255); // indigo-50
          doc.setDrawColor(199, 210, 254);
          doc.roundedRect(leftColX, leftY, colWidth, 24, 2, 2, 'FD');

          doc.setFontSize(8.5);
          doc.setFont('helvetica', 'bold');
          doc.setTextColor(67, 56, 202);
          doc.text('DISPATCH & CARRIER STATUS', leftColX + 3, leftY + 6);

          doc.setFont('helvetica', 'normal');
          doc.setFontSize(7.5);
          doc.setTextColor(55, 65, 81);
          doc.text('Status: Dispatched & Handed to Carrier', leftColX + 3, leftY + 12);
          doc.text(`Carrier: ${data.transport?.transporterName || 'Designated Freight Carrier'}`, leftColX + 3, leftY + 17);
          leftY += 30;
        } else {
          // Payment Method Card (Left)
          if (data.payment?.paymentMethod) {
            // Background
            doc.setFillColor(240, 253, 244); // green-50
            doc.setDrawColor(187, 247, 208); // green-200
            doc.roundedRect(leftColX, leftY, colWidth, 15, 2, 2, 'FD');

            doc.setFontSize(8);
            doc.setFont('helvetica', 'bold');
            doc.setTextColor(0, 0, 0); // Ensure black text
            doc.text('PAYMENT METHOD', leftColX + 3, leftY + 5);

            doc.setFont('helvetica', 'normal');
            doc.text(data.payment.paymentMethod.replace('_', ' ').toUpperCase(), leftColX + 3, leftY + 11);
            leftY += 20;
          }

          // Bank Details (Left)
          if (data.payment?.paymentMethod === 'bank_transfer') {
            // Background
            doc.setFillColor(239, 246, 255); // blue-50
            doc.setDrawColor(191, 219, 254); // blue-200
            doc.roundedRect(leftColX, leftY, colWidth, 30, 2, 2, 'FD');

            doc.setFont('helvetica', 'bold');
            doc.text('BANK DETAILS', leftColX + 3, leftY + 5);

            doc.setFont('helvetica', 'normal');
            doc.setFontSize(7);
            let bankY = leftY + 10;
            if (data.payment.bankName) { doc.text(`Bank: ${data.payment.bankName}`, leftColX + 3, bankY); bankY += 4; }
            if (data.payment.accountName) { doc.text(`Account: ${data.payment.accountName}`, leftColX + 3, bankY); bankY += 4; }
            if (data.payment.accountNumber) { doc.text(`Account No: ${data.payment.accountNumber}`, leftColX + 3, bankY); bankY += 4; }
            if (data.payment.routingNumber) { doc.text(`IFSC/Routing: ${data.payment.routingNumber}`, leftColX + 3, bankY); bankY += 4; }

            leftY += 35;
          }
        }

        // Payment Summary Card (Right) - Compute exact height
        let summaryRowsCount = 2; // Subtotal + Tax
        if (data.payment?.discount) summaryRowsCount += 1;
        if (data.payment?.shipping) summaryRowsCount += 1;
        if (data.payment?.advancePayment) summaryRowsCount += 1;
        const summaryHeight = 16 + (summaryRowsCount * 6) + 14; // Header(10) + pad(6) + rows + divider+total(14)

        doc.setFillColor(249, 250, 251); // Gray-50
        doc.setDrawColor(229, 231, 235); // Gray-200
        doc.roundedRect(rightColX, yPosition, colWidth, summaryHeight, 2, 2, 'FD');

        // Header
        doc.setFillColor(31, 41, 55); // Gray-800
        doc.roundedRect(rightColX, yPosition, colWidth, 10, 2, 2, 'F');
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(9);
        doc.setFont('helvetica', 'bold');
        const summaryHeader = isReceipt ? 'RECEIPT SETTLEMENT' : isLogisticsDoc ? 'CHARGES & GOODS SUMMARY' : isQuote ? 'ESTIMATE SUMMARY' : isPurchaseOrder ? 'ORDER VALUE SUMMARY' : isCreditNote ? 'CREDIT VALUE SUMMARY' : 'PAYMENT SUMMARY';
        doc.text(summaryHeader, rightColX + 3, yPosition + 6);

        doc.setTextColor(0, 0, 0);
        let sumY = yPosition + 16;

        doc.setFontSize(9);
        doc.setFont('helvetica', 'normal');

        const drawSummaryRow = (label: string, value: string, color = [0, 0, 0]) => {
          doc.setTextColor(color[0], color[1], color[2]);
          doc.text(label, rightColX + 3, sumY);
          doc.text(value, rightColX + colWidth - 3, sumY, { align: 'right' });
          sumY += 6;
        };

        drawSummaryRow('Subtotal:', formatCurrency(data.payment?.subtotal || 0));
        drawSummaryRow('Tax / VAT:', formatCurrency(data.payment?.tax || 0));
        if (data.payment?.discount) drawSummaryRow('Discount:', `-${formatCurrency(data.payment.discount)}`, [220, 38, 38]);
        if (data.payment?.shipping) drawSummaryRow('Shipping / Freight:', formatCurrency(data.payment.shipping));
        if (data.payment?.advancePayment) drawSummaryRow(isReceipt ? 'Amount Received:' : 'Advance Payment:', `-${formatCurrency(data.payment?.advancePayment)}`, [220, 38, 38]);

        // Total
        sumY += 2;
        doc.setDrawColor(primaryColor[0], primaryColor[1], primaryColor[2]);
        doc.line(rightColX + 3, sumY, rightColX + colWidth - 3, sumY);
        sumY += 5;
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
        const totalLabel = isQuote ? 'ESTIMATED TOTAL:' : isCreditNote ? 'TOTAL CREDIT:' : isReceipt ? 'TOTAL AMOUNT:' : 'TOTAL:';
        doc.text(totalLabel, rightColX + 3, sumY);
        doc.text(formatCurrency(data.payment?.total || 0), rightColX + colWidth - 3, sumY, { align: 'right' });

        yPosition = Math.max(leftY, yPosition + summaryHeight) + 6;
      }

      // Notes Section (Full Width)
      if (hasNotes()) {
        // Calculate Note Height
        const noteLines = safeTextSplit(doc, data.notes, contentWidth - 6);
        const noteHeight = 14 + (noteLines.length * 4.5);

        yPosition = checkBreak(yPosition, noteHeight + 4);
        doc.setFillColor(249, 250, 251); // Gray-50
        doc.setDrawColor(229, 231, 235);
        doc.roundedRect(margin, yPosition, contentWidth, noteHeight, 2, 2, 'FD');

        doc.setFont('helvetica', 'bold');
        doc.setTextColor(0, 0, 0);
        doc.setFontSize(9);
        doc.text('NOTES', margin + 3, yPosition + 5);

        doc.setFont('helvetica', 'normal');
        let noteY = yPosition + 11;
        noteLines.forEach((line: string) => {
          doc.text(line, margin + 3, noteY);
          noteY += 4.5;
        });

        yPosition += noteHeight + 4;
      }

      // Terms Section (Full Width)
      if (hasTerms()) {
        // Calculate Terms Height
        const termLines = safeTextSplit(doc, data.document.terms, contentWidth - 6);
        const termsHeight = 14 + (termLines.length * 4.5);

        yPosition = checkBreak(yPosition, termsHeight + 4);
        doc.setFillColor(249, 250, 251); // Gray-50
        doc.setDrawColor(229, 231, 235);
        doc.roundedRect(margin, yPosition, contentWidth, termsHeight, 2, 2, 'FD');

        doc.setFont('helvetica', 'bold');
        doc.setTextColor(0, 0, 0);
        doc.setFontSize(9);
        doc.text('TERMS & CONDITIONS', margin + 3, yPosition + 5);

        doc.setFont('helvetica', 'normal');
        let termY = yPosition + 11;
        termLines.forEach((line: string) => {
          doc.text(line, margin + 3, termY);
          termY += 4.5;
        });

        yPosition += termsHeight + 4;
      }


      // Signature Section (Document-Specific Layouts)
      yPosition = checkBreak(yPosition, 26);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(0, 0, 0);

      if (isLogisticsDoc) {
        // Dual signature: Consignee Left, Carrier/Company Right
        doc.setFontSize(8.5);
        doc.setFont('helvetica', 'bold');
        doc.text('RECEIVED IN GOOD CONDITION', margin + 3, yPosition);
        doc.text('AUTHORIZED CARRIER / DISPATCHER', pageWidth - margin - 75, yPosition);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7.5);
        doc.setTextColor(100, 100, 100);
        doc.text('Recipient Stamp & Signature on Delivery', margin + 3, yPosition + 4);
        doc.text(`For ${data.company?.name || 'Company'}`, pageWidth - margin - 75, yPosition + 4);

        doc.setDrawColor(200, 200, 200);
        doc.line(margin + 3, yPosition + 18, margin + 65, yPosition + 18);
        doc.line(pageWidth - margin - 75, yPosition + 18, pageWidth - margin - 5, yPosition + 18);

        if (hasSignature()) {
          try {
            const signatureInfo = await processImageForPDF(data.signature);
            if (signatureInfo) {
              doc.addImage(signatureInfo.data, signatureInfo.format, pageWidth - margin - 70, yPosition + 5, 45, 12);
            }
          } catch (e) {
            console.warn(e);
          }
        }
        yPosition += 25;
      } else if (isQuote) {
        // Dual signature: Client Acceptance Left, Prepared By Right
        doc.setFontSize(8.5);
        doc.setFont('helvetica', 'bold');
        doc.text('CLIENT ACCEPTANCE & APPROVAL', margin + 3, yPosition);
        doc.text('PREPARED BY', pageWidth - margin - 75, yPosition);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7.5);
        doc.setTextColor(100, 100, 100);
        doc.text('Client Signature & Date', margin + 3, yPosition + 4);
        doc.text(`For ${data.company?.name || 'Company'}`, pageWidth - margin - 75, yPosition + 4);

        doc.setDrawColor(200, 200, 200);
        doc.line(margin + 3, yPosition + 18, margin + 65, yPosition + 18);
        doc.line(pageWidth - margin - 75, yPosition + 18, pageWidth - margin - 5, yPosition + 18);

        if (hasSignature()) {
          try {
            const signatureInfo = await processImageForPDF(data.signature);
            if (signatureInfo) {
              doc.addImage(signatureInfo.data, signatureInfo.format, pageWidth - margin - 70, yPosition + 5, 45, 12);
            }
          } catch (e) {
            console.warn(e);
          }
        }
        yPosition += 25;
      } else if (isPurchaseOrder) {
        // Dual signature: Vendor Confirmation Left, Authorized Buyer Right
        doc.setFontSize(8.5);
        doc.setFont('helvetica', 'bold');
        doc.text('VENDOR ACKNOWLEDGMENT', margin + 3, yPosition);
        doc.text('AUTHORIZED PURCHASING AGENT', pageWidth - margin - 75, yPosition);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7.5);
        doc.setTextColor(100, 100, 100);
        doc.text('Supplier Signature & Date', margin + 3, yPosition + 4);
        doc.text(`For ${data.company?.name || 'Company'}`, pageWidth - margin - 75, yPosition + 4);

        doc.setDrawColor(200, 200, 200);
        doc.line(margin + 3, yPosition + 18, margin + 65, yPosition + 18);
        doc.line(pageWidth - margin - 75, yPosition + 18, pageWidth - margin - 5, yPosition + 18);

        if (hasSignature()) {
          try {
            const signatureInfo = await processImageForPDF(data.signature);
            if (signatureInfo) {
              doc.addImage(signatureInfo.data, signatureInfo.format, pageWidth - margin - 70, yPosition + 5, 45, 12);
            }
          } catch (e) {
            console.warn(e);
          }
        }
        yPosition += 25;
      } else if (isWorkOrder) {
        // Dual signature: Client / Site Supervisor Left, Assigned Technician Right
        doc.setFontSize(8.5);
        doc.setFont('helvetica', 'bold');
        doc.text('CLIENT / SITE SUPERVISOR SIGN-OFF', margin + 3, yPosition);
        doc.text('TECHNICIAN / CONTRACTOR', pageWidth - margin - 75, yPosition);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7.5);
        doc.setTextColor(100, 100, 100);
        doc.text('Work inspected & completed satisfactorily', margin + 3, yPosition + 4);
        doc.text(data.specificDetails?.assignedTo || `For ${data.company?.name || 'Company'}`, pageWidth - margin - 75, yPosition + 4);

        doc.setDrawColor(200, 200, 200);
        doc.line(margin + 3, yPosition + 18, margin + 65, yPosition + 18);
        doc.line(pageWidth - margin - 75, yPosition + 18, pageWidth - margin - 5, yPosition + 18);

        if (hasSignature()) {
          try {
            const signatureInfo = await processImageForPDF(data.signature);
            if (signatureInfo) {
              doc.addImage(signatureInfo.data, signatureInfo.format, pageWidth - margin - 70, yPosition + 5, 45, 12);
            }
          } catch (e) {
            console.warn(e);
          }
        }
        yPosition += 25;
      } else {
        // Standard Authorized Signatory
        const signatureX = pageWidth - margin - 75;
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.5);
        doc.setTextColor(100, 100, 100);
        doc.text(`For ${data.company?.name || 'Company'}`, signatureX, yPosition);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(0, 0, 0);
        doc.text('Authorized Signatory', signatureX, yPosition + 5);

        doc.setDrawColor(200, 200, 200);
        doc.line(signatureX, yPosition + 18, pageWidth - margin - 5, yPosition + 18);

        if (hasSignature()) {
          try {
            const signatureInfo = await processImageForPDF(data.signature);
            if (signatureInfo) {
              doc.addImage(signatureInfo.data, signatureInfo.format, signatureX, yPosition + 6, 45, 11);
            }
          } catch (e) {
            console.warn(e);
          }
        }
        yPosition += 25;
      }

      // Custom Footer
      if (brandingCustomization.showFooter !== false && brandingCustomization.footerText) {
        yPosition = checkBreak(yPosition, 20);

        doc.setFontSize(fontCustomization.bodySize || 8);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(100, 100, 100);
        doc.text(brandingCustomization.footerText, pageWidth / 2, yPosition, { align: 'center' });
      }

      // Add Page Numbers on multi-page documents
      const totalPages = doc.getNumberOfPages();
      if (totalPages > 1) {
        for (let i = 1; i <= totalPages; i++) {
          doc.setPage(i);
          doc.setFontSize(8);
          doc.setFont('helvetica', 'normal');
          doc.setTextColor(130, 130, 130);
          doc.text(`Page ${i} of ${totalPages}`, pageWidth - margin, pageHeight - 7, { align: 'right' });
        }
      }

      const fileName = `${getDocumentTitle()}_${getDocumentNumber() || 'DOC'}_${new Date().toISOString().split('T')[0]}.pdf`;
      doc.save(fileName);

      if (onExportComplete) {
        onExportComplete();
      }

      return true;
    } catch (error) {
      console.error('PDF generation error:', error);
      return false;
    }
  };

  return { generatePDF };
}
