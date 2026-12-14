export interface DocumentLandingConfig {
  slug: string;
  docType: string;
  name: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  useCases: string[];
  requiredFields: string[];
  complianceTip: string;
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
    complianceTip:
      "Use Tax Exclusive mode for US Sales Tax (added on top of subtotal) or Tax Inclusive mode for EU/UK VAT.",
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
    complianceTip:
      "Always include a Valid Until date and clear payment schedule terms so quotes convert cleanly into commercial invoices.",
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
    complianceTip:
      "Reference your PO number on subsequent packing slips and vendor invoices to simplify three-way accounting reconciliation.",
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
    complianceTip:
      "Capture both technician and customer sign-off on the exported PDF to prevent billing disputes after on-site service.",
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
    complianceTip:
      "Always reference the original invoice number and date so both your ledger and your customer's accounts payable stay balanced.",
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
    complianceTip:
      "Include the transaction or check reference number in the payment notes for fast bank reconciliation.",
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
    complianceTip:
      "Enable Packing Slip mode to hide unit prices and totals when shipping directly to end customers or third-party warehouses.",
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
    complianceTip:
      "Add dock hours and special handling instructions in the notes section to avoid carrier detention fees.",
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
    complianceTip:
      "Verify that piece counts, weights, and freight terms match your commercial invoice and packing slip before carrier pickup.",
  },
};

export const ALL_DOCUMENT_SLUGS = Object.keys(DOCUMENT_LANDING_PAGES);
