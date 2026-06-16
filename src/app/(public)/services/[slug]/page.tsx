import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  Wrench,
  PhoneCall,
  MapPin,
  Clock,
  ShieldCheck,
  ChevronRight,
  AlertTriangle,
  Thermometer,
  Wind,
  Droplets,
  Flame,
  Zap,
  Star
} from 'lucide-react';
import servicesRaw from '@data/services.json';
import boroughsRaw from '@data/boroughs.json';
import brandsRaw from '@data/brands.json';
import businessRaw from '@data/business.json';
import LeadForm from '@/components/LeadForm';
import FAQSection from '@/components/FAQSection';
import LocalBusinessSchema from '@/components/LocalBusinessSchema';
import { ServiceData, BoroughData, BrandData, BusinessSettings } from '@/types';
import { getServices, getServiceBySlug, getBoroughs, getBrands, getBusiness } from '@/lib/db';

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Map service slugs to a representative icon component
const serviceIcons: Record<string, React.ReactNode> = {
  'refrigerator-repair': <Thermometer className="w-7 h-7" />,
  'washer-repair': <Droplets className="w-7 h-7" />,
  'dryer-repair': <Wind className="w-7 h-7" />,
  'dishwasher-repair': <Droplets className="w-7 h-7" />,
  'oven-repair': <Flame className="w-7 h-7" />,
};

// Map service color names to tailwind classes
const colorMap: Record<string, { bg: string; text: string; badge: string; border: string }> = {
  blue:   { bg: 'bg-blue-600',   text: 'text-blue-600',   badge: 'bg-blue-50 text-blue-700',   border: 'border-blue-200' },
  teal:   { bg: 'bg-teal-600',   text: 'text-teal-600',   badge: 'bg-teal-50 text-teal-700',   border: 'border-teal-200' },
  orange: { bg: 'bg-orange-500', text: 'text-orange-600', badge: 'bg-orange-50 text-orange-700', border: 'border-orange-200' },
  indigo: { bg: 'bg-indigo-600', text: 'text-indigo-600', badge: 'bg-indigo-50 text-indigo-700', border: 'border-indigo-200' },
  red:    { bg: 'bg-red-600',    text: 'text-red-600',    badge: 'bg-red-50 text-red-700',     border: 'border-red-200' },
};

export async function generateStaticParams() {
  const services = await getServices();
  const list = services.length > 0 ? services : (servicesRaw as ServiceData[]);
  return list.map((svc) => ({
    slug: svc.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const svc = await getServiceBySlug(slug);
  if (!svc) {
    const fallbackSvc = (servicesRaw as ServiceData[]).find((s) => s.slug === slug);
    if (!fallbackSvc) return {};
    return {
      title: fallbackSvc.title,
      description: fallbackSvc.description,
      alternates: {
        canonical: `/services/${slug}`,
      },
    };
  }

  return {
    title: svc.title,
    description: svc.description,
    alternates: {
      canonical: `/services/${slug}`,
    },
  };
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;

  const [svcDb, boroughsDb, brandsDb, businessDb] = await Promise.all([
    getServiceBySlug(slug),
    getBoroughs(),
    getBrands(),
    getBusiness(),
  ]);

  let activeSvc = svcDb;
  if (!activeSvc) {
    activeSvc = (servicesRaw as ServiceData[]).find((s) => s.slug === slug) || null;
  }

  if (!activeSvc) {
    notFound();
  }

  const svc = activeSvc;
  const boroughs = boroughsDb.length > 0 ? boroughsDb : (boroughsRaw as BoroughData[]);
  const brands = brandsDb.length > 0 ? brandsDb : (brandsRaw as BrandData[]);
  const business = businessDb || (businessRaw as BusinessSettings);

  // Map FAQs to matching structure
  const formattedFAQs = svc.faqs.map(faq => ({
    question: faq.question,
    answer: faq.answer
  }));

  const colors = colorMap[svc.color || 'red'] ?? colorMap.red;
  const icon = serviceIcons[slug] ?? <Wrench className="w-7 h-7" />;

  return (
    <>
      {/* Schema Markup */}
      <LocalBusinessSchema
        url={`/services/${slug}`}
        title={svc.title}
        description={svc.description}
        serviceName={svc.name}
        faqs={formattedFAQs}
      />

      {/* Breadcrumb banner */}
      <div className="bg-slate-50 border-b border-slate-200/50 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-xs font-semibold text-slate-500 text-left">
          <div className="flex items-center gap-2">
            <Link href="/" className="hover:text-emergency-600">Home</Link>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <span className="text-slate-400">Services</span>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <span className="text-slate-800 font-bold">{svc.name}</span>
          </div>
        </div>
      </div>

      {/* Hero Image Banner */}
      {svc.image && (
        <div className="relative w-full h-64 sm:h-80 md:h-96 overflow-hidden">
          <Image
            src={svc.image}
            alt={`Professional ${svc.name} technician at work in NYC`}
            fill
            className="object-cover object-center"
            priority
            sizes="100vw"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent" />
          {/* Hero text overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-12 h-12 rounded-xl ${colors.bg} text-white flex items-center justify-center shadow-lg`}>
                  {icon}
                </div>
                <span className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-white/30">
                  <Clock className="w-3.5 h-3.5" />
                  Same-Day Emergency Available
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight drop-shadow-lg">
                Professional {svc.name} in NYC
              </h1>
              <p className="text-white/80 text-sm sm:text-base mt-2 font-medium">
                {svc.tagline}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Main content grid */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
            
            {/* Column 1: Info */}
            <div className="lg:col-span-7 space-y-8">

              {/* No hero image fallback header */}
              {!svc.image && (
                <div className="space-y-4">
                  <span className="inline-flex items-center gap-1.5 bg-red-50 text-emergency-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    <Clock className="w-3.5 h-3.5" />
                    Same-Day Emergency Service Available
                  </span>
                  <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                    Professional {svc.name} in NYC
                  </h1>
                  <p className="text-base sm:text-lg text-slate-600 font-medium italic">
                    &quot;{svc.tagline}&quot;
                  </p>
                </div>
              )}

              {/* Long Description */}
              <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed space-y-4">
                <p>{svc.longDescription}</p>
                <p>Our technicians are highly trained, clean, polite, and fully certified. We offer transparent pricing, meaning you will receive a diagnostic breakdown and a flat-rate repair estimate before we turn a single screw. Plus, if you choose to proceed with our repair recommendation, we waive the diagnostic fee entirely.</p>
              </div>

              {/* Call to action card */}
              <div className="p-6 bg-slate-900 text-white rounded-2xl border border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-6">
                <div>
                  <h4 className="font-bold text-lg">Need {svc.name} Help Right Now?</h4>
                  <p className="text-slate-400 text-xs mt-1">Our dispatch team is ready to book your technician slot.</p>
                </div>
                <a
                  href={`tel:${business.phoneLink}`}
                  className="bg-emergency-600 hover:bg-emergency-700 text-white font-extrabold px-6 py-3.5 rounded-xl shadow-lg transition duration-150 flex items-center justify-center gap-2 group cursor-pointer w-full sm:w-auto shrink-0"
                >
                  <PhoneCall className="w-4 h-4 text-white animate-bounce group-hover:scale-110 shrink-0" />
                  <span>Call {business.phone}</span>
                </a>
              </div>

              {/* Common Problems with icons */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <AlertTriangle className={`w-5 h-5 ${colors.text}`} />
                  Common {svc.name} Problems We Resolve:
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {svc.commonProblems.map((prob, idx) => (
                    <div key={idx} className={`flex items-start gap-3 p-3.5 rounded-xl border ${colors.border} bg-slate-50`}>
                      <Zap className={`w-4 h-4 ${colors.text} shrink-0 mt-0.5`} />
                      <span className="text-slate-700 text-sm font-medium leading-snug">{prob}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Benefits Section with star icons */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-600" />
                  Why Choose Us for {svc.name}?
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {svc.benefits.map((benefit, idx) => (
                    <div key={idx} className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl flex items-start gap-3">
                      <Star className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5 fill-emerald-600" />
                      <div>
                        <p className="font-bold text-slate-900 text-sm">{benefit}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQ Section */}
              <div className="space-y-6 pt-4">
                <h3 className="text-xl font-bold text-slate-900">
                  {svc.name} FAQs
                </h3>
                <FAQSection faqs={formattedFAQs} />
              </div>

            </div>

            {/* Column 2: Lead Form & Sidebar Links */}
            <div className="lg:col-span-5 space-y-8">
              
              {/* Form Card */}
              <LeadForm selectedService={slug} />

              {/* Sidebar: Borough Coverage with thumbnails */}
              <div className="p-6 bg-slate-50 border border-slate-100 rounded-2xl space-y-4">
                <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wider flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emergency-600" />
                  Available Boroughs
                </h4>
                <div className="grid grid-cols-1 gap-2">
                  {boroughs.map((boro) => (
                    <Link
                      key={boro.slug}
                      href={`/boroughs/${boro.slug}`}
                      className="flex items-center gap-3 p-2.5 bg-white border border-slate-200/60 rounded-xl hover:border-primary-400 hover:shadow-sm transition group"
                    >
                      {boro.image ? (
                        <div className="relative w-10 h-10 rounded-lg overflow-hidden shrink-0">
                          <Image src={boro.image} alt={boro.name} fill className="object-cover" sizes="40px" />
                        </div>
                      ) : (
                        <div className="w-10 h-10 rounded-lg bg-slate-200 flex items-center justify-center shrink-0">
                          <MapPin className="w-4 h-4 text-slate-500" />
                        </div>
                      )}
                      <span className="text-xs font-semibold text-slate-700 group-hover:text-primary-600">{boro.name}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400 ml-auto" />
                    </Link>
                  ))}
                </div>
              </div>

              {/* Sidebar: Brands */}
              <div className="p-6 bg-slate-50 border border-slate-100 rounded-2xl space-y-4">
                <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wider flex items-center gap-2">
                  <Wrench className="w-4 h-4 text-emergency-600" />
                  Brand Specializations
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
