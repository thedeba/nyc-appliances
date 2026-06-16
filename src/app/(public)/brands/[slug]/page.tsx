import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  Wrench,
  CheckCircle,
  PhoneCall,
  MapPin,
  ChevronRight,
  AlertTriangle,
  Award,
  Settings
} from 'lucide-react';
import brandsRaw from '@data/brands.json';
import servicesRaw from '@data/services.json';
import boroughsRaw from '@data/boroughs.json';
import businessRaw from '@data/business.json';
import LeadForm from '@/components/LeadForm';
import FAQSection from '@/components/FAQSection';
import LocalBusinessSchema from '@/components/LocalBusinessSchema';
import { BrandData, ServiceData, BoroughData, BusinessSettings } from '@/types';
import { getBrands, getBrandBySlug, getServices, getBoroughs, getBusiness } from '@/lib/db';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const brands = await getBrands();
  const list = brands.length > 0 ? brands : (brandsRaw as BrandData[]);
  return list.map((br) => ({
    slug: br.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const br = await getBrandBySlug(slug);
  if (!br) {
    const fallbackBr = (brandsRaw as BrandData[]).find((b) => b.slug === slug);
    if (!fallbackBr) return {};
    return {
      title: fallbackBr.title,
      description: fallbackBr.description,
      alternates: {
        canonical: `/brands/${slug}`,
      },
    };
  }

  return {
    title: br.title,
    description: br.description,
    alternates: {
      canonical: `/brands/${slug}`,
    },
  };
}

export default async function BrandPage({ params }: PageProps) {
  const { slug } = await params;

  const [brDb, servicesDb, boroughsDb, businessDb] = await Promise.all([
    getBrandBySlug(slug),
    getServices(),
    getBoroughs(),
    getBusiness(),
  ]);

  let activeBr = brDb;
  if (!activeBr) {
    activeBr = (brandsRaw as BrandData[]).find((b) => b.slug === slug) || null;
  }

  if (!activeBr) {
    notFound();
  }

  const br = activeBr;
  const services = servicesDb.length > 0 ? servicesDb : (servicesRaw as ServiceData[]);
  const boroughs = boroughsDb.length > 0 ? boroughsDb : (boroughsRaw as BoroughData[]);
  const business = businessDb || (businessRaw as BusinessSettings);

  // Create localized brand FAQs dynamically
  const brandFAQs = [
    {
      question: `Do you use genuine OEM parts for ${br.name} repairs?`,
      answer: `Yes, 100%. We only use original manufacturer (OEM) replacement parts for all ${br.name} refrigerator, laundry, and kitchen appliance repairs. Genuine parts guarantee compatibility and come backed by our 1-year warranty.`
    },
    {
      question: `Is it better to hire a specialist for ${br.name} smart appliances?`,
      answer: `Yes, ${br.name} home appliances feature complex control boards and unique error codes (such as sensor, defrost, or siphoning errors). Our technician network includes specialized ${br.name} technicians who possess the correct diagnostics software and tools.`
    },
    {
      question: `Can you do same-day emergency repairs for ${br.name} in NYC?`,
      answer: `Absolutely. We carry a wide inventory of ${br.name} heating elements, water valves, starter relays, and drain pumps directly in our local dispatch vehicles, allowing us to complete same-day restorations on over 85% of visits.`
    }
  ];

  return (
    <>
      {/* Schema Markup */}
      <LocalBusinessSchema
        url={`/brands/${slug}`}
        title={br.title}
        description={br.description}
        brandName={br.name}
        faqs={brandFAQs}
      />

      {/* Breadcrumb banner */}
      <div className="bg-slate-50 border-b border-slate-200/50 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-xs font-semibold text-slate-500 text-left">
          <div className="flex items-center gap-2">
            <Link href="/" className="hover:text-emergency-600">Home</Link>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <span className="text-slate-400">Brands</span>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <span className="text-slate-800 font-bold">{br.name}</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
            
            {/* Column 1: Copy */}
            <div className="lg:col-span-7 space-y-8">
              
              {/* Header Title Block */}
              <div className="space-y-4">
                <span className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  <Award className="w-3.5 h-3.5 animate-pulse" />
                  {br.name} Specialized Technicians Available
                </span>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  Same-Day {br.name} Appliance Repair NYC
                </h1>
                <p className="text-base sm:text-lg text-slate-600 font-medium italic">
                  &quot;{br.tagline}&quot;
                </p>
              </div>

              {/* Long description */}
              <div className="prose prose-slate text-slate-600 leading-relaxed space-y-4">
                <p>{br.longDescription}</p>
                <p>Because {br.name} makes appliances containing advanced sensors, smart relays, and energy-efficient motors, hiring a technician who understands these specific systems is crucial. We maintain a staff of local NYC specialists who carry the diagnostic tools and factory-authorized parts to perform clean, permanent repairs.</p>
              </div>

              {/* Local Specialist Box */}
              <div className="p-6 bg-slate-50 border border-slate-100 rounded-2xl flex flex-col sm:flex-row gap-5 items-start sm:items-center">
                <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-lg shrink-0">
                  {br.name.charAt(0)}
                </div>
                <div className="space-y-1.5">
                  <h4 className="font-bold text-slate-900">{br.name} Service Division</h4>
                  <p className="text-xs text-slate-500">
                    Dedicated Expert: <strong>{br.localExpertName}</strong>
                  </p>
                  <p className="text-xs text-slate-500">
                    All diagnostics utilize manufacturer-grade software to isolate electronic control board faults.
                  </p>
                </div>
              </div>

              {/* Brand Common Issues */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <AlertTriangle className="w-5.5 h-5.5 text-emergency-600" />
                  Common {br.name} Failures We Fix:
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-slate-600 text-sm">
                  {br.commonIssues.map((issue, idx) => (
                    <div key={idx} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emergency-600 shrink-0 mt-2" />
                      <span>{issue}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Brand Repairs Offered */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <Settings className="w-5.5 h-5.5 text-primary-600" />
                  Factory-Grade Repairs Offered:
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {br.repairsOffered.map((repair, idx) => (
                    <div key={idx} className="p-4 bg-slate-50 border border-slate-100 rounded-xl flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-slate-900 text-sm">{repair}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Call to action ribbon */}
              <div className="p-6 bg-slate-900 text-white rounded-2xl border border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-6">
                <div>
                  <h4 className="font-bold text-lg">Need {br.name} Repairs Today?</h4>
                  <p className="text-slate-400 text-xs mt-1">Our specialists are dispatched across Manhattan, Brooklyn, Queens, Bronx, and SI.</p>
                </div>
                <a
                  href={`tel:${business.phoneLink}`}
                  className="bg-emergency-600 hover:bg-emergency-700 text-white font-extrabold px-6 py-3.5 rounded-xl shadow-lg transition duration-150 flex items-center justify-center gap-2 group cursor-pointer w-full sm:w-auto shrink-0"
                >
                  <PhoneCall className="w-4 h-4 text-white animate-bounce group-hover:scale-110 shrink-0" />
                  <span>Call {business.phone}</span>
                </a>
              </div>

              {/* Local FAQs */}
              <div className="space-y-6 pt-4">
                <h3 className="text-xl font-bold text-slate-900">
                  {br.name} Service FAQs
                </h3>
                <FAQSection faqs={brandFAQs} />
              </div>

            </div>

            {/* Column 2: Lead Form & Sidebar */}
            <div className="lg:col-span-5 space-y-8">
              
              {/* Form Card */}
              <LeadForm />

              {/* Sidebar: Core Services */}
              <div className="p-6 bg-slate-50 border border-slate-100 rounded-2xl space-y-4">
                <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wider flex items-center gap-2">
                  <Wrench className="w-4 h-4 text-emergency-600" />
                  Appliance Repairs
                </h4>
                <div className="space-y-2 text-xs font-semibold text-slate-700">
                  {services.map((svc) => (
                    <Link
                      key={svc.slug}
                      href={`/services/${svc.slug}`}
                      className="flex justify-between items-center p-3 bg-white border border-slate-200/60 rounded-xl hover:border-primary-400 hover:text-primary-600 transition"
                    >
                      <span>{svc.name}</span>
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </Link>
                  ))}
                </div>
              </div>

              {/* Sidebar: Borough Coverage */}
              <div className="p-6 bg-slate-50 border border-slate-100 rounded-2xl space-y-4">
                <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wider flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emergency-600" />
                  Available Boroughs
                </h4>
                <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-slate-700">
                  {boroughs.map((boro) => (
                    <Link
                      key={boro.slug}
                      href={`/boroughs/${boro.slug}`}
                      className="p-2.5 bg-white border border-slate-200/60 rounded-lg hover:border-primary-400 hover:text-primary-600 transition text-center"
                    >
                      {boro.name}
                    </Link>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>
    </>
  );
}
export type { PageProps };
