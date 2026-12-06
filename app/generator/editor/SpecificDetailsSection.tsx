'use client';

interface SpecificDetailsSectionProps {
  documentType: string;
  data: any;
  onChange: (data: any) => void;
}

export default function SpecificDetailsSection({ documentType, data, onChange }: SpecificDetailsSectionProps) {
  const details = data || {};

  const handleChange = (field: string, value: string) => {
    onChange({
      ...details,
      [field]: value
    });
  };

  if (documentType === 'work-order') {
    return (
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Work Order / Job Details</h3>
          <p className="text-gray-600 text-sm">Assign technician, job site, priority, and schedule for this work order</p>
        </div>

        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Assigned Technician / Contractor
            </label>
            <input
              type="text"
              value={details.assignedTo || ''}
              onChange={(e) => handleChange('assignedTo', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="e.g. John Smith / Maintenance Team"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Priority Level
            </label>
            <select
              value={details.priority || 'Normal'}
              onChange={(e) => handleChange('priority', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="Low">Low</option>
              <option value="Normal">Normal</option>
              <option value="High">High</option>
              <option value="Urgent">Urgent</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Job Site / Service Location
            </label>
            <input
              type="text"
              value={details.jobSite || ''}
              onChange={(e) => handleChange('jobSite', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Enter physical site address, building, or unit"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Scheduled Start Date
            </label>
            <input
              type="date"
              value={details.scheduledDate || ''}
              onChange={(e) => handleChange('scheduledDate', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Target Completion Date
            </label>
            <input
              type="date"
              value={details.completionDate || ''}
              onChange={(e) => handleChange('completionDate', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
        </div>
      </div>
    );
  }

  if (documentType === 'credit-note') {
    return (
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Credit Note / Memo Reference</h3>
          <p className="text-gray-600 text-sm">Link this credit memo to an original invoice and specify the adjustment reason</p>
        </div>

        <div className="bg-orange-50 border border-orange-200 rounded-lg p-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Original Invoice Number
            </label>
            <input
              type="text"
              value={details.originalInvoiceNumber || ''}
              onChange={(e) => handleChange('originalInvoiceNumber', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="e.g. INV-2026-0042"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Original Invoice Date
            </label>
            <input
              type="date"
              value={details.originalInvoiceDate || ''}
              onChange={(e) => handleChange('originalInvoiceDate', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Reason for Credit / Adjustment
            </label>
            <select
              value={details.creditReason || ''}
              onChange={(e) => handleChange('creditReason', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="">Select reason</option>
              <option value="Returned Goods">Returned Goods</option>
              <option value="Damaged / Defective Item">Damaged / Defective Item</option>
              <option value="Pricing / Billing Error">Pricing / Billing Error</option>
              <option value="Order Cancellation">Order Cancellation</option>
              <option value="Service Adjustment / Discount">Service Adjustment / Discount</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              RMA / Reference Number (Optional)
            </label>
            <input
              type="text"
              value={details.rmaNumber || ''}
              onChange={(e) => handleChange('rmaNumber', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="e.g. RMA-8841"
            />
          </div>
        </div>
      </div>
    );
  }

  return null;
}
