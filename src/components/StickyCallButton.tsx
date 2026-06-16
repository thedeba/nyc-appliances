'use client';

import React, { useEffect, useState } from 'react';
import { Phone } from 'lucide-react';
import businessRaw from '@data/business.json';
import { BusinessSettings } from '@/types';

interface StickyCallButtonProps {
  business?: BusinessSettings;
}

export default function StickyCallButton({ business: businessProp }: StickyCallButtonProps = {}) {
  const business = businessProp || (businessRaw as BusinessSettings);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      // Show when user scrolls down 100px
      if (window.scrollY > 100) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-50 p-4 transition-all duration-300 transform lg:hidden ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'
      }`}
    >
      <div className="max-w-md mx-auto relative">
        {/* Big Tap to Call Button */}
        <a
          href={`tel:${business.phoneLink}`}
          className="w-full bg-emergency-600 hover:bg-emergency-700 active:bg-emergency-800 text-white font-extrabold text-base py-3 px-4 sm:py-3.5 sm:px-6 rounded-2xl shadow-2xl flex items-center justify-center gap-2.5 border border-emergency-500 transition-all duration-200"
        >
          <div className="p-1 bg-white/20 rounded-lg animate-bounce shrink-0">
            <Phone className="w-4.5 h-4.5" />
          </div>
          <div className="text-left leading-tight">
            <span className="text-[9px] sm:text-[10px] font-semibold text-red-200 block uppercase tracking-wider">
              Emergency Same-Day Dispatch
            </span>
            <span className="text-sm sm:text-base tracking-wide block font-black">
              Call Now: {business.phone}
            </span>
          </div>
        </a>
      </div>
    </div>
  );
}
export type { StickyCallButton };
