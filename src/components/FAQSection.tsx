'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQItem } from '@/types';

export default function FAQSection({ faqs }: { faqs: FAQItem[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    if (activeIndex === index) {
      setActiveIndex(null);
    } else {
      setActiveIndex(index);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-4">
      {faqs.map((faq, index) => {
        const isOpen = activeIndex === index;
        return (
          <div
            key={index}
            className={`bg-white rounded-2xl border transition-all duration-200 overflow-hidden ${
              isOpen ? 'border-primary-200 shadow-md' : 'border-slate-100 shadow-sm hover:border-slate-200'
            }`}
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full text-left px-5 py-4 sm:px-6 sm:py-5 flex justify-between items-center gap-4 cursor-pointer"
            >
              <div className="flex items-start gap-3">
                <HelpCircle className={`w-5 h-5 mt-0.5 shrink-0 transition-colors ${isOpen ? 'text-primary-600' : 'text-slate-400'}`} />
                <span className="font-bold text-slate-800 text-sm sm:text-base leading-snug">
                  {faq.question}
                </span>
              </div>
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center bg-slate-50 text-slate-500 shrink-0 transition-transform duration-200 ${
                  isOpen ? 'bg-primary-50 text-primary-600 rotate-180' : ''
                }`}
              >
                <ChevronDown className="w-4 h-4" />
              </div>
            </button>
            
            <div
              className={`transition-all duration-200 ease-in-out ${
                isOpen ? 'max-h-[500px] border-t border-slate-50' : 'max-h-0 pointer-events-none'
              }`}
            >
              <div className="px-5 py-4 sm:px-6 sm:py-5 text-sm sm:text-base text-slate-600 leading-relaxed">
                {faq.answer}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
export type { FAQSection };
