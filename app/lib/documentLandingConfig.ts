export interface DocumentFAQ {
  q: string;
  a: string;
}

export interface DocumentReference {
  label: string;
  url: string;
}

export interface DocumentLandingConfig {
  slug: string;
  docType: string;
  name: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  previewImage: string;
  previewAlt: string;
  overviewParagraphs: string[];
  useCases: string[];
  requiredFields: string[];
  howToSteps: string[];
  complianceTip: string;
  faqs: DocumentFAQ[];
  references: DocumentReference[];
}

export const DOCUMENT_LANDING_PAGES: Record<string, DocumentLandingConfig> = {
  "commercial-invoice": {
    slug: "commercial-invoice",
    docType: "invoice",
    name: "Commercial Invoice",
    h1: "Free US Commercial Invoice Generator",
    metaTitle: "Free US Commercial Invoice Generator — Instant PDF",
    metaDescription:
      "Create professional US commercial invoices free in your browser. Supports USD, Sales Tax & VAT, Net 15/30/60 terms, logos, and instant multi-page PDF export.",
    intro:
      "Generate clean, audit-ready US domestic and international commercial invoices with itemized line items, per-item tax calculations, bank/ACH payment instructions, and custom branding—with zero sign-up.",
    previewImage: "/images/previews/commercial-invoice-template-us.svg",
    previewAlt: "US Commercial Invoice template preview showing itemized line items and sales tax breakdown",
    overviewParagraphs: [
      "A Commercial Invoice is the primary legal and accounting record of a sale between a seller and a buyer. In the United States, it serves both domestic B2B/freelance billing and international customs valuation when shipping goods across borders.",
      "USAinvoice lets you format invoices in US Letter (8.5 × 11 in), Legal, or A4, switch between Tax Exclusive (US Sales Tax) and Tax Inclusive (EU/UK VAT) per item, and export multi-page PDFs with repeating table headers—all 100% locally in your browser without uploading client data."
    ],
    useCases: [
      "Freelancers, consultants, and agencies billing US or international clients",
      "Cross-border e-commerce and wholesale shipments requiring customs valuation",
      "Recurring B2B retainers with Net 15, Net 30, or Net 60 payment terms",
    ],
    requiredFields: [
      "Unique invoice number, issue date, and payment due date",
      "Seller legal name, address, EIN/Tax ID, and optional company logo",
      "Buyer / Bill-To and Ship-To details",
      "Itemized descriptions, quantities, unit prices, and tax rates",
      "Payment method instructions (ACH, wire, check, or card)",
    ],
    howToSteps: [
      "Enter your company name, address, EIN or Tax ID, and upload your logo.",
      "Add your client's Bill-To and Ship-To information, then select USD ($), EUR (€), or GBP (£).",
      "Add line items with quantities, unit prices, and select Tax Exclusive or Tax Inclusive mode.",
      "Preview your layout on US Letter or A4 and click Export PDF or download a JSON backup."
    ],
    complianceTip:
      "Use Tax Exclusive mode for US Sales Tax (added on top of subtotal) or Tax Inclusive mode for EU/UK VAT.",
    faqs: [
      {
        q: "Is this US Commercial Invoice generator free with no watermark?",
        a: "Yes. You can create, customize, print, and export unlimited commercial invoices as PDFs for free with zero forced watermarks and no account sign-up."
      },
      {
        q: "Does it support both US Sales Tax and EU/UK VAT?",
        a: "Yes. You can toggle between Tax Exclusive mode (standard US Sales Tax added on top of net prices) and Tax Inclusive mode (EU/UK VAT extracted from gross prices) per item."
      },
      {
        q: "Are my client and invoice details stored on your servers?",
        a: "No. Everything runs 100% client-side in your browser. Drafts auto-save in your device's localStorage and can be exported as a JSON backup."
      }
    ],
    references: [
      { label: "IRS Business Recordkeeping Guidelines", url: "https://www.irs.gov/businesses/small-businesses-self-employed/recordkeeping" },
      { label: "U.S. Customs & Border Protection — Commercial Invoice Guide", url: "https://www.cbp.gov/trade/basic-import-export" }
    ]
  },
  quote: {
    slug: "quote",
    docType: "quotation",
    name: "Quote / Estimate",
    h1: "Free Online Quote & Estimate Generator",
    metaTitle: "Free Quote & Estimate Generator — PDF Proposals",
    metaDescription:
      "Build formal business quotes and project estimates free online. Includes Valid Until expiry dates, itemized pricing, discounts, and client acceptance sign-off.",
    intro:
      "Send polished price quotations and project estimates to prospective clients before work begins. Clearly define scope, validity dates, and itemized costs with instant PDF export.",
    previewImage: "/images/previews/quote-estimate-template.svg",
    previewAlt: "Price Quotation and Estimate template preview with Valid Until date and client acceptance block",
    overviewParagraphs: [
      "A formal Quote or Estimate establishes clear expectations on deliverables, unit rates, taxes, and expiration dates before a project starts or goods are ordered. Presenting an itemized PDF quote reduces scope creep and speeds up client approval.",
      "With USAinvoice, you can set a 'Valid Until' expiry date, apply percentage or fixed discounts, include a client acceptance signature block, and save your quote as a JSON file so you can convert it into a commercial invoice once approved."
    ],
    useCases: [
      "Contractors, agencies, and service providers pitching fixed-price or hourly scopes",
      "B2B suppliers providing formal RFQs and volume pricing proposals",
      "Home services, IT, and creative teams needing written client sign-off",
    ],
    requiredFields: [
      "Quote / Estimate reference number and issue date",
      "Valid Until expiration date to lock in pricing",
      "Detailed scope of work, deliverables, and unit rates",
      "Estimated taxes, discounts, and total project cost",
      "Client acceptance signature block and terms",
    ],
    howToSteps: [
      "Fill in your business details, logo, and the prospective client's contact information.",
      "Set the quote reference number, issue date, and 'Valid Until' expiration date.",
      "List proposed deliverables or products with estimated quantities, rates, and applicable tax.",
      "Include acceptance terms and export a clean PDF proposal to send to your client."
    ],
    complianceTip:
      "Always include a Valid Until date and clear payment schedule terms so quotes convert cleanly into commercial invoices.",
    faqs: [
      {
        q: "What is the difference between a Quote and an Estimate?",
        a: "A Quote is typically a fixed-price offer valid until a specific date, while an Estimate provides an approximate cost range for variable-scope work. USAinvoice supports both formats."
      },
      {
        q: "Can my client sign the generated quote?",
        a: "Yes. The Quote template includes a dedicated Client Acceptance signature block so your customer can sign and return the PDF."
      },
      {
        q: "Can I reuse a quote template for multiple clients?",
        a: "Yes. Your company details auto-save in your browser's localStorage, and you can export or import JSON templates anytime."
      }
    ],
    references: [
      { label: "SBA — Writing a Business Proposal & Pricing Guide", url: "https://www.sba.gov/business-guide/plan-your-business" }
    ]
  },
  "purchase-order": {
    slug: "purchase-order",
    docType: "purchase-order",
    name: "Purchase Order (PO)",
    h1: "Free Purchase Order (PO) Template & Generator",
    metaTitle: "Free Purchase Order (PO) Generator — Instant PDF",
    metaDescription:
      "Create official commercial purchase orders (PO) free in your browser. Add vendor details, ship-to addresses, expected delivery dates, and authorized buyer signatures.",
    intro:
      "Issue structured commercial purchase orders to vendors and suppliers to authorize purchases, lock in unit pricing, and streamline accounts payable matching.",
    previewImage: "/images/previews/purchase-order-template.svg",
    previewAlt: "Purchase Order (PO) template preview with vendor details, ship-to dock, and expected delivery date",
    overviewParagraphs: [
      "A Purchase Order (PO) is a buyer-issued commercial document specifying exact SKUs, quantities, agreed unit prices, delivery dates, and payment terms. Once accepted by a supplier, a PO acts as a legally binding purchase contract.",
      "USAinvoice automatically adapts labels to 'Vendor / Supplier', adds an 'Expected Delivery Date' field, and provides an authorized buyer signature block so your procurement and accounting teams can perform clean three-way matching."
    ],
    useCases: [
      "Procurement teams ordering inventory, raw materials, or equipment",
      "Small businesses formalizing vendor agreements before delivery",
      "Operations managers tracking expected delivery dates and ship-to docks",
    ],
    requiredFields: [
      "Unique Purchase Order (PO) number and order date",
      "Vendor / Supplier name, contact, and billing details",
      "Ship-To warehouse or office address and expected delivery date",
      "SKU descriptions, quantities, agreed unit prices, and tax",
      "Authorized buyer signature and payment terms",
    ],
    howToSteps: [
      "Enter your company's buyer information and Ship-To warehouse or office address.",
      "Add the Vendor / Supplier details, PO number, order date, and expected delivery date.",
      "List requested SKUs, quantities, and agreed unit prices with tax settings.",
      "Export the PO as a multi-page PDF and send it to your supplier for fulfillment."
    ],
    complianceTip:
      "Reference your PO number on subsequent packing slips and vendor invoices to simplify three-way accounting reconciliation.",
    faqs: [
      {
        q: "What makes a Purchase Order different from an Invoice?",
        a: "A buyer sends a Purchase Order to authorize a purchase before delivery, whereas a seller sends an Invoice to request payment after goods or services are delivered."
      },
      {
        q: "Can I specify a separate Ship-To warehouse address on the PO?",
        a: "Yes. You can enter a dedicated Ship-To address alongside your billing address so vendors deliver directly to the right dock or job site."
      },
      {
        q: "Does the PO generator support multi-page item lists?",
        a: "Yes. Long SKU lists automatically paginate across multiple pages with repeating table headers and page numbers."
      }
    ],
    references: [
      { label: "Uniform Commercial Code (UCC) Article 2 — Sales", url: "https://www.law.cornell.edu/ucc/2" }
    ]
  },
  "work-order": {
    slug: "work-order",
    docType: "work-order",
    name: "Work Order / Job Ticket",
    h1: "Free Work Order & Job Ticket Generator",
    metaTitle: "Free Work Order Generator — Job Tickets & PDF",
    metaDescription:
      "Create field service work orders and job tickets free online. Track assigned technicians, priority levels, job sites, parts, labor, and dual sign-off.",
    intro:
      "Authorize and document field service, maintenance, repair, or contractor jobs with technician assignments, priority levels, parts/labor breakdowns, and completion sign-off.",
    previewImage: "/images/previews/work-order-template.svg",
    previewAlt: "Work Order and Job Ticket template preview showing assigned technician, priority level, and parts/labor",
    overviewParagraphs: [
      "Work Orders and Job Tickets bridge the gap between dispatchers, field technicians, and customers. They ensure everyone agrees on the scope of repair or installation, priority level, scheduled arrival, and parts or labor costs.",
      "USAinvoice includes dedicated Work Order fields—Assigned Technician, Job Site Location, Priority Level, Scheduled Date, and Completion Date—plus dual sign-off blocks for both the technician and the client."
    ],
    useCases: [
      "HVAC, plumbing, electrical, and facility maintenance dispatches",
      "IT field technicians and equipment repair shops",
      "Subcontractor job tickets requiring on-site customer approval",
    ],
    requiredFields: [
      "Work Order number, scheduled date, and completion date",
      "Assigned technician name and priority level",
      "Job site address and client contact",
      "Itemized labor hours, parts/materials, and applicable tax",
      "Technician and customer completion signatures",
    ],
    howToSteps: [
      "Enter your service company details and the customer's billing/job site contact.",
      "Fill in the Work Order number, assigned technician, priority level, and scheduled/completion dates.",
      "Add itemized labor hours, replacement parts, and applicable sales tax or VAT.",
      "Print or export the PDF job ticket for on-site technician and customer sign-off."
    ],
    complianceTip:
      "Capture both technician and customer sign-off on the exported PDF to prevent billing disputes after on-site service.",
    faqs: [
      {
        q: "Can I include both labor hours and parts on a Work Order?",
        a: "Yes. You can add separate line items for hourly labor rates, diagnostic fees, and replacement parts with custom tax rates per item."
      },
      {
        q: "Does the Work Order template include technician and priority fields?",
        a: "Yes. Dedicated fields for Assigned To, Priority Level, Job Site, Scheduled Date, and Completion Date appear automatically."
      },
      {
        q: "Can I print blank or pre-filled job tickets for field teams?",
        a: "Yes. Use the direct Print button or Export PDF to generate clean US Letter or A4 job tickets."
      }
    ],
    references: [
      { label: "OSHA — Workplace Maintenance & Service Safety Overview", url: "https://www.osha.gov/" }
    ]
  },
  "credit-note": {
    slug: "credit-note",
    docType: "credit-note",
    name: "Credit Note / Memo",
    h1: "Free Credit Note & Credit Memo Generator",
    metaTitle: "Free Credit Note & Credit Memo Generator — PDF",
    metaDescription:
      "Issue formal credit memos and credit notes free in your browser. Reference original invoice numbers, RMA numbers, return reasons, and tax adjustments.",
    intro:
      "Record customer refunds, returned goods, billing corrections, or post-invoice discounts with a formal credit memo tied to the original invoice.",
    previewImage: "/images/previews/credit-note-template.svg",
    previewAlt: "Credit Note and Credit Memo template preview referencing original invoice number and RMA",
    overviewParagraphs: [
      "A Credit Memo (or Credit Note) is an accounting adjustment document issued by a seller to reduce the amount a buyer owes on a previously issued invoice. It is essential for clean bookkeeping when merchandise is returned, damaged in transit, or overbilled.",
      "USAinvoice includes dedicated Credit Memo fields—Original Invoice Number, Original Invoice Date, Reason for Credit, and RMA Number—so your accounts receivable and your client's accounts payable stay audit-ready."
    ],
    useCases: [
      "E-commerce and wholesale returns requiring RMA tracking",
      "Correcting overbilled quantities or pricing errors on issued invoices",
      "Issuing goodwill credits or volume rebates to B2B accounts",
    ],
    requiredFields: [
      "Credit Memo number and credit issue date",
      "Original invoice number and original invoice date",
      "Reason for credit and optional RMA number",
      "Credited line items, quantities, and tax adjustment",
    ],
    howToSteps: [
      "Enter your company details and the customer's billing information.",
      "Add the Credit Memo number, issue date, and reference the original invoice number and date.",
      "Specify the reason for credit (and RMA number if applicable) and list credited items with tax.",
      "Export the Credit Memo PDF to share with your customer and attach to your accounting ledger."
    ],
    complianceTip:
      "Always reference the original invoice number and date so both your ledger and your customer's accounts payable stay balanced.",
    faqs: [
      {
        q: "Why should I issue a Credit Memo instead of deleting an invoice?",
        a: "Deleting an issued invoice creates gaps in sequential invoice numbering and breaks audit trails. A Credit Memo cleanly offsets the original invoice for tax and accounting compliance."
      },
      {
        q: "Can I add an RMA number and return reason?",
        a: "Yes. The Credit Note / Memo editor includes dedicated fields for Original Invoice Number, Original Date, Reason for Credit, and RMA Number."
      },
      {
        q: "Does the Credit Memo adjust sales tax or VAT automatically?",
        a: "Yes. Each credited line item calculates tax using the same Tax Exclusive or Tax Inclusive mode as your original invoice."
      }
    ],
    references: [
      { label: "IRS — Correcting & Adjusting Business Tax Records", url: "https://www.irs.gov/businesses/small-businesses-self-employed/recordkeeping" }
    ]
  },
  receipt: {
    slug: "receipt",
    docType: "receipt",
    name: "Payment Receipt",
    h1: "Free Payment Receipt Generator",
    metaTitle: "Free Payment Receipt Generator — Instant PDF",
    metaDescription:
      "Generate professional payment receipts with a PAID badge free online. Document ACH, wire, check, card, or cash payments and export instant PDFs.",
    intro:
      "Provide immediate, formal proof of payment for ACH transfers, wire payments, checks, credit cards, or cash settlements—complete with a PAID confirmation badge.",
    previewImage: "/images/previews/payment-receipt-template.svg",
    previewAlt: "Payment Receipt template preview featuring PAID IN FULL badge and ACH payment summary",
    overviewParagraphs: [
      "A Payment Receipt serves as formal written confirmation that a buyer's payment has been received and settled. Freelancers, landlords, service providers, and B2B suppliers issue receipts to close out invoices and provide clients with proof of payment for expense reimbursement or tax deductions.",
      "USAinvoice automatically displays a prominent 'PAID - PAYMENT RECEIVED' status badge, supports payment method notes (ACH, wire, check, card, cash), and exports clean PDFs in seconds."
    ],
    useCases: [
      "Landlords, freelancers, and service businesses confirming paid invoices",
      "Retail, wholesale, and B2B teams issuing settlement receipts",
      "Bookkeeping records for deposits, retainers, and partial payments",
    ],
    requiredFields: [
      "Receipt number and payment received date",
      "Payer and recipient business details",
      "Payment method (ACH, wire, card, check, cash) and reference ID",
      "Paid line items or settled invoice summary",
    ],
    howToSteps: [
      "Enter your business details and the payer's name and address.",
      "Set the receipt number, payment date, and payment method reference (e.g., ACH or check #).",
      "List the settled items or invoice balance paid.",
      "Preview the receipt with the PAID badge and export as a PDF."
    ],
    complianceTip:
      "Include the transaction or check reference number in the payment notes for fast bank reconciliation.",
    faqs: [
      {
        q: "Does the Payment Receipt include a PAID stamp or badge?",
        a: "Yes. The Payment Receipt template automatically displays a clear green 'PAID - PAYMENT RECEIVED' badge on both the live preview and exported PDF."
      },
      {
        q: "Can I use this for rent receipts, deposits, or freelance payments?",
        a: "Yes. You can customize line-item descriptions and payment notes for rent, retainers, deposits, or full invoice settlements."
      },
      {
        q: "Is my payment data kept private?",
        a: "Yes. All data stays in your browser and is never transmitted to any external server."
      }
    ],
    references: [
      { label: "IRS — Supporting Business Documents & Receipts", url: "https://www.irs.gov/businesses/small-businesses-self-employed/what-kind-of-records-should-i-keep" }
    ]
  },
  "packing-slip": {
    slug: "packing-slip",
    docType: "road-challan",
    name: "Delivery Note / Packing Slip",
    h1: "Free Delivery Note & Packing Slip Generator",
    metaTitle: "Free Packing Slip & Delivery Note Generator — PDF",
    metaDescription:
      "Create printable packing slips and delivery notes free in your browser. Hide prices for warehouse shipments, track carrier details, and collect dual signatures.",
    intro:
      "Accompany physical shipments with clear item counts, box quantities, carrier details, and recipient delivery confirmation—with optional price-hiding for warehouse packing slips.",
    previewImage: "/images/previews/packing-slip-template.svg",
    previewAlt: "Packing Slip and Delivery Note template preview with hidden pricing and carrier details",
    overviewParagraphs: [
      "A Packing Slip (or Delivery Note) travels inside or alongside a physical shipment so warehouse staff, carriers, and receiving teams can verify exact SKU quantities and package counts without needing access to financial pricing.",
      "USAinvoice includes a dedicated 'Hide Prices (Packing Slip Mode)' toggle in the Transport section, along with carrier/vehicle fields and dual carrier and recipient signature blocks."
    ],
    useCases: [
      "E-commerce and warehouse fulfillment teams packing outbound boxes",
      "Wholesale distributors sending goods where prices should remain hidden",
      "Local courier and fleet deliveries needing signed proof of delivery",
    ],
    requiredFields: [
      "Delivery Note / Packing Slip number and dispatch date",
      "Ship-From and Ship-To addresses",
      "Carrier, driver, or vehicle details",
      "Itemized SKUs and quantities (with optional hidden pricing)",
      "Carrier and recipient delivery signatures",
    ],
    howToSteps: [
      "Enter Consignor (Ship-From) and Consignee (Ship-To) addresses.",
      "Add carrier name, tracking or vehicle number, and dispatch date in the Transport tab.",
      "Toggle 'Hide Prices' if you want a price-free warehouse packing slip.",
      "Print or export the PDF with dual carrier and recipient sign-off blocks."
    ],
    complianceTip:
      "Enable Packing Slip mode to hide unit prices and totals when shipping directly to end customers or third-party warehouses.",
    faqs: [
      {
        q: "Can I hide prices and totals on my Packing Slip?",
        a: "Yes. Enable the 'Hide Prices' option in the Transport section to omit unit prices, tax columns, and financial totals from the preview and PDF."
      },
      {
        q: "What is the difference between a Packing Slip and a Commercial Invoice?",
        a: "A Packing Slip lists physical item quantities and package details for warehouse/receiving verification, while a Commercial Invoice lists financial values and payment terms."
      },
      {
        q: "Does it include delivery confirmation signatures?",
        a: "Yes. Both Carrier/Driver and Recipient signature blocks are included at the bottom of the document."
      }
    ],
    references: [
      { label: "U.S. CBP — Packing Lists & Import/Export Documentation", url: "https://www.cbp.gov/trade/basic-import-export" }
    ]
  },
  "shipping-order": {
    slug: "shipping-order",
    docType: "delivery-instruction",
    name: "Shipping / Delivery Order",
    h1: "Free Shipping & Delivery Order Generator",
    metaTitle: "Free Shipping & Delivery Order Generator — PDF",
    metaDescription:
      "Create clear shipping and delivery orders free online. Coordinate warehouse pick-and-pack teams, freight docks, and carrier dispatch instructions.",
    intro:
      "Coordinate warehouse pick-and-pack teams and freight carriers with structured dispatch instructions, dock schedules, handling notes, and consignee contacts.",
    previewImage: "/images/previews/shipping-order-template.svg",
    previewAlt: "Shipping and Delivery Order template preview with warehouse origin, dock window, and pallet count",
    overviewParagraphs: [
      "A Shipping or Delivery Order provides operational instructions to warehouse fulfillment staff, 3PL partners, and freight carriers—specifying where cargo is staged, when pickup occurs, and any special handling requirements.",
      "USAinvoice structures origin, destination, carrier, and cargo line items into a clean, single- or multi-page PDF ready for dock supervisors and drivers."
    ],
    useCases: [
      "3PL warehouses and distribution centers managing outbound freight",
      "Manufacturers coordinating LTL/FTL carrier pickups",
      "Operations teams documenting special handling or temperature notes",
    ],
    requiredFields: [
      "Shipping Order number and scheduled dispatch date",
      "Origin warehouse and destination consignee details",
      "Carrier / freight instructions and handling notes",
      "Cargo line items, quantities, and weights",
    ],
    howToSteps: [
      "Enter origin warehouse details and destination consignee address.",
      "Add dispatch date, carrier information, and dock/handling notes.",
      "List cargo items, pallet or carton counts, and weights.",
      "Export as PDF or print directly for your warehouse dispatch team."
    ],
    complianceTip:
      "Add dock hours and special handling instructions in the notes section to avoid carrier detention fees.",
    faqs: [
      {
        q: "Who uses a Shipping / Delivery Order?",
        a: "Warehouses, 3PL logistics providers, and freight dispatchers use Shipping Orders to authorize cargo release and give carriers exact pickup and delivery instructions."
      },
      {
        q: "Can I hide financial prices on a Shipping Order?",
        a: "Yes. You can toggle price-hiding in the Transport section whenever warehouse or carrier teams only need quantities and cargo descriptions."
      },
      {
        q: "Does it support US Letter and A4 paper sizes?",
        a: "Yes. You can choose US Letter, Legal, A4, or A3 before exporting your PDF."
      }
    ],
    references: [
      { label: "FMCSA — Freight & Motor Carrier Regulations", url: "https://www.fmcsa.dot.gov/" }
    ]
  },
  "bill-of-lading": {
    slug: "bill-of-lading",
    docType: "eway-bill",
    name: "Bill of Lading (BOL)",
    h1: "Free Bill of Lading (BOL) & Waybill Generator",
    metaTitle: "Free Bill of Lading (BOL) Generator — Instant PDF",
    metaDescription:
      "Generate printable Bills of Lading (BOL) and freight waybills free in your browser. Add consignor, consignee, carrier, route details, and cargo items.",
    intro:
      "Create carrier consignment documents and Bills of Lading detailing shipper, consignee, carrier name, vehicle or container numbers, cargo descriptions, and freight terms.",
    previewImage: "/images/previews/bill-of-lading-template.svg",
    previewAlt: "Bill of Lading (BOL) template preview with consignor, freight terms, and gross weight",
    overviewParagraphs: [
      "A Bill of Lading (BOL) is one of the most important legal documents in freight shipping. Issued between a shipper (consignor) and a carrier, it acts as a receipt of goods, a contract of carriage, and—in negotiable forms—a document of title.",
      "USAinvoice helps US domestic LTL/FTL shippers, freight brokers, and logistics coordinators generate clean, printable Bills of Lading with consignor/consignee blocks, carrier and trailer/container numbers, route details, and dual sign-off."
    ],
    useCases: [
      "US domestic LTL and FTL trucking shipments",
      "Freight brokers and shippers documenting cargo custody",
      "Cross-border logistics teams needing clean PDF waybills",
    ],
    requiredFields: [
      "BOL / Waybill number and shipment date",
      "Consignor (shipper) and Consignee (receiver) addresses",
      "Carrier name, vehicle/trailer number, and route details",
      "Cargo descriptions, piece counts, and weights",
      "Shipper and carrier sign-off blocks",
    ],
    howToSteps: [
      "Enter Consignor (shipper) and Consignee (receiver) legal names and dock addresses.",
      "Fill in the BOL number, shipment date, carrier name, and vehicle/trailer number in the Transport tab.",
      "Add itemized cargo descriptions, piece/pallet counts, and weights.",
      "Export the Bill of Lading PDF for shipper and driver signature at pickup."
    ],
    complianceTip:
      "Verify that piece counts, weights, and freight terms match your commercial invoice and packing slip before carrier pickup.",
    faqs: [
      {
        q: "What information is required on a US Bill of Lading (BOL)?",
        a: "A standard BOL includes the shipper (consignor) and receiver (consignee) addresses, BOL number, carrier name, shipment date, itemized cargo descriptions, piece counts, weights, and shipper/carrier signatures."
      },
      {
        q: "Can I use this BOL generator for LTL and FTL trucking?",
        a: "Yes. You can enter trailer/vehicle numbers, route notes, and freight terms for both LTL (Less-Than-Truckload) and FTL (Full-Truckload) shipments."
      },
      {
        q: "Can I hide item pricing on the Bill of Lading?",
        a: "Yes. Enable 'Hide Prices' in the Transport section when you only want cargo quantities, weights, and descriptions visible to the carrier."
      }
    ],
    references: [
      { label: "49 CFR Part 373 — FMCSA Receipts and Bills of Lading", url: "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-373" }
    ]
  },
};

export const ALL_DOCUMENT_SLUGS = Object.keys(DOCUMENT_LANDING_PAGES);
