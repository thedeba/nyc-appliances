'use client';

import React from 'react';
import { Phone, Clock, CheckCircle2 } from 'lucide-react';
import businessRaw from '@data/business.json';
import { BusinessSettings } from '@/types';

export default function LeadForm({
  selectedService = '',
  selectedBorough = '',
  business: businessProp,
}: {
  selectedService?: string;
  selectedBorough?: string;
  business?: BusinessSettings;
}) {
  const business = businessProp || (businessRaw as BusinessSettings);
  const serviceName = selectedService
    ? selectedService.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
    : '';
  const boroughName = selectedBorough
    ? selectedBorough.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
    : '';

  return (
    <div className="w-full bg-white border border-slate-200/70 rounded-2xl shadow-xl shadow-slate-200/40 p-5 sm:p-8 text-left transition duration-200 hover:border-slate-300">
      
      {/* Status & Live Pill */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
            Dispatch Active
          </span>
        </div>
        <div className="flex items-center gap-1 bg-slate-50 text-slate-500 px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase tracking-wider border border-slate-100">
          <Clock className="w-3 h-3 text-slate-400 shrink-0" />
          <span>24/7 Hotline</span>
        </div>
      </div>

      {/* Title block */}
      <div className="space-y-2 mb-6">
        <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-tight">
          Request Dispatch
        </h3>
        <p className="text-sm text-slate-500 leading-relaxed font-medium">
          {serviceName && boroughName ? (
            <span>Speak directly with our on-duty <strong>{serviceName}</strong> coordinators in <strong>{boroughName}</strong>.</span>
          ) : serviceName ? (
            <span>Speak with an on-duty <strong>{serviceName}</strong> coordinator for same-day repair.</span>
          ) : boroughName ? (
            <span>Speak with local coordinators for immediate dispatch in <strong>{boroughName}</strong>.</span>
          ) : (
            <span>Speak with our local NYC appliance repair dispatch coordinators immediately.</span>
          )}
        </p>
      </div>

      {/* Mega Phone CTA */}
      <div className="space-y-4 mb-6">
        <a
          href={`tel:${business.phoneLink}`}
          className="flex items-center justify-center gap-3 bg-emergency-600 hover:bg-emergency-700 text-white font-extrabold py-3 px-4 sm:py-4 sm:px-6 rounded-xl shadow-lg shadow-red-500/10 hover:shadow-red-500/20 transition duration-150 group cursor-pointer w-full text-center hover-float"
        >
          <Phone className="w-5 h-5 text-white animate-bounce group-hover:scale-110 shrink-0" />
          <div className="text-left leading-tight">
            <span className="block text-[10px] font-extrabold uppercase tracking-widest text-red-200">
              Call Hotline Now
            </span>
            <span className="block text-lg sm:text-xl font-black tracking-tight">
              {business.phone}
            </span>
          </div>
        </a>
        <p className="text-[11px] text-center text-slate-400 font-semibold">
          No forms, no wait time. Average arrival is under 45 minutes.
        </p>
      </div>

      {/* Trust Checklist */}
      <div className="border-t border-slate-100 pt-6 space-y-4 text-xs font-bold text-slate-700">
        <div className="flex items-center gap-3">
          <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
          <span>Same Day Repairs & Diagnostics</span>
        </div>
        <div className="flex items-center gap-3">
          <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
          <span>$0 Service Visit Fee with any Repair</span>
        </div>
        <div className="flex items-center gap-3">
          <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
          <span>Licensed, EPA Certified & Fully Insured</span>
        </div>
      </div>
    </div>
  );
}
