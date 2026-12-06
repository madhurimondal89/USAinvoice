
'use client';

import { useState, useEffect } from 'react';

interface CompanySectionProps {
  data: any;
  onChange: (data: any) => void;
}

export default function CompanySection({ data, onChange }: CompanySectionProps) {
  const [logoPreview, setLogoPreview] = useState<string | null>(data.logo || null);

  // Update local state when data changes
  useEffect(() => {
    setLogoPreview(data.logo || null);
  }, [data.logo]);

  const handleInputChange = (field: string, value: string) => {
    onChange({
      ...data,
      [field]: value
    });
  };

  const handleLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file size (10MB limit)
      if (file.size > 10 * 1024 * 1024) {
        alert('File size must be less than 10MB');
        return;
      }

      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Please select a valid image file');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setLogoPreview(result);
        onChange({
          ...data,
          logo: result
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const removeLogo = () => {
    setLogoPreview(null);
    onChange({
      ...data,
      logo: null
    });
    // Reset the file input
    const fileInput = document.getElementById('logo-upload') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Company Information</h3>
        <p className="text-gray-600 mb-6">Add your company details and logo</p>
      </div>

      {/* Logo Upload */}
      <div className="bg-gray-50 rounded-lg p-6">
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Company Logo
        </label>
        
        {logoPreview ? (
          <div className="flex items-center space-x-4">
            <img 
              src={logoPreview} 
              alt="Company Logo" 
              className="w-24 h-16 object-contain border-2 border-gray-200 rounded-lg bg-white"
            />
            <div>
              <button
                onClick={removeLogo}
                className="text-red-600 hover:text-red-700 text-sm flex items-center space-x-1 transition-colors"
              >
                <i className="ri-delete-bin-line"></i>
                <span>Remove Logo</span>
              </button>
              <p className="text-xs text-gray-500 mt-1">
                Click to remove current logo
              </p>
            </div>
          </div>
        ) : (
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
            <input
              type="file"
              accept="image/*"
              onChange={handleLogoUpload}
              className="hidden"
              id="logo-upload"
            />
            <label
              htmlFor="logo-upload"
              className="cursor-pointer flex flex-col items-center"
            >
              <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center mb-3">
                <i className="ri-image-add-line text-2xl text-gray-400"></i>
              </div>
              <span className="text-sm font-medium text-gray-700">Upload Logo</span>
              <span className="text-xs text-gray-500 mt-1">PNG, JPG up to 10MB</span>
            </label>
          </div>
        )}
      </div>

      {/* Company Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Company Name *
          </label>
          <input
            type="text"
            value={data.name || ''}
            onChange={(e) => handleInputChange('name', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="Enter company name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email Address *
          </label>
          <input
            type="email"
            value={data.email || ''}
            onChange={(e) => handleInputChange('email', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="company@email.com"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone Number
          </label>
          <input
            type="tel"
            value={data.phone || ''}
            onChange={(e) => handleInputChange('phone', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="+1 (555) 123-4567"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Website
          </label>
          <input
            type="url"
            value={data.website || ''}
            onChange={(e) => handleInputChange('website', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="https://yourcompany.com"
          />
        </div>
      </div>

      {/* Address Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Company Address *
          </label>
          <textarea
            value={data.address || ''}
            onChange={(e) => handleInputChange('address', e.target.value)}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="Enter full company address"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Shipping Address
          </label>
          <textarea
            value={data.shippingAddress || ''}
            onChange={(e) => handleInputChange('shippingAddress', e.target.value)}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="Enter shipping address (if different from company address)"
          />
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <i className="ri-information-line text-blue-600 mt-0.5"></i>
          <div>
            <p className="text-sm text-blue-800">
              <strong>Pro Tip:</strong> Your company information will appear on all documents. Shipping address is optional and will be used for delivery-related documents.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
