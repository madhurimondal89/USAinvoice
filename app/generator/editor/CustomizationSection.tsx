'use client';

import { useState } from 'react';

interface CustomizationSectionProps {
  data: any;
  onChange: (data: any) => void;
}

export default function CustomizationSection({ data, onChange }: CustomizationSectionProps) {
  const [activeTab, setActiveTab] = useState('layout');

  const updateCustomization = (section: string, field: string, value: any) => {
    onChange({
      ...data,
      customization: {
        ...data.customization,
        [section]: {
          ...data.customization?.[section],
          [field]: value
        }
      }
    });
  };

  const customizationData = data.customization || {};

  const themePresets = [
    {
      id: 'bold-indigo',
      name: 'Bold Indigo',
      description: 'Vibrant indigo gradient with modern rounded cards',
      swatch: 'bg-indigo-600',
      config: {
        presetId: 'bold-indigo',
        layout: { type: 'standard', headerHeight: 120, spacing: 20 },
        colors: { primary: 'indigo', text: '#111827' },
        fonts: { header: 'default', body: 'default', headerSize: 24, bodySize: 14, lineHeight: 1.4 },
        company: { nameStyle: 'bold', logoPosition: 'left', showLogo: true, showAddress: true, showContact: true },
        client: { borderStyle: 'rounded', layout: 'side-by-side', showBillTo: true, showShipTo: true, showContact: true },
        items: { tableStyle: 'bordered', headerBackground: '#eef2ff', alternateRowColor: '#f9fafb', showItemNumbers: true, showTaxColumn: true },
      }
    },
    {
      id: 'minimal-modern',
      name: 'Minimal Modern',
      description: 'Sleek monochrome header, borderless cards, zebra rows',
      swatch: 'bg-gray-900',
      config: {
        presetId: 'minimal-modern',
        layout: { type: 'minimal', headerHeight: 100, spacing: 16 },
        colors: { primary: 'black', text: '#1f2937' },
        fonts: { header: 'Arial, sans-serif', body: 'Arial, sans-serif', headerSize: 22, bodySize: 13, lineHeight: 1.4 },
        company: { nameStyle: 'bold', logoPosition: 'left', showLogo: true, showAddress: true, showContact: true },
        client: { borderStyle: 'none', layout: 'side-by-side', showBillTo: true, showShipTo: true, showContact: true },
        items: { tableStyle: 'zebra', headerBackground: '#f3f4f6', alternateRowColor: '#f9fafb', showItemNumbers: false, showTaxColumn: true },
      }
    },
    {
      id: 'classic-corporate',
      name: 'Classic Corporate',
      description: 'Traditional blue theme with Georgia serif & solid borders',
      swatch: 'bg-blue-700',
      config: {
        presetId: 'classic-corporate',
        layout: { type: 'detailed', headerHeight: 130, spacing: 22 },
        colors: { primary: 'blue', text: '#0f172a' },
        fonts: { header: 'Georgia, serif', body: 'Georgia, serif', headerSize: 24, bodySize: 14, lineHeight: 1.5 },
        company: { nameStyle: 'bold', logoPosition: 'left', showLogo: true, showAddress: true, showContact: true },
        client: { borderStyle: 'solid', layout: 'side-by-side', showBillTo: true, showShipTo: true, showContact: true },
        items: { tableStyle: 'bordered', headerBackground: '#eff6ff', alternateRowColor: '#f8fafc', showItemNumbers: true, showTaxColumn: true },
      }
    },
    {
      id: 'emerald-executive',
      name: 'Emerald Executive',
      description: 'Fresh green header with elevated shadow cards',
      swatch: 'bg-emerald-600',
      config: {
        presetId: 'emerald-executive',
        layout: { type: 'standard', headerHeight: 125, spacing: 24 },
        colors: { primary: 'green', text: '#111827' },
        fonts: { header: 'Trebuchet MS, sans-serif', body: 'Verdana, sans-serif', headerSize: 24, bodySize: 13, lineHeight: 1.45 },
        company: { nameStyle: 'bold', logoPosition: 'left', showLogo: true, showAddress: true, showContact: true },
        client: { borderStyle: 'shadow', layout: 'side-by-side', showBillTo: true, showShipTo: true, showContact: true },
        items: { tableStyle: 'zebra', headerBackground: '#ecfdf5', alternateRowColor: '#f0fdf4', showItemNumbers: true, showTaxColumn: true },
      }
    }
  ];

  const applyPreset = (preset: typeof themePresets[number]) => {
    onChange({
      ...data,
      customization: {
        ...data.customization,
        ...preset.config
      }
    });
  };

  const colorOptions = [
    { name: 'Indigo', value: 'indigo', bg: 'bg-indigo-600' },
    { name: 'Blue', value: 'blue', bg: 'bg-blue-600' },
    { name: 'Purple', value: 'purple', bg: 'bg-purple-600' },
    { name: 'Green', value: 'green', bg: 'bg-green-600' },
    { name: 'Red', value: 'red', bg: 'bg-red-600' },
    { name: 'Orange', value: 'orange', bg: 'bg-orange-600' },
    { name: 'Gray', value: 'gray', bg: 'bg-gray-600' },
    { name: 'Black', value: 'black', bg: 'bg-black' }
  ];

  const fontOptions = [
    { name: 'Default', value: 'default' },
    { name: 'Arial', value: 'Arial, sans-serif' },
    { name: 'Times New Roman', value: 'Times New Roman, serif' },
    { name: 'Courier New', value: 'Courier New, monospace' },
    { name: 'Georgia', value: 'Georgia, serif' },
    { name: 'Verdana', value: 'Verdana, sans-serif' },
    { name: 'Trebuchet MS', value: 'Trebuchet MS, sans-serif' }
  ];

  const layoutOptions = [
    { name: 'Standard', value: 'standard', preview: 'Header | Company | Client | Items | Footer' },
    { name: 'Compact', value: 'compact', preview: 'Header | Company+Client | Items | Footer' },
    { name: 'Detailed', value: 'detailed', preview: 'Header | Company | Client | Items | Payment | Notes | Footer' },
    { name: 'Minimal', value: 'minimal', preview: 'Company | Items | Total' }
  ];

  const tabs = [
    { id: 'layout', name: 'Layout', icon: 'ri-layout-grid-line' },
    { id: 'colors', name: 'Colors', icon: 'ri-palette-line' },
    { id: 'fonts', name: 'Fonts', icon: 'ri-font-size-2' },
    { id: 'company', name: 'Company', icon: 'ri-building-line' },
    { id: 'client', name: 'Client', icon: 'ri-user-line' },
    { id: 'items', name: 'Items', icon: 'ri-list-check' },
    { id: 'branding', name: 'Branding', icon: 'ri-brush-line' }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Customize PDF</h3>
        <p className="text-gray-600 mb-4">Choose a quick visual preset or fine-tune individual design options</p>

        {/* Visual Theme Presets */}
        <div className="mb-6">
          <div className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3">Quick Visual Presets</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {themePresets.map((preset) => {
              const isSelected = customizationData.presetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => applyPreset(preset)}
                  className={`text-left p-3.5 rounded-xl border-2 transition-all cursor-pointer ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-50/70 shadow-sm'
                      : 'border-gray-200 bg-white hover:border-indigo-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className={`w-3.5 h-3.5 rounded-full ${preset.swatch} inline-block`}></span>
                      <span className="font-semibold text-sm text-gray-900">{preset.name}</span>
                    </div>
                    {isSelected && <i className="ri-check-circle-fill text-indigo-600 text-base"></i>}
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed">{preset.description}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-1 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-4 py-3 border-b-2 font-medium text-sm transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-indigo-500 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <i className={tab.icon}></i>
              <span>{tab.name}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Layout Tab */}
      {activeTab === 'layout' && (
        <div className="space-y-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Document Layout</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {layoutOptions.map((layout) => (
                <div
                  key={layout.value}
                  className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                    customizationData.layout?.type === layout.value
                      ? 'border-indigo-500 bg-indigo-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => updateCustomization('layout', 'type', layout.value)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="font-semibold text-gray-900">{layout.name}</h5>
                    {customizationData.layout?.type === layout.value && (
                      <i className="ri-check-line text-indigo-600"></i>
                    )}
                  </div>
                  <p className="text-sm text-gray-600">{layout.preview}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Header Height
              </label>
              <input
                type="range"
                min="60"
                max="200"
                value={customizationData.layout?.headerHeight || 120}
                onChange={(e) => updateCustomization('layout', 'headerHeight', parseInt(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>Compact</span>
                <span>{customizationData.layout?.headerHeight || 120}px</span>
                <span>Large</span>
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Content Spacing
              </label>
              <input
                type="range"
                min="10"
                max="50"
                value={customizationData.layout?.spacing || 20}
                onChange={(e) => updateCustomization('layout', 'spacing', parseInt(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>Tight</span>
                <span>{customizationData.layout?.spacing || 20}px</span>
                <span>Loose</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Colors Tab */}
      {activeTab === 'colors' && (
        <div className="space-y-6">
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Color Scheme</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {colorOptions.map((color) => (
                <div
                  key={color.value}
                  className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                    customizationData.colors?.primary === color.value
                      ? 'border-gray-900 bg-gray-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => updateCustomization('colors', 'primary', color.value)}
                >
                  <div className={`w-full h-8 ${color.bg} rounded mb-2`}></div>
                  <div className="text-sm font-medium text-gray-900">{color.name}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Background Color
              </label>
              <input
                type="color"
                value={customizationData.colors?.background || '#ffffff'}
                onChange={(e) => updateCustomization('colors', 'background', e.target.value)}
                className="w-full h-10 border border-gray-300 rounded-lg"
              />
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Text Color
              </label>
              <input
                type="color"
                value={customizationData.colors?.text || '#000000'}
                onChange={(e) => updateCustomization('colors', 'text', e.target.value)}
                className="w-full h-10 border border-gray-300 rounded-lg"
              />
            </div>
          </div>
        </div>
      )}

      {/* Fonts Tab */}
      {activeTab === 'fonts' && (
        <div className="space-y-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Typography</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Header Font
                </label>
                <select
                  value={customizationData.fonts?.header || 'default'}
                  onChange={(e) => updateCustomization('fonts', 'header', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                >
                  {fontOptions.map((font) => (
                    <option key={font.value} value={font.value}>
                      {font.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Body Font
                </label>
                <select
                  value={customizationData.fonts?.body || 'default'}
                  onChange={(e) => updateCustomization('fonts', 'body', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                >
                  {fontOptions.map((font) => (
                    <option key={font.value} value={font.value}>
                      {font.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Header Size
              </label>
              <input
                type="range"
                min="16"
                max="32"
                value={customizationData.fonts?.headerSize || 24}
                onChange={(e) => updateCustomization('fonts', 'headerSize', parseInt(e.target.value))}
                className="w-full"
              />
              <div className="text-center text-sm text-gray-500 mt-1">
                {customizationData.fonts?.headerSize || 24}px
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Body Size
              </label>
              <input
                type="range"
                min="8"
                max="16"
                value={customizationData.fonts?.bodySize || 12}
                onChange={(e) => updateCustomization('fonts', 'bodySize', parseInt(e.target.value))}
                className="w-full"
              />
              <div className="text-center text-sm text-gray-500 mt-1">
                {customizationData.fonts?.bodySize || 12}px
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Line Height
              </label>
              <input
                type="range"
                min="1.0"
                max="2.0"
                step="0.1"
                value={customizationData.fonts?.lineHeight || 1.4}
                onChange={(e) => updateCustomization('fonts', 'lineHeight', parseFloat(e.target.value))}
                className="w-full"
              />
              <div className="text-center text-sm text-gray-500 mt-1">
                {customizationData.fonts?.lineHeight || 1.4}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Company Tab */}
      {activeTab === 'company' && (
        <div className="space-y-6">
          <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-6">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Company Section Customization</h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="flex items-center space-x-2 mb-4">
                  <input
                    type="checkbox"
                    checked={customizationData.company?.showLogo !== false}
                    onChange={(e) => updateCustomization('company', 'showLogo', e.target.checked)}
                    className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="text-sm font-medium text-gray-700">Show Company Logo</span>
                </label>

                <label className="flex items-center space-x-2 mb-4">
                  <input
                    type="checkbox"
                    checked={customizationData.company?.showAddress !== false}
                    onChange={(e) => updateCustomization('company', 'showAddress', e.target.checked)}
                    className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="text-sm font-medium text-gray-700">Show Company Address</span>
                </label>

                <label className="flex items-center space-x-2 mb-4">
                  <input
                    type="checkbox"
                    checked={customizationData.company?.showContact !== false}
                    onChange={(e) => updateCustomization('company', 'showContact', e.target.checked)}
                    className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="text-sm font-medium text-gray-700">Show Contact Information</span>
                </label>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Company Name Style
                </label>
                <select
                  value={customizationData.company?.nameStyle || 'bold'}
                  onChange={(e) => updateCustomization('company', 'nameStyle', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 mb-4"
                >
                  <option value="normal">Normal</option>
                  <option value="bold">Bold</option>
                  <option value="italic">Italic</option>
                  <option value="underline">Underline</option>
                </select>

                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Logo Position
                </label>
                <select
                  value={customizationData.company?.logoPosition || 'left'}
                  onChange={(e) => updateCustomization('company', 'logoPosition', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                >
                  <option value="left">Left</option>
                  <option value="center">Center</option>
                  <option value="right">Right</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Client Tab */}
      {activeTab === 'client' && (
        <div className="space-y-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Client Section Customization</h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="flex items-center space-x-2 mb-4">
                  <input
                    type="checkbox"
                    checked={customizationData.client?.showBillTo !== false}
                    onChange={(e) => updateCustomization('client', 'showBillTo', e.target.checked)}
                    className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="text-sm font-medium text-gray-700">Show Bill To Section</span>
                </label>

                <label className="flex items-center space-x-2 mb-4">
                  <input
                    type="checkbox"
                    checked={customizationData.client?.showShipTo !== false}
                    onChange={(e) => updateCustomization('client', 'showShipTo', e.target.checked)}
                    className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="text-sm font-medium text-gray-700">Show Ship To Section</span>
                </label>

                <label className="flex items-center space-x-2 mb-4">
                  <input
                    type="checkbox"
                    checked={customizationData.client?.showContact !== false}
                    onChange={(e) => updateCustomization('client', 'showContact', e.target.checked)}
                    className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="text-sm font-medium text-gray-700">Show Contact Details</span>
                </label>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Client Layout
                </label>
                <select
                  value={customizationData.client?.layout || 'side-by-side'}
                  onChange={(e) => updateCustomization('client', 'layout', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 mb-4"
                >
                  <option value="side-by-side">Side by Side</option>
                  <option value="stacked">Stacked</option>
                  <option value="compact">Compact</option>
                </select>

                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Section Border Style
                </label>
                <select
                  value={customizationData.client?.borderStyle || 'rounded'}
                  onChange={(e) => updateCustomization('client', 'borderStyle', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                >
                  <option value="none">No Border</option>
                  <option value="solid">Solid Border</option>
                  <option value="rounded">Rounded Border</option>
                  <option value="shadow">With Shadow</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Items Tab */}
      {activeTab === 'items' && (
        <div className="space-y-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Items Table Customization</h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Table Style
                </label>
                <select
                  value={customizationData.items?.tableStyle || 'bordered'}
                  onChange={(e) => updateCustomization('items', 'tableStyle', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 mb-4"
                >
                  <option value="bordered">Bordered</option>
                  <option value="borderless">Borderless</option>
                  <option value="zebra">Zebra Stripes</option>
                  <option value="minimal">Minimal</option>
                </select>

                <label className="flex items-center space-x-2 mb-4">
                  <input
                    type="checkbox"
                    checked={customizationData.items?.showItemNumbers !== false}
                    onChange={(e) => updateCustomization('items', 'showItemNumbers', e.target.checked)}
                    className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="text-sm font-medium text-gray-700">Show Item Numbers</span>
                </label>

                <label className="flex items-center space-x-2 mb-4">
                  <input
                    type="checkbox"
                    checked={customizationData.items?.showTaxColumn !== false}
                    onChange={(e) => updateCustomization('items', 'showTaxColumn', e.target.checked)}
                    className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="text-sm font-medium text-gray-700">Show Tax Column</span>
                </label>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Header Background
                </label>
                <input
                  type="color"
                  value={customizationData.items?.headerBackground || '#f9fafb'}
                  onChange={(e) => updateCustomization('items', 'headerBackground', e.target.value)}
                  className="w-full h-10 border border-gray-300 rounded-lg mb-4"
                />

                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Alternate Row Color
                </label>
                <input
                  type="color"
                  value={customizationData.items?.alternateRowColor || '#f9fafb'}
                  onChange={(e) => updateCustomization('items', 'alternateRowColor', e.target.value)}
                  className="w-full h-10 border border-gray-300 rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Branding Tab */}
      {activeTab === 'branding' && (
        <div className="space-y-6">
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Branding & Watermark</h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Custom Watermark Text
                </label>
                <input
                  type="text"
                  value={customizationData.branding?.watermarkText || ''}
                  onChange={(e) => updateCustomization('branding', 'watermarkText', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 mb-4"
                  placeholder="Enter watermark text"
                />

                <label className="flex items-center space-x-2 mb-4">
                  <input
                    type="checkbox"
                    checked={customizationData.branding?.showWatermark || false}
                    onChange={(e) => updateCustomization('branding', 'showWatermark', e.target.checked)}
                    className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="text-sm font-medium text-gray-700">Show Watermark</span>
                </label>

                <label className="flex items-center space-x-2 mb-4">
                  <input
                    type="checkbox"
                    checked={customizationData.branding?.showFooter !== false}
                    onChange={(e) => updateCustomization('branding', 'showFooter', e.target.checked)}
                    className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="text-sm font-medium text-gray-700">Show Footer</span>
                </label>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Footer Text
                </label>
                <textarea
                  value={customizationData.branding?.footerText || ''}
                  onChange={(e) => updateCustomization('branding', 'footerText', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 mb-4"
                  placeholder="Enter footer text"
                />

                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Watermark Opacity
                </label>
                <input
                  type="range"
                  min="0.1"
                  max="1.0"
                  step="0.1"
                  value={customizationData.branding?.watermarkOpacity || 0.1}
                  onChange={(e) => updateCustomization('branding', 'watermarkOpacity', parseFloat(e.target.value))}
                  className="w-full"
                />
                <div className="text-center text-sm text-gray-500 mt-1">
                  {Math.round((customizationData.branding?.watermarkOpacity || 0.1) * 100)}%
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reset Button */}
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-sm font-semibold text-red-900">Reset Customization</h4>
            <p className="text-sm text-red-700">This will reset all customization settings to default values</p>
          </div>
          <button
            onClick={() => onChange({ ...data, customization: {} })}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center space-x-2 whitespace-nowrap"
          >
            <i className="ri-refresh-line"></i>
            <span>Reset All</span>
          </button>
        </div>
      </div>

      {/* Preview Note */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <i className="ri-information-line text-blue-600 mt-0.5"></i>
          <div>
            <p className="text-sm text-blue-800">
              <strong>Customization Preview:</strong> All changes will be reflected in both the preview panel and exported PDF. Use the preview function to see how your customizations look before exporting.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}