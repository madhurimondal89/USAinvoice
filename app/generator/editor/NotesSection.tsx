
'use client';

import { useState } from 'react';

interface NotesSectionProps {
  notes: string;
  signature: string | null;
  onNotesChange: (notes: string) => void;
  onSignatureChange: (signature: string | null) => void;
}

export default function NotesSection({ notes, signature, onNotesChange, onSignatureChange }: NotesSectionProps) {
  const [signaturePreview, setSignaturePreview] = useState<string | null>(signature);

  const handleSignatureUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setSignaturePreview(result);
        onSignatureChange(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeSignature = () => {
    setSignaturePreview(null);
    onSignatureChange(null);
  };

  const commonNotes = [
    "Thank you for your business! We appreciate your prompt payment.",
    "Payment is due within 30 days of invoice date.",
    "Please include invoice number on your payment.",
    "All prices are in USD unless otherwise specified.",
    "Late payments may incur additional charges.",
    "For questions about this invoice, please contact our billing department.",
    "This invoice is generated electronically and is valid without signature.",
    "Please remit payment to the address shown above.",
    "We accept payments via bank transfer, credit card, or check.",
    "Net 30 terms apply to all outstanding balances."
  ];

  const termsTemplates = [
    {
      title: "Standard Terms",
      content: "Payment is due within 30 days of invoice date. Late payments may incur a 1.5% monthly service charge. All goods remain the property of the seller until payment is received in full."
    },
    {
      title: "Net 15 Terms",
      content: "Payment is due within 15 days of invoice date. A 2% early payment discount applies if paid within 10 days. Late payments may incur additional charges."
    },
    {
      title: "COD Terms",
      content: "Payment is due upon delivery. Cash, certified check, or money order accepted. No credit terms available for this transaction."
    },
    {
      title: "Service Terms",
      content: "Payment is due within 30 days of service completion. Any disputes must be reported within 10 days. Additional work beyond scope will be billed separately."
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Notes & Signature</h3>
        <p className="text-gray-600 mb-6">Add additional notes, terms, and your signature to the document</p>
      </div>

      {/* Notes Section */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Additional Notes</h4>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Notes
            </label>
            <textarea
              value={notes || ''}
              onChange={(e) => onNotesChange(e.target.value)}
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Add any additional notes, special instructions, or comments..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Quick Notes (Click to add)
            </label>
            <div className="flex flex-wrap gap-2">
              {commonNotes.map((note, index) => (
                <button
                  key={index}
                  onClick={() => onNotesChange(notes ? `${notes}\n${note}` : note)}
                  className="px-3 py-1 bg-white border border-gray-300 rounded-full text-sm hover:bg-gray-50 hover:border-gray-400 transition-colors"
                >
                  {note.length > 50 ? `${note.substring(0, 50)}...` : note}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Terms & Conditions */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Terms & Conditions</h4>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Terms & Conditions Templates
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {termsTemplates.map((template, index) => (
                <div key={index} className="bg-white border border-gray-200 rounded-lg p-4">
                  <h5 className="font-semibold text-gray-900 mb-2">{template.title}</h5>
                  <p className="text-sm text-gray-600 mb-3">{template.content}</p>
                  <button
                    onClick={() => onNotesChange(template.content)}
                    className="text-indigo-600 hover:text-indigo-700 text-sm font-medium"
                  >
                    Use This Template
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Signature Section */}
      <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Digital Signature</h4>
        
        {signaturePreview ? (
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-gray-700">Current Signature</span>
                <button
                  onClick={removeSignature}
                  className="text-red-600 hover:text-red-700 text-sm flex items-center space-x-1"
                >
                  <i className="ri-delete-bin-line"></i>
                  <span>Remove</span>
                </button>
              </div>
              <div className="flex items-center justify-center bg-gray-50 rounded-lg p-4">
                <img 
                  src={signaturePreview} 
                  alt="Signature" 
                  className="max-w-48 max-h-24 object-contain"
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <input
                type="file"
                accept="image/*"
                onChange={handleSignatureUpload}
                className="hidden"
                id="signature-upload"
              />
              <label
                htmlFor="signature-upload"
                className="cursor-pointer flex flex-col items-center"
              >
                <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center mb-3">
                  <i className="ri-quill-pen-line text-2xl text-gray-400"></i>
                </div>
                <span className="text-sm font-medium text-gray-700">Upload Signature</span>
                <span className="text-xs text-gray-500 mt-1">PNG, JPG up to 5MB</span>
              </label>
            </div>
          </div>
        )}

        <div className="mt-4 bg-white/50 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <i className="ri-information-line text-purple-600 mt-0.5"></i>
            <div>
              <p className="text-sm text-purple-800">
                <strong>Signature Tips:</strong> For best results, use a clear image with a transparent or white background. The signature should be approximately 300x100 pixels for optimal display.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Character Count */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <i className="ri-character-recognition-line text-gray-600"></i>
            <span className="text-sm text-gray-600">Character Count</span>
          </div>
          <div className="text-sm text-gray-600">
            {notes?.length || 0} characters
          </div>
        </div>
        
        {notes && notes.length > 500 && (
          <div className="mt-2 text-sm text-yellow-600">
            <i className="ri-alert-line mr-1"></i>
            Note: Very long notes may affect document formatting
          </div>
        )}
      </div>

      {/* Footer Note */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <i className="ri-sticky-note-line text-yellow-600 mt-0.5"></i>
          <div>
            <p className="text-sm text-yellow-800">
              <strong>Document Footer:</strong> Notes and signature will appear at the bottom of your document. The signature helps authenticate your documents and adds a professional touch.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
