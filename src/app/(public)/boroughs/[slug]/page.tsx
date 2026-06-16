import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  MapPin,
  PhoneCall,
  ChevronRight,
  Wrench,
  Award
} from 'lucide-react';
import boroughsRaw from '@data/boroughs.json';
import servicesRaw from '@data/services.json';
import brandsRaw from '@data/brands.json';
import businessRaw from '@data/business.json';
import LeadForm from '@/components/LeadForm';
import FAQSection from '@/components/FAQSection';
import LocalBusinessSchema from '@/components/LocalBusinessSchema';
import { BoroughData, ServiceData, BrandData, BusinessSettings } from '@/types';
import { getBoroughs, getBoroughBySlug, getServices, getBrands, getBusiness } from '@/lib/db';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const boroughs = await getBoroughs();
  const list = boroughs.length > 0 ? boroughs : (boroughsRaw as BoroughData[]);
  return list.map((boro) => ({
    slug: boro.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const boro = await getBoroughBySlug(slug);
  if (!boro) {
    const fallbackBoro = (boroughsRaw as BoroughData[]).find((b) => b.slug === slug);
    if (!fallbackBoro) return {};
    return {
      title: fallbackBoro.title,
      description: fallbackBoro.description,
      alternates: {
        canonical: `/boroughs/${slug}`,
      },
    };
  }

  return {
    title: boro.title,
    description: boro.description,
    alternates: {
      canonical: `/boroughs/${slug}`,
    },
  };
}

export default async function BoroughPage({ params }: PageProps) {
  const { slug } = await params;

  const [boroDb, servicesDb, brandsDb, businessDb] = await Promise.all([
    getBoroughBySlug(slug),
    getServices(),
    getBrands(),
    getBusiness(),
  ]);

  let activeBoro = boroDb;
  if (!activeBoro) {
    activeBoro = (boroughsRaw as BoroughData[]).find((b) => b.slug === slug) || null;
  }

  if (!activeBoro) {
    notFound();
  }

  const boro = activeBoro;
  const services = servicesDb.length > 0 ? servicesDb : (servicesRaw as ServiceData[]);
  const brands = brandsDb.length > 0 ? brandsDb : (brandsRaw as BrandData[]);
  const business = businessDb || (businessRaw as BusinessSettings);

  // Create localized FAQs dynamically
  const boroughFAQs = [
    {
      question: `Do you cover all of ${boro.name} for emergency repairs?`,
      answer: `Yes! Our local ${boro.name} appliance repair division covers all addresses in the borough. We have technicians stationed throughout ${boro.name}/NYC for immediate dispatch.`
    },
    {
      question: `How fast can a technician arrive at my home in ${boro.name}?`,
      answer: `On average, our response time in ${boro.name} is between 45 minutes and 2 hours. Because we station our team members locally within the borough, we can easily navigate traffic to resolve your refrigerator, washer, or stove emergency.`
    },
    {
      question: `Are your ${boro.name} technicians certified for high-end brands?`,
      answer: `Absolutely. All of our technicians servicing ${boro.name} homes, townhouses, and high-rises are EPA certified, fully licensed, and experienced in servicing luxury brands like Sub-Zero and Viking, as well as standard brands like Samsung, LG, and Whirlpool.`
    }
  ];

  return (
    <>
      {/* Schema Markup */}
      <LocalBusinessSchema
        url={`/boroughs/${slug}`}
        title={boro.title}
        description={boro.description}
        boroughName={boro.name}
        faqs={boroughFAQs}
      />

      {/* Hero Image Banner */}
      {boro.image && (
        <div className="relative w-full h-56 sm:h-72 md:h-80 overflow-hidden">
          <Image
            src={boro.image}
            alt={`${boro.name} NYC neighborhood aerial view`}
            fill
            className="object-cover object-center"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-900/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <div className="max-w-7xl mx-auto">
              <span className="inline-flex items-center gap-1.5 bg-indigo-500/80 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-indigo-400/40 mb-2">
                <MapPin className="w-3.5 h-3.5" />
                Local {boro.name} Dispatch Active
              </span>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight drop-shadow-lg">
                Emergency Appliance Repair in {boro.name}, NYC
              </h1>
            </div>
          </div>
        </div>
      )}

      {/* Breadcrumb banner */}
      <div className="bg-slate-50 border-b border-slate-200/50 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-xs font-semibold text-slate-500 text-left">
          <div className="flex items-center gap-2">
            <Link href="/" className="hover:text-emergency-600">Home</Link>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <span className="text-slate-400">Boroughs</span>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <span className="text-slate-800 font-bold">{boro.name}</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
            
            {/* Column 1: Borough Copy */}
            <div className="lg:col-span-7 space-y-8">
              
              {/* Header Title Block – only shown when no hero image */}
              {!boro.image && (
                <div className="space-y-4">
                  <span className="inline-flex items-center gap-1.5 bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    <MapPin className="w-3.5 h-3.5" />
                    Local {boro.name} Dispatch Active
                  </span>
                  <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                    Emergency Appliance Repair in {boro.name}, NYC
                  </h1>
                  <p className="text-base sm:text-lg text-slate-600 font-medium italic">
                    &quot;{boro.tagline}&quot;
                  </p>
                </div>
              )}

              {/* Long description */}
              <div className="prose prose-slate text-slate-600 leading-relaxed space-y-4">
                <p>{boro.longDescription}</p>
                <p>We work in high-rises, co-ops, condominiums, and historic brownstones, adhering to all local building policies, parking configurations, and certificate of insurance (COI) requirements. Our technicians are local residents who know {boro.name} street grids, ensuring prompt and hassle-free diagnostic visits.</p>
              </div>

              {/* Local Expert Division Box */}
              <div className="p-6 bg-slate-50 border border-slate-100 rounded-2xl flex flex-col sm:flex-row gap-5 items-start sm:items-center">
                <div className="w-12 h-12 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center font-bold text-lg shrink-0">
                  {boro.name.charAt(0)}
                </div>
                <div className="space-y-1.5">
                  <h4 className="font-bold text-slate-900">{boro.name} Repair Division</h4>
                  <p className="text-xs text-slate-500">
                    Lead Technician: <strong>{boro.localTechName}</strong>
                  </p>
                  <p className="text-xs text-slate-500">
                    Service Areas: Near local landmarks like <strong>{boro.landmarks.join(', ')}</strong>.
                  </p>
                </div>
              </div>



              {/* Service Zip Codes */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                  Serviced Zip Codes:
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed font-mono">
                  {boro.zipCodes.join(', ')}
                </p>
              </div>

              {/* Call to action ribbon */}
              <div className="p-6 bg-slate-900 text-white rounded-2xl border border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-6">
                <div>
                  <h4 className="font-bold text-lg">Need Same-Day Diagnostics in {boro.name}?</h4>
                  <p className="text-slate-400 text-xs mt-1">Our dispatch team is booking appointments right now.</p>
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
                  {boro.name} Appliance Repair FAQs
                </h3>
                <FAQSection faqs={boroughFAQs} />
              </div>

            </div>

            {/* Column 2: Lead Form & Service list links */}
            <div className="lg:col-span-5 space-y-8">
              
              {/* Form Card */}
              <LeadForm selectedBorough={slug} />

              {/* Sidebar: Core Services */}
              <div className="p-6 bg-slate-50 border border-slate-100 rounded-2xl space-y-4">
                <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wider flex items-center gap-2">
                  <Wrench className="w-4 h-4 text-emergency-600" />
                  Appliance Services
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

              {/* Sidebar: Brands */}
              <div className="p-6 bg-slate-50 border border-slate-100 rounded-2xl space-y-4">
                <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wider flex items-center gap-2">
                  <Award className="w-4 h-4 text-emergency-600" />
                  Brand Specialists
                </h4>
                <div className="grid grid-cols-3 gap-1.5 text-[11px] font-bold text-slate-700">
                  {brands.map((br) => (
                    <Link
                      key={br.slug}
                      href={`/brands/${br.slug}`}
                      className="p-2 bg-white border border-slate-200/60 rounded-md hover:border-primary-400 hover:text-primary-600 transition text-center"
                    >
                      {br.name}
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
