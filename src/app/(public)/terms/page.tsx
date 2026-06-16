import React from 'react';
import Link from 'next/link';
import { ChevronRight, ShieldCheck, Scale, FileText } from 'lucide-react';
import businessRaw from '@data/business.json';
import { getBusiness } from '@/lib/db';
import { BusinessSettings } from '@/types';

export async function generateMetadata() {
  const business = (await getBusiness()) || (businessRaw as BusinessSettings);
  return {
    title: `Terms of Service | ${business.name}`,
    description: `Terms of Service and matching network guidelines for ${business.name}. Review local dispatch terms, service fees, and diagnostic waivers.`,
    alternates: {
      canonical: '/terms',
    },
  };
}

export default async function TermsPage() {
  const business = (await getBusiness()) || (businessRaw as BusinessSettings);
  return (
    <>
      {/* Breadcrumb banner */}
      <div className="bg-slate-50 border-b border-slate-200/50 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-xs font-semibold text-slate-500 text-left">
          <div className="flex items-center gap-2">
            <Link href="/" className="hover:text-emergency-600">Home</Link>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <span className="text-slate-800 font-bold">Terms of Service</span>
          </div>
        </div>
      </div>

      <section className="py-12 md:py-20 bg-white text-left">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="space-y-8">
            {/* Header Title Block */}
            <div className="space-y-4 border-b border-slate-100 pb-6">
              <span className="inline-flex items-center gap-1.5 bg-slate-100 text-slate-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                <FileText className="w-3.5 h-3.5 text-slate-550" />
                Terms of Service
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Terms of Service
              </h1>
              <p className="text-xs text-slate-400">
                Last Updated: June 11, 2026
              </p>
            </div>

            {/* Content body */}
            <div className="prose prose-slate max-w-none text-slate-600 space-y-6 leading-relaxed text-sm sm:text-base">
              <p>
                Welcome to <strong>{business.name}</strong>. By accessing this website or calling our local dispatch helpline at <strong>{business.phone}</strong>, you agree to comply with and be bound by the following Terms of Service.
              </p>
              <p>
                If you do not agree to these terms, please do not use our website or telephone matching services.
              </p>

              <h2 className="text-xl font-bold text-slate-900 pt-4 flex items-center gap-2">
                <Scale className="w-4.5 h-4.5 text-emergency-600" />
                1. Service Description & Matching Network
              </h2>
              <p>
                <strong>{business.name}</strong> is a professional contractor matching network. We connect homeowners, landlords, and commercial operators in New York City with vetted, independent local appliance repair technicians.
              </p>
              <p>
                We do not own or operate repair vehicles, nor do we directly employ the repair technicians dispatched to your property. All diagnostic assessments, labor warranties, and repair work are performed independently by the contractor assigned to your ticket.
              </p>

              <h2 className="text-xl font-bold text-slate-900 pt-4">
                2. Scheduling & Dispatch Procedures
              </h2>
              <p>
                When you call our helpline, our dispatch coordinators will record your request and allocate a service slot. We strive to provide fast, same-day arrival windows (averaging under 45 minutes to 2 hours) across Manhattan, Brooklyn, Queens, the Bronx, and Staten Island. However, arrival times are estimates and may vary due to traffic, severe weather, or previous job complexity.
              </p>

              <h2 className="text-xl font-bold text-slate-900 pt-4 flex items-center gap-2">
                <ShieldCheck className="w-4.5 h-4.5 text-emergency-600" />
                3. Diagnostic Fee & Service Visit Policy
              </h2>
              <p>
                A standard service visit charge is assessed for our technician to travel to your property, diagnose your appliance issue, and provide a formal flat-rate repair quote.
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Diagnostic Fee Waiver:</strong> If you authorize the technician to perform the recommended repair, the travel/diagnostic fee is completely waived ($0 service visit fee).
                </li>
                <li>
                  <strong>Diagnostic Only:</strong> If you decline the repair estimate, you are responsible for paying the standard diagnostic service fee discussed with the dispatch coordinator during your booking call.
                </li>
              </ul>

              <h2 className="text-xl font-bold text-slate-900 pt-4">
                4. Payment & Billing
              </h2>
              <p>
                Payment is due immediately upon completion of the diagnostic visit or repair work. Independent contractors accept credit cards, checks, and cash. You will receive an invoice directly from the executing contractor.
              </p>

              <h2 className="text-xl font-bold text-slate-900 pt-4">
                5. Limitation of Liability
              </h2>
              <p>
                Under no circumstances shall {business.name} or its operators, affiliates, or employees be held liable for any direct, indirect, incidental, or consequential damages resulting from the service performed by independent contractors, including property damage, food spoilage, water damage, or electrical faults. All warranties on parts and labor are issued solely by the performing independent contractor.
              </p>

              <h2 className="text-xl font-bold text-slate-900 pt-4">
                6. Governing Law
              </h2>
              <p>
                These Terms of Service are governed by and construed in accordance with the laws of the State of New York, without giving effect to any principles of conflicts of law.
              </p>

              <h2 className="text-xl font-bold text-slate-900 pt-4">
                7. Contact Information
              </h2>
              <p>
                If you have comments or questions about our Terms of Service, please contact us at:
              </p>
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-5 mt-4 space-y-2 font-semibold text-slate-800 text-sm">
                <p>Company Name: {business.name}</p>
                <p>Mailing Address: {business.streetAddress}, {business.addressLocality}, {business.addressRegion} {business.postalCode}</p>
                <p>Helpline: {business.phone}</p>
                <p>Support Email: {business.email}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
