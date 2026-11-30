import React from 'react';
import { LegalDocType } from '../types';

interface PopiaBannerProps {
  visible: boolean;
  onAccept: () => void;
  onOpenPolicy: (doc: Exclude<LegalDocType, null>) => void;
}

export const PopiaBanner: React.FC<PopiaBannerProps> = ({
  visible,
  onAccept,
  onOpenPolicy,
}) => {
  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="POPIA Privacy and Cookie Notice"
      className="fixed bottom-4 left-4 right-4 z-40 max-w-4xl mx-auto bg-white border border-[#e6e2da] shadow-lg px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
    >
      <p className="text-xs text-[#6e6a63] leading-relaxed">
        In accordance with South Africa’s{' '}
        <span className="text-[#1c1b19] font-medium">POPIA</span>, this website
        uses essential local storage strictly to preserve your Shopping Bag.{' '}
        <button
          type="button"
          onClick={() => onOpenPolicy('privacy')}
          className="text-[#1c1b19] underline underline-offset-4 hover:text-[#9c6b43] cursor-pointer"
        >
          Privacy Policy
        </button>{' '}
        ·{' '}
        <button
          type="button"
          onClick={() => onOpenPolicy('cookies')}
          className="text-[#1c1b19] underline underline-offset-4 hover:text-[#9c6b43] cursor-pointer"
        >
          Cookie Policy
        </button>
      </p>

      <button
        type="button"
        onClick={onAccept}
        className="px-5 py-2 bg-[#1c1b19] hover:bg-[#35322e] text-white text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer"
      >
        Acknowledge
      </button>
    </div>
  );
};
