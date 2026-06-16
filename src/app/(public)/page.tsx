import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Wrench,
  ShieldCheck,
  Clock,
  Star,
  MapPin,
  PhoneCall,
  Award,
  CheckCircle2,
  ChevronRight,
  ShieldAlert,
  Flame,
  Wind,
  Layers,
  Sparkles
} from 'lucide-react';
import LeadForm from '@/components/LeadForm';
import FAQSection from '@/components/FAQSection';
import LocalBusinessSchema from '@/components/LocalBusinessSchema';
import servicesRaw from '@data/services.json';
import boroughsRaw from '@data/boroughs.json';
import brandsRaw from '@data/brands.json';
import generalFAQsRaw from '@data/faqs.json';
import businessRaw from '@data/business.json';
import { getServices, getBoroughs, getBrands, getFAQs, getBusiness } from '@/lib/db';

export default async function Home() {
  const [
    servicesDb,
    boroughsDb,
    brandsDb,
    generalFAQsDb,
    businessDb
  ] = await Promise.all([
    getServices(),
    getBoroughs(),
    getBrands(),
    getFAQs(),
    getBusiness(),
  ]);

  const services = servicesDb.length > 0 ? servicesDb : servicesRaw;
  const boroughs = boroughsDb.length > 0 ? boroughsDb : boroughsRaw;
  const brands = brandsDb.length > 0 ? brandsDb : brandsRaw;
  const generalFAQs = generalFAQsDb.length > 0 ? generalFAQsDb : generalFAQsRaw;
  const business = businessDb || businessRaw;

  // Map icons dynamically - white text for use over photo thumbnails
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Refrigerator':
        return <Layers className="w-5 h-5 text-white" />;
      case 'Washer':
        return <Wind className="w-5 h-5 text-white" />;
      case 'Dryer':
        return <Wind className="w-5 h-5 text-white" />;
      case 'Dishwasher':
        return <Sparkles className="w-5 h-5 text-white" />;
      case 'Oven':
        return <Flame className="w-5 h-5 text-white" />;
      default:
        return <Wrench className="w-5 h-5 text-white" />;
    }
  };

  return (
    <>
      {/* Schema Integration */}
      <LocalBusinessSchema
        url="/"
        title="Emergency Appliance Repair NYC | Same Day Repair 24/7"
        description="Fast 24/7 emergency appliance repair in NYC. Same day repairs for refrigerators, washers, dryers, ovens, and dishwashers in Manhattan, Brooklyn, Queens, Bronx, and Staten Island. Call now!"
        faqs={generalFAQs}
      />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-brand-navy text-white py-12 lg:py-20 overflow-hidden">
        {/* Background Decorative Blobs */}
        <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-primary-600/15 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Text */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 bg-green-200/20 border border-green-500/30 px-3.5 py-1.5 rounded-full text-green-400 font-bold text-xs uppercase tracking-wider animate-pulse">
                <ShieldAlert className="w-4 h-4" />
                24/7 Emergency Dispatch Active
              </div>
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight">
                Emergency Appliance Repair <span className="text-red-500">New York City</span>
              </h1>
              
              <p className="text-base sm:text-lg text-slate-300 max-w-xl">
                Refrigerator warm? Washer overflowing? Don&apos;t panic. Our certified local technicians provide <strong className="font-bold text-white">same-day diagnostics and repairs</strong> across all 5 boroughs. 
              </p>

              {/* USP List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2 text-sm">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>$79 Diagnostics Waived with Repair</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>1-Year Parts & Labor Warranty</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>No Weekend/Evening Surcharges</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>100% Licensed & Insured Techs</span>
                </div>
              </div>

              {/* Call Out Section */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a
                  href={`tel:${business.phoneLink}`}
                  className="inline-flex items-center justify-center gap-2.5 bg-emergency-600 hover:bg-emergency-700 text-white font-extrabold px-5 py-3.5 sm:px-8 sm:py-4 rounded-xl text-base sm:text-lg transition duration-200 shadow-lg group hover-float shrink-0"
                >
                  <PhoneCall className="w-4.5 h-4.5 animate-bounce group-hover:scale-110 shrink-0" />
                  <span>Call {business.phone}</span>
                </a>
                <div className="flex items-center gap-3 justify-center sm:justify-start">
                  <div className="flex -space-x-2">
                    <span className="w-8 h-8 rounded-full bg-slate-700 border-2 border-slate-900 flex items-center justify-center text-xs font-bold">M</span>
                    <span className="w-8 h-8 rounded-full bg-slate-600 border-2 border-slate-900 flex items-center justify-center text-xs font-bold">B</span>
                    <span className="w-8 h-8 rounded-full bg-slate-500 border-2 border-slate-900 flex items-center justify-center text-xs font-bold">Q</span>
                  </div>
                  <div className="text-xs text-slate-400 text-left">
                    <span className="text-white font-semibold block">Average response: 45 mins</span>
                    Local dispatch centers near you
                  </div>
                </div>
              </div>
            </div>

            {/* Hero Form */}
            <div className="lg:col-span-5 w-full">
              <LeadForm />
            </div>

          </div>
        </div>
      </section>

      {/* Trust Ribbon */}
      <section className="bg-slate-50 border-b border-slate-100 py-6">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-around items-center gap-6 text-slate-400 text-sm font-semibold">
          <span className="flex items-center gap-1.5"><Award className="w-5 h-5 text-accent-500" /> EPA Certified Technicians</span>
          <span className="flex items-center gap-1.5"><ShieldCheck className="w-5 h-5 text-accent-500" /> Fully Bonded & Insured</span>
          <span className="flex items-center gap-1.5"><Clock className="w-5 h-5 text-accent-500" /> 24/7 Availability</span>
          <span className="flex items-center gap-1.5"><Star className="w-5 h-5 text-accent-500" /> 4.9/5 Google Business Rating</span>
        </div>
      </section>

      {/* Core Services Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Our Emergency Appliance Repair Services
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-slate-500 text-base sm:text-lg">
            We specialize in immediate diagnostic assessments and same-day restorations for all primary household appliances.
          </p>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {services.map((svc) => (
              <Link
                key={svc.slug}
                href={`/services/${svc.slug}`}
                className="group bg-white rounded-2xl border border-slate-100 hover:border-primary-200 hover:shadow-xl transition-all duration-200 text-left flex flex-col overflow-hidden"
              >
                {/* Service photo thumbnail */}
                {(svc as { image?: string }).image ? (
                  <div className="relative h-40 overflow-hidden">
                    <Image
                      src={(svc as { image?: string }).image!}
                      alt={svc.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                    <div className="absolute bottom-2 left-2">
                      <div className="w-9 h-9 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center">
                        {getIcon(svc.iconName)}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="h-40 bg-slate-50 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-xl bg-primary-50 group-hover:bg-primary-100 flex items-center justify-center transition-colors">
                      {getIcon(svc.iconName)}
                    </div>
                  </div>
                )}
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-bold text-slate-950 text-base group-hover:text-primary-700 transition">
                    {svc.name}
                  </h3>
                  <p className="text-slate-500 text-xs mt-2 leading-relaxed line-clamp-3 flex-1">
                    {svc.description}
                  </p>
                  <div className="mt-4 flex items-center gap-1 text-primary-600 text-xs font-bold group-hover:gap-2 transition-all">
                    <span>View Details</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Geographic Coverage map section */}
      <section className="py-16 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Map Text */}
            <div className="space-y-6 text-left">
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                Serving All 5 Boroughs of New York City
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Appliance failures happen at the worst times. That is why we station certified dispatch technicians locally in every NYC borough. By minimizing travel time, we can arrive at your doorstep in under 2 hours, bypassing standard city gridlock.
              </p>
              
              <div className="space-y-3.5">
                {boroughs.map((boro) => (
                  <div key={boro.slug} className="flex gap-3 items-center p-3 bg-white rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition">
                    {/* Borough thumbnail */}
                    {(boro as { image?: string }).image ? (
                      <div className="relative w-16 h-14 rounded-lg overflow-hidden shrink-0">
                        <Image
                          src={(boro as { image?: string }).image!}
                          alt={boro.name}
                          fill
                          className="object-cover"
                          sizes="64px"
                        />
                      </div>
                    ) : (
                      <div className="w-16 h-14 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5 text-slate-400" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-slate-950 flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-emergency-600 shrink-0" />
                        {boro.name} Division
                      </h4>
                      <p className="text-xs text-slate-400 mt-0.5 truncate">
                        Lead Tech: {boro.localTechName}
                      </p>
                    </div>
                    <Link
                      href={`/boroughs/${boro.slug}`}
                      className="text-xs font-bold text-primary-600 hover:text-primary-800 flex items-center gap-0.5 shrink-0"
                    >
                      Areas <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* Why Choose Us Visual cards */}
            <div className="space-y-6 bg-white p-8 rounded-2xl border border-slate-100 shadow-lg text-left">
              <h3 className="text-2xl font-bold text-slate-900">Why NYC Chooses Us</h3>
              <p className="text-sm text-slate-500">
                We design our local service loop to be stress-free, fast, and entirely transparent.
              </p>

              <div className="space-y-6 pt-4">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <Clock className="w-5.5 h-5.5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900">24/7 Emergency Dispatch</h5>
                    <p className="text-sm text-slate-500 mt-1">
                      Our dispatch coordinators are awake and answering emergency calls 24 hours a day, 7 days a week.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5.5 h-5.5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900">100% Genuine OEM Parts</h5>
                    <p className="text-sm text-slate-500 mt-1">
                      We never use generic or counterfeit replacement parts. Everything we install comes directly from the manufacturer with a 1-year guarantee.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                    <Award className="w-5.5 h-5.5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900">Upfront Flat-Rate Pricing</h5>
                    <p className="text-sm text-slate-500 mt-1">
                      No hidden fees, travel surcharges, or hourly surprises. You get a written, flat-rate quote before any repair work begins.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Brand Coverage Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-extrabold text-slate-900 uppercase tracking-wider">
            Major Brands We Service
          </h2>
          <p className="mt-2 text-slate-500 text-sm">
            Our technicians are certified to handle diagnostic workflows for both domestic and luxury appliance suites.
          </p>

          <div className="mt-10 grid grid-cols-2 md:grid-cols-6 gap-4">
            {brands.map((br) => (
              <Link
                key={br.slug}
                href={`/brands/${br.slug}`}
                className="flex flex-col items-center justify-center p-6 bg-slate-50 hover:bg-white rounded-xl border border-slate-100 hover:border-primary-100 hover:shadow-md transition duration-200"
              >
                <span className="font-black text-slate-700 text-lg tracking-wider group-hover:text-primary-600">
                  {br.name.toUpperCase()}
                </span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">
                  Repair Techs
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Review Section */}
      <section className="py-16 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            5-Star Reviews From NYC Locals
          </h2>
          <p className="mt-3 text-slate-500 text-sm max-w-lg mx-auto">
            Read real feedback from neighbors in Manhattan, Brooklyn, Queens, and the Bronx who trusted us with their emergency repairs.
          </p>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {/* Review 1 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm relative space-y-4">
              <div className="flex gap-1 text-amber-500">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-500" />)}
              </div>
              <p className="text-slate-600 text-sm leading-relaxed italic">
                “Our Samsung French Door refrigerator stopped cooling on a Friday evening. I called three places, and they were the only ones who actually picked up and sent someone out. The tech, Sergey, arrived by 9:00 PM, had the replacement starter relay in his truck, and saved $300 worth of groceries! Unbelievable service.”
              </p>
              <div className="flex items-center gap-3 border-t border-slate-50 pt-4">
                <div className="w-9 h-9 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold text-sm">
                  EH
                </div>
                <div>
                  <h5 className="font-bold text-slate-900 text-sm">Elizabeth H.</h5>
                  <span className="text-xs text-slate-400">Astoria, Queens</span>
                </div>
              </div>
            </div>

            {/* Review 2 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm relative space-y-4">
              <div className="flex gap-1 text-amber-500">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-500" />)}
              </div>
              <p className="text-slate-600 text-sm leading-relaxed italic">
                “My washing machine started violently shaking and backing up dirty water onto our bathroom floor. Andre arrived within 2 hours, cleared a bobby pin clog from the drain filter, and checked the pump. Super polite, fast, and very reasonably priced. Highly recommend!”
              </p>
              <div className="flex items-center gap-3 border-t border-slate-50 pt-4">
                <div className="w-9 h-9 rounded-full bg-emergency-100 text-emergency-700 flex items-center justify-center font-bold text-sm">
                  TL
                </div>
                <div>
                  <h5 className="font-bold text-slate-900 text-sm">Thomas L.</h5>
                  <span className="text-xs text-slate-400">Park Slope, Brooklyn</span>
                </div>
              </div>
            </div>

            {/* Review 3 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm relative space-y-4">
              <div className="flex gap-1 text-amber-500">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-500" />)}
              </div>
              <p className="text-slate-600 text-sm leading-relaxed italic">
                “Our GE Monogram oven wouldn’t ignite on Thanksgiving eve. I was in a complete panic. David came out within an hour of my call, diagnosed a broken gas igniter, replaced it, and calibrated the oven temperature. He literally saved our family holiday. Pricing was transparent too.”
              </p>
              <div className="flex items-center gap-3 border-t border-slate-50 pt-4">
                <div className="w-9 h-9 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center font-bold text-sm">
                  RD
                </div>
                <div>
                  <h5 className="font-bold text-slate-900 text-sm">Rachel D.</h5>
                  <span className="text-xs text-slate-400">Midtown, Manhattan</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="py-16 md:py-24 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-slate-500 text-sm max-w-md mx-auto">
              Get immediate answers to common questions about our emergency response times, fees, and repair warranties.
            </p>
          </div>

          <FAQSection faqs={generalFAQs} />
        </div>
      </section>

      {/* Call to Action Banner bottom */}
      <section className="bg-gradient-to-r from-emergency-600 to-emergency-700 text-white py-12 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:16px_16px] opacity-30" />
        <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black">
            Need Appliance Repair Service Right Now?
          </h2>
          <p className="text-red-100 text-sm sm:text-base max-w-lg mx-auto">
            Our operators are on standby. Call now to secure your same-day diagnostic visit.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
            <a
              href={`tel:${business.phoneLink}`}
              className="bg-white hover:bg-slate-50 text-emergency-600 font-extrabold px-8 py-3.5 rounded-xl shadow-lg transition text-base sm:text-lg flex items-center justify-center gap-2 group cursor-pointer"
            >
              <PhoneCall className="w-5 h-5 text-emergency-600 animate-bounce group-hover:scale-110" />
              <span>{business.phone}</span>
            </a>
            <Link
              href="/blog"
              className="border border-white hover:bg-white/10 text-white font-bold px-8 py-3.5 rounded-xl transition text-base flex items-center justify-center"
            >
              Learn More Tips
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
