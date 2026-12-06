
'use client';

interface CurrencySectionProps {
  data: any;
  onChange: (data: any) => void;
}

export default function CurrencySection({ data, onChange }: CurrencySectionProps) {
  const currencies = [
    { code: 'USD', symbol: '$', name: 'US Dollar' },
    { code: 'EUR', symbol: '€', name: 'Euro' },
    { code: 'GBP', symbol: '£', name: 'British Pound' },
    { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
    { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar' },
    { code: 'AUD', symbol: 'A$', name: 'Australian Dollar' },
    { code: 'CHF', symbol: 'Fr', name: 'Swiss Franc' },
    { code: 'CNY', symbol: '¥', name: 'Chinese Yuan' },
    { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
    { code: 'BRL', symbol: 'R$', name: 'Brazilian Real' },
    { code: 'KRW', symbol: '₩', name: 'South Korean Won' },
    { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar' },
    { code: 'HKD', symbol: 'HK$', name: 'Hong Kong Dollar' },
    { code: 'SEK', symbol: 'kr', name: 'Swedish Krona' },
    { code: 'NOK', symbol: 'kr', name: 'Norwegian Krone' },
    { code: 'MXN', symbol: 'Mex$', name: 'Mexican Peso' },
    { code: 'ZAR', symbol: 'R', name: 'South African Rand' },
    { code: 'NZD', symbol: 'NZ$', name: 'New Zealand Dollar' },
    { code: 'TRY', symbol: '₺', name: 'Turkish Lira' },
    { code: 'RUB', symbol: '₽', name: 'Russian Ruble' }
  ];

  const dateFormats = [
    { value: 'MM/DD/YYYY', label: 'MM/DD/YYYY (US)' },
    { value: 'DD/MM/YYYY', label: 'DD/MM/YYYY (EU)' },
    { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD (ISO)' },
    { value: 'DD MMM YYYY', label: 'DD MMM YYYY (Jan 15, 2024)' }
  ];

  const timeZones = [
    { value: 'UTC', label: 'UTC (Coordinated Universal Time)' },
    { value: 'America/New_York', label: 'EST (Eastern Standard Time)' },
    { value: 'America/Los_Angeles', label: 'PST (Pacific Standard Time)' },
    { value: 'America/Chicago', label: 'CST (Central Standard Time)' },
    { value: 'Europe/London', label: 'GMT (Greenwich Mean Time)' },
    { value: 'Europe/Paris', label: 'CET (Central European Time)' },
    { value: 'Asia/Tokyo', label: 'JST (Japan Standard Time)' },
    { value: 'Asia/Shanghai', label: 'CST (China Standard Time)' },
    { value: 'Asia/Kolkata', label: 'IST (India Standard Time)' },
    { value: 'Australia/Sydney', label: 'AEST (Australian Eastern Standard Time)' }
  ];

  const handleInputChange = (field: string, value: string) => {
    let updatedData = { ...data, [field]: value };

    // Auto-update currency symbol and name when currency changes
    if (field === 'currency') {
      const selectedCurrency = currencies.find(c => c.code === value);
      if (selectedCurrency) {
        updatedData = {
          ...updatedData,
          currencySymbol: selectedCurrency.symbol,
          currencyName: selectedCurrency.name
        };
      }
    }

    onChange(updatedData);
  };

  const handleDocumentChange = (field: string, value: string) => {
    // Create a complete updated data object
    const updatedData = {
      ...data,
      document: {
        ...data.document,
        [field]: value
      }
    };

    // Also update top-level fields for backward compatibility
    if (field === 'number') {
      updatedData.documentNumber = value;
    } else if (field === 'date') {
      updatedData.documentDate = value;
    }

    onChange(updatedData);
  };

  const getDocumentNumberValue = () => {
    return data.document?.number || data.documentNumber || '';
  };

  const getDocumentDateValue = () => {
    return data.document?.date || data.documentDate || new Date().toISOString().split('T')[0];
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Currency & Format Settings</h3>
        <p className="text-gray-600 mb-6">Configure currency, date format, and regional settings</p>
      </div>

      {/* Currency Selection */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Currency Settings</h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Currency *
            </label>
            <select
              value={data.currency || 'USD'}
              onChange={(e) => handleInputChange('currency', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 pr-8"
            >
              {currencies.map((currency) => (
                <option key={currency.code} value={currency.code}>
                  {currency.code} - {currency.name} ({currency.symbol})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Currency Symbol
            </label>
            <input
              type="text"
              value={data.currencySymbol || '$'}
              onChange={(e) => handleInputChange('currencySymbol', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="$"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Symbol Position
            </label>
            <div className="flex space-x-4">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="currencyFormat"
                  value="before"
                  checked={data.currencyFormat === 'before' || !data.currencyFormat}
                  onChange={(e) => handleInputChange('currencyFormat', e.target.value)}
                  className="mr-2 text-indigo-600"
                />
                <span className="text-sm">Before ($100.00)</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="currencyFormat"
                  value="after"
                  checked={data.currencyFormat === 'after'}
                  onChange={(e) => handleInputChange('currencyFormat', e.target.value)}
                  className="mr-2 text-indigo-600"
                />
                <span className="text-sm">After (100.00$)</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Decimal Places
            </label>
            <select
              value={data.decimalPlaces || '2'}
              onChange={(e) => handleInputChange('decimalPlaces', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 pr-8"
            >
              <option value="0">0 (100)</option>
              <option value="1">1 (100.0)</option>
              <option value="2">2 (100.00)</option>
              <option value="3">3 (100.000)</option>
            </select>
          </div>
        </div>

        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Thousand Separator
          </label>
          <div className="flex space-x-4">
            <label className="flex items-center">
              <input
                type="radio"
                name="thousandSeparator"
                value="comma"
                checked={data.thousandSeparator === 'comma' || !data.thousandSeparator}
                onChange={(e) => handleInputChange('thousandSeparator', e.target.value)}
                className="mr-2 text-indigo-600"
              />
              <span className="text-sm">Comma (1,000.00)</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="thousandSeparator"
                value="period"
                checked={data.thousandSeparator === 'period'}
                onChange={(e) => handleInputChange('thousandSeparator', e.target.value)}
                className="mr-2 text-indigo-600"
              />
              <span className="text-sm">Period (1.000,00)</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="thousandSeparator"
                value="space"
                checked={data.thousandSeparator === 'space'}
                onChange={(e) => handleInputChange('thousandSeparator', e.target.value)}
                className="mr-2 text-indigo-600"
              />
              <span className="text-sm">Space (1 000.00)</span>
            </label>
          </div>
        </div>
      </div>

      {/* Date and Time Settings */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Date & Time Settings</h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Date Format
            </label>
            <select
              value={data.dateFormat || 'MM/DD/YYYY'}
              onChange={(e) => handleInputChange('dateFormat', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 pr-8"
            >
              {dateFormats.map((format) => (
                <option key={format.value} value={format.value}>
                  {format.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Time Zone
            </label>
            <select
              value={data.timeZone || 'UTC'}
              onChange={(e) => handleInputChange('timeZone', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 pr-8"
            >
              {timeZones.map((tz) => (
                <option key={tz.value} value={tz.value}>
                  {tz.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Document Settings */}
      <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Document Settings</h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Document Number
            </label>
            <input
              type="text"
              value={getDocumentNumberValue()}
              onChange={(e) => handleDocumentChange('number', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Enter document number (e.g., INV-0001)"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Document Date
            </label>
            <input
              type="date"
              value={getDocumentDateValue()}
              onChange={(e) => handleDocumentChange('date', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Due Date
            </label>
            <input
              type="date"
              value={data.document?.dueDate || data.dueDate || ''}
              onChange={(e) => handleDocumentChange('dueDate', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Payment Terms
            </label>
            <select
              value={data.document?.paymentTerms || data.paymentTerms || ''}
              onChange={(e) => handleDocumentChange('paymentTerms', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 pr-8"
            >
              <option value="">Select payment terms</option>
              <option value="Net 30">Net 30 days</option>
              <option value="Net 15">Net 15 days</option>
              <option value="Net 10">Net 10 days</option>
              <option value="Due on Receipt">Due on Receipt</option>
              <option value="Cash on Delivery">Cash on Delivery</option>
              <option value="Advance Payment">Advance Payment</option>
            </select>
          </div>
        </div>

        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Terms & Conditions
          </label>
          <textarea
            value={data.document?.terms || data.terms || ''}
            onChange={(e) => handleDocumentChange('terms', e.target.value)}
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="Enter terms and conditions..."
          />
        </div>
      </div>

      {/* Preview */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Preview</h4>

        <div className="space-y-2 text-sm">
          <div>
            <span className="font-medium">Document Number:</span> {getDocumentNumberValue() || 'Not set'}
          </div>
          <div>
            <span className="font-medium">Currency Format:</span> {data.currencyFormat === 'after' ? `1,234.56${data.currencySymbol || '$'}` : `${data.currencySymbol || '$'}1,234.56`}
          </div>
          <div>
            <span className="font-medium">Date Format:</span> {new Date().toLocaleDateString('en-US', { 
              year: 'numeric', 
              month: data.dateFormat?.includes('MMM') ? 'short' : '2-digit', 
              day: '2-digit' 
            })}
          </div>
          <div>
            <span className="font-medium">Time Zone:</span> {data.timeZone || 'UTC'}
          </div>
        </div>
      </div>

      <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <i className="ri-settings-line text-orange-600 mt-0.5"></i>
          <div>
            <p className="text-sm text-orange-800">
              <strong>Regional Settings:</strong> These settings will apply to all monetary values and dates in your documents. Choose the format that matches your business location and client preferences.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
