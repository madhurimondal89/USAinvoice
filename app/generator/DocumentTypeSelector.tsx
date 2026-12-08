
'use client';

interface DocumentTypeSelectorProps {
  onSelect: (type: string) => void;
}

export default function DocumentTypeSelector({ onSelect }: DocumentTypeSelectorProps) {
  const documentTypes = [
    {
      id: 'invoice',
      name: 'Commercial Invoice',
      description: 'Professional billing invoices for clients and businesses',
      icon: 'ri-bill-line',
      color: 'bg-blue-500',
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=600&h=400'
    },
    {
      id: 'quotation',
      name: 'Quote / Estimate',
      description: 'Provide price estimates and formal quotations to prospective clients',
      icon: 'ri-price-tag-3-line',
      color: 'bg-pink-500',
      image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=600&h=400'
    },
    {
      id: 'purchase-order',
      name: 'Purchase Order (PO)',
      description: 'Official commercial purchase orders issued to vendors and suppliers',
      icon: 'ri-shopping-cart-line',
      color: 'bg-purple-500',
      image: 'https://images.unsplash.com/photo-1586769852044-692d6e3703f0?auto=format&fit=crop&q=80&w=600&h=400'
    },
    {
      id: 'work-order',
      name: 'Work Order / Job Ticket',
      description: 'Authorize and outline specific tasks, labor, and maintenance work',
      icon: 'ri-tools-line',
      color: 'bg-green-500',
      image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=600&h=400'
    },
    {
      id: 'credit-note',
      name: 'Credit Note / Memo',
      description: 'Issue credit memos for returned goods, refunds, and adjustments',
      icon: 'ri-refund-line',
      color: 'bg-orange-500',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=600&h=400'
    },
    {
      id: 'receipt',
      name: 'Payment Receipt',
      description: 'Formal receipts acknowledging received client payments',
      icon: 'ri-receipt-line',
      color: 'bg-teal-500',
      image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=600&h=400'
    },
    {
      id: 'road-challan',
      name: 'Delivery Note / Packing Slip',
      description: 'Dispatch and proof of physical goods delivery with recipient sign-off',
      icon: 'ri-truck-line',
      color: 'bg-indigo-500',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=600&h=400'
    },
    {
      id: 'delivery-instruction',
      name: 'Shipping / Delivery Order',
      description: 'Official freight dispatch instructions for carriers and warehouse staff',
      icon: 'ri-ship-line',
      color: 'bg-cyan-500',
      image: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&q=80&w=600&h=400'
    },
    {
      id: 'eway-bill',
      name: 'Bill of Lading / Waybill',
      description: 'Carrier consignment document detailing cargo, route, and carrier terms',
      icon: 'ri-file-shield-line',
      color: 'bg-emerald-500',
      image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=600&h=400'
    }
  ];

  return (
    <div className="text-center mb-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-3">Choose Document Type</h2>
      <p className="text-base text-gray-600 mb-10">Select the type of business document you want to create</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {documentTypes.map((doc) => (
          <div
            key={doc.id}
            onClick={() => onSelect(doc.id)}
            className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all transform hover:scale-105 cursor-pointer border-2 border-transparent hover:border-indigo-200"
          >
            <div className="w-full h-48 bg-gradient-to-br from-indigo-50 to-blue-100 rounded-lg mb-4 overflow-hidden relative flex items-center justify-center">
              <img
                src={doc.image}
                alt={doc.name}
                className="w-full h-full object-cover object-top relative z-10"
                onError={(e) => {
                  (e.currentTarget as HTMLElement).style.display = 'none';
                }}
              />
              <i className={`${doc.icon} text-5xl text-indigo-300 absolute z-0`}></i>
            </div>
            <div className={`w-14 h-14 ${doc.color} rounded-lg flex items-center justify-center mx-auto mb-4 shadow-sm`}>
              <i className={`${doc.icon} text-2xl text-white`}></i>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">{doc.name}</h3>
            <p className="text-gray-600 text-sm">{doc.description}</p>
            <div className="mt-4">
              <span className="text-indigo-600 font-medium">Create {doc.name} →</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}