import React from 'react';
import Link from 'next/link';
import { ChevronRight, ShieldCheck, Lock, Eye } from 'lucide-react';
import businessRaw from '@data/business.json';
import { getBusiness } from '@/lib/db';
import { BusinessSettings } from '@/types';

export async function generateMetadata() {
  const business = (await getBusiness()) || (businessRaw as BusinessSettings);
  return {
    title: `Privacy Policy | ${business.name}`,
    description: `Privacy Policy and data protection guidelines for ${business.name}. Learn how we handle information, call tracking, and local technician dispatches.`,
    alternates: {
      canonical: '/privacy',
    },
  };
}

export default async function PrivacyPage() {
  const business = (await getBusiness()) || (businessRaw as BusinessSettings);
  return (
    <>
      {/* Breadcrumb banner */}
      <div className="bg-slate-50 border-b border-slate-200/50 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-xs font-semibold text-slate-500 text-left">
          <div className="flex items-center gap-2">
            <Link href="/" className="hover:text-emergency-600">Home</Link>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <span className="text-slate-800 font-bold">Privacy Policy</span>
          </div>
        </div>
      </div>

      <section className="py-12 md:py-20 bg-white text-left">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="space-y-8">
            {/* Header Title Block */}
            <div className="space-y-4 border-b border-slate-100 pb-6">
              <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                <Lock className="w-3.5 h-3.5" />
                Data Protection Active
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Privacy Policy
              </h1>
              <p className="text-xs text-slate-400">
                Last Updated: June 11, 2026
              </p>
            </div>

            {/* Content body */}
            <div className="prose prose-slate max-w-none text-slate-600 space-y-6 leading-relaxed text-sm sm:text-base">
              <p>
                At <strong>{business.name}</strong> (referred to as &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;), we respect your privacy and are committed to protecting the personal data of customers seeking emergency appliance repairs in New York City.
              </p>
              <p>
                This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website, call our dispatch line at <strong>{business.phone}</strong>, or utilize our independent technician matching services.
              </p>

              <h2 className="text-xl font-bold text-slate-900 pt-4 flex items-center gap-2">
                <Eye className="w-4.5 h-4.5 text-emergency-600" />
                1. Information We Collect
              </h2>
              <p>
                Because our website operates entirely on a call-only model, we do not utilize online intake forms. However, information is gathered in the following ways:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Phone Records & Recordings:</strong> When you call our emergency dispatch hotline, we collect your phone number, name, and address where service is requested. Calls are recorded for quality assurance, training, and billing verification.
                </li>
                <li>
                  <strong>Log Data:</strong> Like most websites, our servers collect basic anonymous log files (IP addresses, browser types, referring pages, and timestamps) to analyze site traffic and maintain server security.
                </li>
                <li>
                  <strong>Cookies:</strong> We use basic security and performance cookies to optimize page load speeds and ensure visual templates render correctly.
                </li>
              </ul>

              <h2 className="text-xl font-bold text-slate-900 pt-4 flex items-center gap-2">
                <ShieldCheck className="w-4.5 h-4.5 text-emergency-600" />
                2. How We Use Your Information
              </h2>
              <p>
                We use the information we collect strictly to coordinate emergency repair dispatches. Specifically:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>To connect you with an independent, certified appliance technician available in your specific NYC borough.</li>
                <li>To contact you with updates regarding the technician&apos;s arrival window or scheduling changes.</li>
                <li>To resolve billing inquiries, verify diagnostic fee waivers, and process service requests.</li>
                <li>To monitor, secure, and improve our website&apos;s visual performance.</li>
              </ul>

              <h2 className="text-xl font-bold text-slate-900 pt-4">
                3. Third-Party Dispatch & Independent Vetted Contractors
              </h2>
              <p>
                {business.name} operates as a professional match-making dispatch network. We do not directly employ technicians. In order to fulfill your service request, we share the name, phone number, and address you provide with local, vetted independent contractors servicing Manhattan, Brooklyn, Queens, the Bronx, and Staten Island. These third-party contractors are obligated to protect your data and use it only to complete the requested repairs.
              </p>

              <h2 className="text-xl font-bold text-slate-900 pt-4">
                4. Data Security & Storage
              </h2>
              <p>
                We employ standard administrative and technical safeguards to prevent unauthorized access, loss, or alteration of call logs and phone data. However, please note that no method of transmission over the Internet or telephone lines is 100% secure, and we cannot guarantee absolute security.
              </p>

              <h2 className="text-xl font-bold text-slate-900 pt-4">
                5. Do We Sell Your Data?
              </h2>
              <p>
                <strong>No.</strong> We never sell, lease, rent, or trade your personal information, phone numbers, or addresses to third parties for marketing purposes.
              </p>

              <h2 className="text-xl font-bold text-slate-900 pt-4">
                6. Contacting Us
              </h2>
              <p>
                If you have any questions about this Privacy Policy, your data, or call recording procedures, please contact us at:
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
