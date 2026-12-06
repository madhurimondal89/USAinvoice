
'use client';

import { useState, useEffect, useCallback } from 'react';

interface PaymentSectionProps {
  data: any;
  onChange: (data: any) => void;
}

export default function PaymentSection({ data, onChange }: PaymentSectionProps) {
  const [paymentData, setPaymentData] = useState<any>({
    subtotal: 0,
    tax: 0,
    discount: 0,
    shipping: 0,
    advancePayment: 0,
    total: 0,
    paymentMethod: '',
    bankName: '',
    accountName: '',
    accountNumber: '',
    routingNumber: '',
    ifsc: '',
    branch: '',
    paymentInstructions: '',
    cardProcessor: '',
    merchantId: '',
    paypalEmail: '',
    paypalLink: '',
    checkPayableTo: '',
    checkAddress: '',
    cashLocation: '',
    businessHours: '',
    cryptoType: '',
    cryptoWallet: '',
    wireBeneficiary: '',
    wireSwift: '',
    wireAccount: '',
    wireReference: '',
    mobileService: '',
    mobilePaymentId: '',
    ...data
  });

  const [qrCodePreview, setQrCodePreview] = useState<string | null>(null);

  useEffect(() => {
    if (data) {
      setPaymentData((prev: any) => ({ ...prev, ...data }));
      if (data.qrCode) {
        setQrCodePreview(data.qrCode);
      }
    }
  }, [data]);

  const updatePaymentData = useCallback((updates: any) => {
    setPaymentData((prev: any) => {
      const updated = { ...prev, ...updates };

      if (['subtotal', 'tax', 'discount', 'shipping', 'advancePayment'].some(key => key in updates)) {
        updated.total = updated.subtotal + updated.tax - updated.discount + updated.shipping - updated.advancePayment;
      }

      setTimeout(() => onChange(updated), 0);
      return updated;
    });
  }, [onChange]);

  const handleInputChange = (field: string, value: any) => {
    updatePaymentData({ [field]: value });
  };

  const handlePaymentMethodSelect = (methodId: string) => {
    updatePaymentData({ paymentMethod: methodId });
  };

  const handleQrCodeUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setQrCodePreview(result);
        updatePaymentData({ qrCode: result });
      };
      reader.readAsDataURL(file);
    }
  };

  const removeQrCode = () => {
    setQrCodePreview(null);
    updatePaymentData({ qrCode: null });
  };

  const paymentMethods = [
    { id: 'bank_transfer', name: 'Bank Transfer', icon: 'ri-bank-line' },
    { id: 'credit_card', name: 'Credit Card', icon: 'ri-bank-card-line' },
    { id: 'paypal', name: 'PayPal', icon: 'ri-paypal-line' },
    { id: 'check', name: 'Check', icon: 'ri-file-check-line' },
    { id: 'cash', name: 'Cash', icon: 'ri-money-dollar-circle-line' },
    { id: 'crypto', name: 'Cryptocurrency', icon: 'ri-bit-coin-line' },
    { id: 'wire_transfer', name: 'Wire Transfer', icon: 'ri-exchange-line' },
    { id: 'mobile_payment', name: 'Mobile Payment', icon: 'ri-smartphone-line' }
  ];

  return (
    <div className="space-y-6">
      {/* Payment Summary */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Summary</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Subtotal
            </label>
            <input
              type="number"
              step="0.01"
              value={paymentData.subtotal}
              onChange={(e) => handleInputChange('subtotal', parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tax
            </label>
            <input
              type="number"
              step="0.01"
              value={paymentData.tax}
              onChange={(e) => handleInputChange('tax', parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Discount
            </label>
            <input
              type="number"
              step="0.01"
              value={paymentData.discount}
              onChange={(e) => handleInputChange('discount', parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Shipping
            </label>
            <input
              type="number"
              step="0.01"
              value={paymentData.shipping}
              onChange={(e) => handleInputChange('shipping', parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Advance Payment
            </label>
            <input
              type="number"
              step="0.01"
              value={paymentData.advancePayment}
              onChange={(e) => handleInputChange('advancePayment', parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Total
            </label>
            <div className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md font-semibold text-indigo-600">
              ${paymentData.total.toFixed(2)}
            </div>
          </div>
        </div>
      </div>

      {/* Payment Method Selection */}
      <div className="bg-cyan-50 border border-cyan-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">PAYMENT METHOD</h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {paymentMethods.map((method) => (
            <button
              key={method.id}
              onClick={() => handlePaymentMethodSelect(method.id)}
              className={`p-3 rounded-lg border-2 transition-all flex flex-col items-center space-y-2 hover:border-cyan-400 cursor-pointer ${paymentData.paymentMethod === method.id ? 'border-cyan-500 bg-cyan-100' : 'border-gray-200 bg-white'
                }`}
            >
              <i className={`${method.icon} text-xl text-cyan-600`}></i>
              <span className="text-sm text-gray-700">{method.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Payment Details Section - Full Width */}
      <div className="bg-cyan-50 border border-cyan-200 rounded-lg p-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">PAYMENT DETAILS</h4>

        {paymentData.paymentMethod === 'bank_transfer' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Bank Name
                </label>
                <input
                  type="text"
                  value={paymentData.bankName}
                  onChange={(e) => handleInputChange('bankName', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                  placeholder="Enter bank name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Account Name
                </label>
                <input
                  type="text"
                  value={paymentData.accountName}
                  onChange={(e) => handleInputChange('accountName', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                  placeholder="Enter account name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Account Number
                </label>
                <input
                  type="text"
                  value={paymentData.accountNumber}
                  onChange={(e) => handleInputChange('accountNumber', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                  placeholder="Enter account number"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Routing/SWIFT Code
                </label>
                <input
                  type="text"
                  value={paymentData.routingNumber}
                  onChange={(e) => handleInputChange('routingNumber', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                  placeholder="Enter routing/SWIFT code"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  IFSC Code
                </label>
                <input
                  type="text"
                  value={paymentData.ifsc}
                  onChange={(e) => handleInputChange('ifsc', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                  placeholder="Enter IFSC code"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Branch
                </label>
                <input
                  type="text"
                  value={paymentData.branch}
                  onChange={(e) => handleInputChange('branch', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                  placeholder="Enter branch"
                />
              </div>
            </div>
          </div>
        )}

        {paymentData.paymentMethod === 'credit_card' && (
          <div className="space-y-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <i className="ri-bank-card-line text-blue-600"></i>
                <span className="text-sm font-medium text-blue-800">Credit Card Payment</span>
              </div>
              <p className="text-sm text-blue-700">
                Customers can pay using their credit or debit cards through your payment processor.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Card Processing Service
                </label>
                <input
                  type="text"
                  value={paymentData.cardProcessor || ''}
                  onChange={(e) => handleInputChange('cardProcessor', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                  placeholder="e.g., Stripe, Square, PayPal"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Merchant ID
                </label>
                <input
                  type="text"
                  value={paymentData.merchantId || ''}
                  onChange={(e) => handleInputChange('merchantId', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                  placeholder="Enter merchant ID"
                />
              </div>
            </div>
          </div>
        )}

        {paymentData.paymentMethod === 'paypal' && (
          <div className="space-y-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <i className="ri-paypal-line text-blue-600"></i>
                <span className="text-sm font-medium text-blue-800">PayPal Payment</span>
              </div>
              <p className="text-sm text-blue-700">
                Customers can pay using their PayPal account or linked cards.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  PayPal Email
                </label>
                <input
                  type="email"
                  value={paymentData.paypalEmail || ''}
                  onChange={(e) => handleInputChange('paypalEmail', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                  placeholder="Enter PayPal email"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  PayPal.Me Link
                </label>
                <input
                  type="text"
                  value={paymentData.paypalLink || ''}
                  onChange={(e) => handleInputChange('paypalLink', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                  placeholder="https://paypal.me/username"
                />
              </div>
            </div>
          </div>
        )}

        {paymentData.paymentMethod === 'check' && (
          <div className="space-y-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <i className="ri-file-check-line text-green-600"></i>
                <span className="text-sm font-medium text-green-800">Check Payment</span>
              </div>
              <p className="text-sm text-green-700">
                Customers can pay by check. Please specify where to send the check.
              </p>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Make Check Payable To
                </label>
                <input
                  type="text"
                  value={paymentData.checkPayableTo || ''}
                  onChange={(e) => handleInputChange('checkPayableTo', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                  placeholder="Enter payable name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mailing Address
                </label>
                <textarea
                  value={paymentData.checkAddress || ''}
                  onChange={(e) => handleInputChange('checkAddress', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                  placeholder="Enter mailing address for check"
                />
              </div>
            </div>
          </div>
        )}

        {paymentData.paymentMethod === 'cash' && (
          <div className="space-y-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <i className="ri-money-dollar-circle-line text-green-600"></i>
                <span className="text-sm font-medium text-green-800">Cash Payment</span>
              </div>
              <p className="text-sm text-green-700">
                Payment to be made in cash upon delivery or at your business location.
              </p>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Payment Location
                </label>
                <input
                  type="text"
                  value={paymentData.cashLocation || ''}
                  onChange={(e) => handleInputChange('cashLocation', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                  placeholder="Enter payment location"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Business Hours
                </label>
                <input
                  type="text"
                  value={paymentData.businessHours || ''}
                  onChange={(e) => handleInputChange('businessHours', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                  placeholder="e.g., Mon-Fri 9AM-5PM"
                />
              </div>
            </div>
          </div>
        )}

        {paymentData.paymentMethod === 'crypto' && (
          <div className="space-y-4">
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <i className="ri-bit-coin-line text-orange-600"></i>
                <span className="text-sm font-medium text-orange-800">Cryptocurrency Payment</span>
              </div>
              <p className="text-sm text-orange-700">
                Payment can be made using cryptocurrency. Please specify wallet address.
              </p>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cryptocurrency Type
                </label>
                <select
                  value={paymentData.cryptoType || ''}
                  onChange={(e) => handleInputChange('cryptoType', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 pr-8"
                >
                  <option value="">Select cryptocurrency</option>
                  <option value="bitcoin">Bitcoin (BTC)</option>
                  <option value="ethereum">Ethereum (ETH)</option>
                  <option value="litecoin">Litecoin (LTC)</option>
                  <option value="usdt">Tether (USDT)</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Wallet Address
                </label>
                <input
                  type="text"
                  value={paymentData.cryptoWallet || ''}
                  onChange={(e) => handleInputChange('cryptoWallet', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                  placeholder="Enter wallet address"
                />
              </div>
            </div>
          </div>
        )}

        {paymentData.paymentMethod === 'wire_transfer' && (
          <div className="space-y-4">
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <i className="ri-exchange-line text-purple-600"></i>
                <span className="text-sm font-medium text-purple-800">Wire Transfer</span>
              </div>
              <p className="text-sm text-purple-700">
                Payment via wire transfer. Please include reference number.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Beneficiary Name
                </label>
                <input
                  type="text"
                  value={paymentData.wireBeneficiary || ''}
                  onChange={(e) => handleInputChange('wireBeneficiary', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                  placeholder="Enter beneficiary name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  SWIFT Code
                </label>
                <input
                  type="text"
                  value={paymentData.wireSwift || ''}
                  onChange={(e) => handleInputChange('wireSwift', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                  placeholder="Enter SWIFT code"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Account Number
                </label>
                <input
                  type="text"
                  value={paymentData.wireAccount || ''}
                  onChange={(e) => handleInputChange('wireAccount', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                  placeholder="Enter account number"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Reference Number
                </label>
                <input
                  type="text"
                  value={paymentData.wireReference || ''}
                  onChange={(e) => handleInputChange('wireReference', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                  placeholder="Enter reference number"
                />
              </div>
            </div>
          </div>
        )}

        {paymentData.paymentMethod === 'mobile_payment' && (
          <div className="space-y-4">
            <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <i className="ri-smartphone-line text-indigo-600"></i>
                <span className="text-sm font-medium text-indigo-800">Mobile Payment</span>
              </div>
              <p className="text-sm text-indigo-700">
                Payment via mobile apps like Apple Pay, Google Pay, or other mobile payment services.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mobile Payment Service
                </label>
                <select
                  value={paymentData.mobileService || ''}
                  onChange={(e) => handleInputChange('mobileService', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 pr-8"
                >
                  <option value="">Select service</option>
                  <option value="apple_pay">Apple Pay</option>
                  <option value="google_pay">Google Pay</option>
                  <option value="samsung_pay">Samsung Pay</option>
                  <option value="venmo">Venmo</option>
                  <option value="cashapp">Cash App</option>
                  <option value="zelle">Zelle</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mobile Payment ID
                </label>
                <input
                  type="text"
                  value={paymentData.mobilePaymentId || ''}
                  onChange={(e) => handleInputChange('mobilePaymentId', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                  placeholder="Enter payment ID or username"
                />
              </div>
            </div>
          </div>
        )}

        {!paymentData.paymentMethod && (
          <div className="text-center py-8">
            <i className="ri-hand-coin-line text-4xl text-gray-400 mb-3"></i>
            <p className="text-gray-500">Select a payment method above to see details</p>
          </div>
        )}
      </div>

      {/* Payment QR Code Section - Separate Section */}
      <div className="bg-cyan-50 border border-cyan-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">PAYMENT QR CODE</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* QR Code Upload/Display */}
          <div>
            {qrCodePreview ? (
              <div className="space-y-4">
                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-gray-700">Current QR Code</span>
                    <button
                      onClick={removeQrCode}
                      className="text-red-600 hover:text-red-700 text-sm flex items-center space-x-1 transition-colors"
                    >
                      <i className="ri-delete-bin-line"></i>
                      <span>Remove</span>
                    </button>
                  </div>
                  <div className="flex items-center justify-center bg-gray-50 rounded-lg p-4">
                    <img
                      src={qrCodePreview}
                      alt="Payment QR Code"
                      className="max-w-full max-h-48 object-contain"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="border-2 border-dashed border-cyan-300 rounded-lg p-6 text-center hover:border-cyan-400 transition-colors">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleQrCodeUpload}
                    className="hidden"
                    id="qr-code-upload"
                  />
                  <label
                    htmlFor="qr-code-upload"
                    className="cursor-pointer flex flex-col items-center"
                  >
                    <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center mb-3">
                      <i className="ri-qr-code-line text-2xl text-cyan-600"></i>
                    </div>
                    <span className="text-sm font-medium text-gray-700">Upload QR Code</span>
                    <span className="text-xs text-gray-500 mt-1">PNG, JPG up to 5MB</span>
                  </label>
                </div>
              </div>
            )}
          </div>

          {/* QR Code Information */}
          <div className="bg-white/70 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <i className="ri-information-line text-cyan-600 mt-0.5"></i>
              <div>
                <p className="text-sm text-cyan-800 mb-2">
                  <strong>QR Code Tips:</strong>
                </p>
                <ul className="text-sm text-cyan-700 space-y-1">
                  <li>• Upload your payment QR code for easy mobile payments</li>
                  <li>• Works with PayPal, Venmo, payment apps, or crypto wallets</li>
                  <li>• Customers can scan to pay directly from their phones</li>
                  <li>• Supports PNG, JPG formats up to 5MB</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Instructions */}
      <div className="bg-cyan-50 border border-cyan-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">PAYMENT INSTRUCTIONS</h3>

        <textarea
          value={paymentData.paymentInstructions}
          onChange={(e) => handleInputChange('paymentInstructions', e.target.value)}
          rows={4}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 resize-none"
          placeholder="Enter payment instructions, terms, or additional notes for your customers..."
        />
      </div>
    </div>
  );
}
