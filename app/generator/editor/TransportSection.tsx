
'use client';

interface TransportSectionProps {
  data: any;
  onChange: (data: any) => void;
  documentType: string;
}

export default function TransportSection({ data, onChange, documentType }: TransportSectionProps) {
  const handleInputChange = (field: string, value: string | boolean) => {
    onChange({
      ...data,
      [field]: value
    });
  };

  const getTransportTitle = () => {
    switch (documentType) {
      case 'road-challan': return 'Delivery Note / Packing Slip Transport';
      case 'delivery-instruction': return 'Shipping / Delivery Order Instructions';
      case 'eway-bill': return 'Bill of Lading (BOL) Transport Info';
      default: return 'Transport Details';
    }
  };

  const getTransportDescription = () => {
    switch (documentType) {
      case 'road-challan': return 'Enter carrier, vehicle, and dispatch details for this delivery note';
      case 'delivery-instruction': return 'Provide freight shipping and delivery instructions';
      case 'eway-bill': return 'Fill in carrier, route, and consignment details for the Bill of Lading';
      default: return 'Enter transport and shipping details';
    }
  };

  const transportModes = [
    { value: 'road', label: 'Road', icon: 'ri-truck-line' },
    { value: 'rail', label: 'Rail', icon: 'ri-train-line' },
    { value: 'air', label: 'Air', icon: 'ri-plane-line' },
    { value: 'ship', label: 'Ship', icon: 'ri-ship-line' },
    { value: 'multi', label: 'Multi-modal', icon: 'ri-route-line' }
  ];

  const vehicleTypes = [
    'Truck', 'Container', 'Trailer', 'Van', 'Pickup', 'Motorcycle', 'Bicycle', 'Other'
  ];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{getTransportTitle()}</h3>
        <p className="text-gray-600 mb-4">{getTransportDescription()}</p>
      </div>

      {/* Packing Slip Mode Toggle */}
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-center justify-between gap-4">
        <div>
          <div className="font-semibold text-gray-900 text-sm">Packing Slip Mode (Hide Prices & Totals)</div>
          <div className="text-xs text-gray-600 mt-0.5">
            Hide unit prices, tax, and payment amounts in Preview & PDF so only item descriptions and quantities are shown.
          </div>
        </div>
        <label className="inline-flex items-center cursor-pointer shrink-0">
          <input
            type="checkbox"
            checked={Boolean(data.hidePrices)}
            onChange={(e) => handleInputChange('hidePrices', e.target.checked)}
            className="w-5 h-5 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500 cursor-pointer"
          />
        </label>
      </div>

      {/* Transport Mode Selection */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Transport Mode</h4>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {transportModes.map((mode) => (
            <label key={mode.value} className="cursor-pointer">
              <input
                type="radio"
                name="transportMode"
                value={mode.value}
                checked={data.transportMode === mode.value}
                onChange={(e) => handleInputChange('transportMode', e.target.value)}
                className="sr-only"
              />
              <div className={`p-4 rounded-lg border-2 text-center transition-all ${
                data.transportMode === mode.value
                  ? 'border-blue-500 bg-blue-100'
                  : 'border-gray-200 hover:border-gray-300'
              }`}>
                <div className={`w-8 h-8 mx-auto mb-2 flex items-center justify-center ${
                  data.transportMode === mode.value ? 'text-blue-600' : 'text-gray-400'
                }`}>
                  <i className={`${mode.icon} text-xl`}></i>
                </div>
                <span className={`text-sm font-medium ${
                  data.transportMode === mode.value ? 'text-blue-700' : 'text-gray-700'
                }`}>
                  {mode.label}
                </span>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Vehicle Information */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Vehicle Information</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Vehicle Number
            </label>
            <input
              type="text"
              value={data.vehicleNumber || ''}
              onChange={(e) => handleInputChange('vehicleNumber', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Enter vehicle registration number"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Vehicle Type
            </label>
            <select
              value={data.vehicleType || ''}
              onChange={(e) => handleInputChange('vehicleType', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 pr-8"
            >
              <option value="">Select vehicle type</option>
              {vehicleTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Driver Name
            </label>
            <input
              type="text"
              value={data.driverName || ''}
              onChange={(e) => handleInputChange('driverName', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Enter driver's name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Driver License Number
            </label>
            <input
              type="text"
              value={data.driverLicense || ''}
              onChange={(e) => handleInputChange('driverLicense', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Enter license number"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Driver Phone
            </label>
            <input
              type="tel"
              value={data.driverPhone || ''}
              onChange={(e) => handleInputChange('driverPhone', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Enter driver's phone number"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Transporter Name
            </label>
            <input
              type="text"
              value={data.transporterName || ''}
              onChange={(e) => handleInputChange('transporterName', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Enter transporter company name"
            />
          </div>
        </div>
      </div>

      {/* Route Information */}
      <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Route Information</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              From (Origin)
            </label>
            <textarea
              value={data.fromAddress || ''}
              onChange={(e) => handleInputChange('fromAddress', e.target.value)}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Enter origin address"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              To (Destination)
            </label>
            <textarea
              value={data.toAddress || ''}
              onChange={(e) => handleInputChange('toAddress', e.target.value)}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Enter destination address"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Distance (km)
            </label>
            <input
              type="number"
              value={data.distance || ''}
              onChange={(e) => handleInputChange('distance', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Enter distance in kilometers"
              min="0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Estimated Transit Time
            </label>
            <input
              type="text"
              value={data.transitTime || ''}
              onChange={(e) => handleInputChange('transitTime', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="e.g., 2 days, 4 hours"
            />
          </div>
        </div>
      </div>

      {/* Goods Information */}
      <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Goods Information</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Goods Description
            </label>
            <textarea
              value={data.goodsDescription || ''}
              onChange={(e) => handleInputChange('goodsDescription', e.target.value)}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Describe the goods being transported"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Packaging Type
            </label>
            <select
              value={data.packagingType || ''}
              onChange={(e) => handleInputChange('packagingType', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 pr-8"
            >
              <option value="">Select packaging type</option>
              <option value="boxes">Boxes</option>
              <option value="bags">Bags</option>
              <option value="containers">Containers</option>
              <option value="pallets">Pallets</option>
              <option value="bulk">Bulk</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Total Weight (kg)
            </label>
            <input
              type="number"
              value={data.totalWeight || ''}
              onChange={(e) => handleInputChange('totalWeight', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Enter total weight"
              min="0"
              step="0.1"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Number of Packages
            </label>
            <input
              type="number"
              value={data.packageCount || ''}
              onChange={(e) => handleInputChange('packageCount', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Enter number of packages"
              min="0"
            />
          </div>
        </div>
      </div>

      {/* Special Instructions */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Special Instructions</h4>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Handling Instructions
            </label>
            <textarea
              value={data.handlingInstructions || ''}
              onChange={(e) => handleInputChange('handlingInstructions', e.target.value)}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Enter special handling instructions..."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={data.fragile || false}
                  onChange={(e) => handleInputChange('fragile', e.target.checked.toString())}
                  className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                />
                <span className="text-sm font-medium text-gray-700">Fragile goods</span>
              </label>
            </div>

            <div>
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={data.hazardous || false}
                  onChange={(e) => handleInputChange('hazardous', e.target.checked.toString())}
                  className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                />
                <span className="text-sm font-medium text-gray-700">Hazardous materials</span>
              </label>
            </div>

            <div>
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={data.perishable || false}
                  onChange={(e) => handleInputChange('perishable', e.target.checked.toString())}
                  className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                />
                <span className="text-sm font-medium text-gray-700">Perishable goods</span>
              </label>
            </div>

            <div>
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={data.insuranceRequired || false}
                  onChange={(e) => handleInputChange('insuranceRequired', e.target.checked.toString())}
                  className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                />
                <span className="text-sm font-medium text-gray-700">Insurance required</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Document Type Specific Fields */}
      {documentType === 'eway-bill' && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">E-way Bill Specific Information</h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                GSTIN (Consigner)
              </label>
              <input
                type="text"
                value={data.consignerGSTIN || ''}
                onChange={(e) => handleInputChange('consignerGSTIN', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="Enter consigner GSTIN"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                GSTIN (Consignee)
              </label>
              <input
                type="text"
                value={data.consigneeGSTIN || ''}
                onChange={(e) => handleInputChange('consigneeGSTIN', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="Enter consignee GSTIN"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                HSN Code
              </label>
              <input
                type="text"
                value={data.hsnCode || ''}
                onChange={(e) => handleInputChange('hsnCode', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="Enter HSN code"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Transporter ID
              </label>
              <input
                type="text"
                value={data.transporterId || ''}
                onChange={(e) => handleInputChange('transporterId', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="Enter transporter ID"
              />
            </div>
          </div>
        </div>
      )}

      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <i className="ri-truck-line text-gray-600 mt-0.5"></i>
          <div>
            <p className="text-sm text-gray-800">
              <strong>Transport Documentation:</strong> This information will be included in your transport document. Ensure all details are accurate for proper goods movement and compliance.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
