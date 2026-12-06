
'use client';

import { useState, useEffect } from 'react';

interface Item {
  id: string;
  description: string;
  quantity: number;
  rate: number;
  tax: number;
  amount: number;
}

interface ItemsSectionProps {
  data: Item[];
  onChange: (data: Item[]) => void;
  onPaymentUpdate: (payment: any) => void;
  documentType: string;
}

export default function ItemsSection({ data, onChange, onPaymentUpdate, documentType }: ItemsSectionProps) {
  const [items, setItems] = useState<Item[]>(data || []);
  const [shippingCharge, setShippingCharge] = useState(0);
  const [discountAmount, setDiscountAmount] = useState(0);
  const [advancePayment, setAdvancePayment] = useState(0);
  const [taxMode, setTaxMode] = useState<'exclusive' | 'inclusive'>('exclusive');

  // Sync items when parent data changes externally (e.g., Clear Form or JSON Import)
  useEffect(() => {
    if (data && data !== items) {
      setItems(data);
    }
  }, [data]);

  useEffect(() => {
    calculateTotals();
  }, [items, shippingCharge, discountAmount, advancePayment, taxMode]);

  const calculateTotals = () => {
    let subtotal = 0;
    let totalTax = 0;

    if (taxMode === 'inclusive') {
      items.forEach(item => {
        const gross = item.amount;
        const rate = item.tax || 0;
        const net = rate > 0 ? gross / (1 + rate / 100) : gross;
        subtotal += net;
        totalTax += gross - net;
      });
    } else {
      subtotal = items.reduce((sum, item) => sum + item.amount, 0);
      totalTax = items.reduce((sum, item) => sum + (item.amount * (item.tax || 0) / 100), 0);
    }

    const discount = discountAmount;
    const shipping = shippingCharge;
    const advance = advancePayment;
    const total = subtotal + totalTax - discount + shipping - advance;

    onPaymentUpdate({
      subtotal,
      tax: totalTax,
      taxMode,
      discount,
      shipping,
      advancePayment: advance,
      total
    });
  };

  const addItem = () => {
    const newItem: Item = {
      id: Date.now().toString(),
      description: '',
      quantity: 1,
      rate: 0,
      tax: 0,
      amount: 0
    };
    const updatedItems = [...items, newItem];
    setItems(updatedItems);
    onChange(updatedItems);
  };

  const removeItem = (id: string) => {
    const updatedItems = items.filter(item => item.id !== id);
    setItems(updatedItems);
    onChange(updatedItems);
  };

  const updateItem = (id: string, field: keyof Item, value: any) => {
    const updatedItems = items.map(item => {
      if (item.id === id) {
        const updatedItem = { ...item, [field]: value };
        if (field === 'quantity' || field === 'rate') {
          updatedItem.amount = updatedItem.quantity * updatedItem.rate;
        }
        return updatedItem;
      }
      return item;
    });
    setItems(updatedItems);
    onChange(updatedItems);
  };

  const getItemLabel = () => {
    switch (documentType) {
      case 'work-order': return 'Tasks';
      case 'purchase-order': return 'Products';
      case 'quotation': return 'Services';
      case 'road-challan': return 'Goods';
      case 'delivery-instruction': return 'Cargo';
      case 'eway-bill': return 'Goods';
      default: return 'Items';
    }
  };

  const getDescriptionPlaceholder = () => {
    switch (documentType) {
      case 'work-order': return 'Task description';
      case 'purchase-order': return 'Product description';
      case 'quotation': return 'Service description';
      case 'road-challan': return 'Goods description';
      case 'delivery-instruction': return 'Cargo description';
      case 'eway-bill': return 'Goods description';
      default: return 'Item description';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">{getItemLabel()}</h3>
          <p className="text-gray-600 text-sm">Add {getItemLabel().toLowerCase()} with quantities, prices, and per-item tax rates</p>
        </div>
        <div className="flex items-center gap-3">
          {/* Tax Mode Toggle */}
          <div className="flex items-center bg-gray-100 p-1 rounded-lg border border-gray-200 text-xs font-medium">
            <button
              type="button"
              onClick={() => setTaxMode('exclusive')}
              className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer ${
                taxMode === 'exclusive' ? 'bg-white text-indigo-700 shadow-sm font-semibold' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Tax Exclusive
            </button>
            <button
              type="button"
              onClick={() => setTaxMode('inclusive')}
              className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer ${
                taxMode === 'inclusive' ? 'bg-white text-indigo-700 shadow-sm font-semibold' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Tax Inclusive
            </button>
          </div>
          <button
            type="button"
            onClick={addItem}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors flex items-center space-x-2 cursor-pointer"
          >
            <i className="ri-add-line"></i>
            <span>Add {getItemLabel().slice(0, -1)}</span>
          </button>
        </div>
      </div>

      {/* Items Table */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Description</th>
                <th className="px-4 py-3 text-center text-sm font-medium text-gray-700 w-20">Qty</th>
                <th className="px-4 py-3 text-center text-sm font-medium text-gray-700 w-28">Rate</th>
                <th className="px-4 py-3 text-center text-sm font-medium text-gray-700 w-24">Tax (%)</th>
                <th className="px-4 py-3 text-center text-sm font-medium text-gray-700 w-32">Amount</th>
                <th className="px-4 py-3 text-center text-sm font-medium text-gray-700 w-16">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {items.map((item, index) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <textarea
                      value={item.description}
                      onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                      className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none"
                      placeholder={getDescriptionPlaceholder()}
                      rows={2}
                    />
                  </td>
                  <td className="px-4 py-3 text-center">
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) => updateItem(item.id, 'quantity', parseInt(e.target.value) || 0)}
                      className="w-16 px-2 py-1 border border-gray-300 rounded text-sm text-center focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      min="0"
                    />
                  </td>
                  <td className="px-4 py-3 text-center">
                    <input
                      type="number"
                      value={item.rate}
                      onChange={(e) => updateItem(item.id, 'rate', parseFloat(e.target.value) || 0)}
                      className="w-24 px-2 py-1 border border-gray-300 rounded text-sm text-center focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      min="0"
                      step="0.01"
                    />
                  </td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex flex-col items-center gap-1">
                      <input
                        type="number"
                        value={item.tax}
                        onChange={(e) => updateItem(item.id, 'tax', parseFloat(e.target.value) || 0)}
                        className="w-20 px-2 py-1 border border-gray-300 rounded text-sm text-center focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        min="0"
                        max="100"
                        step="0.1"
                      />
                      <div className="flex gap-1">
                        {[0, 5, 10, 20].map((rate) => (
                          <button
                            key={rate}
                            type="button"
                            onClick={() => updateItem(item.id, 'tax', rate)}
                            className={`px-1.5 py-0.5 text-[10px] rounded border transition-colors cursor-pointer ${
                              item.tax === rate
                                ? 'bg-indigo-600 text-white border-indigo-600'
                                : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                            }`}
                          >
                            {rate}%
                          </button>
                        ))}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <div className="font-medium text-gray-900">
                      ${item.amount.toFixed(2)}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-red-600 hover:text-red-700 transition-colors"
                    >
                      <i className="ri-delete-bin-line"></i>
                    </button>
                  </td>
                </tr>
              ))}
              {items.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-gray-500">
                    No {getItemLabel().toLowerCase()} added yet. Click "Add {getItemLabel().slice(0, -1)}" to get started.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Shipping, Discount, and Advance Payment Settings */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gray-50 rounded-lg p-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Shipping Charge ($)
          </label>
          <input
            type="number"
            value={shippingCharge}
            onChange={(e) => setShippingCharge(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            min="0"
            step="0.01"
          />
        </div>

        <div className="bg-gray-50 rounded-lg p-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Discount Amount ($)
          </label>
          <input
            type="number"
            value={discountAmount}
            onChange={(e) => setDiscountAmount(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            min="0"
            step="0.01"
          />
        </div>

        <div className="bg-gray-50 rounded-lg p-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Advance Payment ($)
          </label>
          <input
            type="number"
            value={advancePayment}
            onChange={(e) => setAdvancePayment(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            min="0"
            step="0.01"
          />
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <i className="ri-calculator-line text-blue-600 mt-0.5"></i>
          <div>
            <p className="text-sm text-blue-800">
              <strong>Auto-calculation ({taxMode === 'inclusive' ? 'Tax Inclusive' : 'Tax Exclusive'}):</strong>{' '}
              {taxMode === 'inclusive'
                ? 'Unit rates include tax. Subtotal and tax are extracted automatically from each line item.'
                : 'Amounts are calculated from quantity × rate, and per-item tax is added on top.'}{' '}
              Shipping is added; discount and advance payment are subtracted from the total.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
