import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { LegalDocType } from '../types';
import { LEGAL_DOCUMENTS } from '../data/atelierData';

interface LegalModalProps {
  activeDoc: LegalDocType;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({
  activeDoc,
  onClose,
}) => {
  useEffect(() => {
    if (!activeDoc) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeDoc, onClose]);

  if (!activeDoc) return null;

  const doc = LEGAL_DOCUMENTS[activeDoc];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
    >
      <div
        className="fixed inset-0 bg-[#1c1b19]/55 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-white border border-[#e6e2da] p-6 sm:p-10 shadow-2xl">
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#e6e2da]">
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#9c6b43] font-medium">
              {doc.updated}
            </p>
            <h2
              id="legal-modal-title"
              className="font-serif text-3xl text-[#1c1b19] mt-1"
            >
              {doc.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal policy"
            className="w-9 h-9 flex items-center justify-center border border-[#e6e2da] text-[#6e6a63] hover:text-[#1c1b19] hover:border-[#1c1b19] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          {doc.sections.map((section) => (
            <div key={section.heading} className="space-y-1.5">
              <h3 className="font-serif text-xl text-[#1c1b19]">
                {section.heading}
              </h3>
              <p className="text-sm leading-relaxed text-[#6e6a63]">
                {section.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 pt-5 border-t border-[#e6e2da] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 bg-[#1c1b19] hover:bg-[#35322e] text-white text-xs font-medium cursor-pointer"
          >
            Close Document
          </button>
        </div>
      </div>
    </div>
  );
};
