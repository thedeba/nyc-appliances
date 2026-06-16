import React from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, Wrench, Shield, CheckCircle } from 'lucide-react';
import servicesRaw from '@data/services.json';
import boroughsRaw from '@data/boroughs.json';
import brandsRaw from '@data/brands.json';
import businessRaw from '@data/business.json';
import { ServiceData, BoroughData, BrandData, BusinessSettings } from '@/types';

interface FooterProps {
  services?: ServiceData[];
  boroughs?: BoroughData[];
  brands?: BrandData[];
  business?: BusinessSettings;
}

export default function Footer({
  services: servicesProp,
  boroughs: boroughsProp,
  brands: brandsProp,
  business: businessProp,
}: FooterProps = {}) {
  const services = servicesProp || (servicesRaw as ServiceData[]);
  const boroughs = boroughsProp || (boroughsRaw as BoroughData[]);
  const brands = brandsProp || (brandsRaw as BrandData[]);
  const business = businessProp || (businessRaw as BusinessSettings);
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 pt-16 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top footer row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Column 1: NAP & About */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-lg bg-emergency-600 flex items-center justify-center text-white shadow-md">
                <Wrench className="w-4.5 h-4.5" />
              </div>
              <div>
                <span className="text-md font-black tracking-tight text-white block leading-none">
                  {business.name.split(' ').slice(0, 2).join(' ').toUpperCase()}
                </span>
                <span className="text-[10px] font-bold tracking-widest text-emergency-500 block">
                  {business.name.split(' ').slice(2).join(' ').toUpperCase()}
                </span>
              </div>
            </Link>
            <p className="text-sm text-slate-400">
              NYC{"'"}s premier 24/7 fast-response appliance repair dispatch network. Dedicated to restoring comfort, safety, and functionality to your home.
            </p>
            <div className="space-y-2.5 text-sm pt-2">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emergency-500 shrink-0 mt-0.5" />
                <span>{business.streetAddress},<br />{business.addressLocality}, {business.addressRegion} {business.postalCode}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emergency-500 shrink-0" />
                <a href={`tel:${business.phoneLink}`} className="hover:text-white font-semibold">{business.phone}</a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-emergency-500 shrink-0" />
                <a href={`mailto:${business.email}`} className="hover:text-white">{business.email}</a>
              </div>
            </div>
          </div>

          {/* Column 2: Service Links */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4 flex items-center gap-1.5">
              <span className="w-1 h-3.5 bg-emergency-600 rounded-full inline-block" />
              Services We Offer
            </h4>
            <ul className="space-y-2.5 text-sm">
              {services.map((svc) => (
                <li key={svc.slug}>
                  <Link href={`/services/${svc.slug}`} className="hover:text-white transition-colors duration-150">
                    {svc.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Borough Coverage */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4 flex items-center gap-1.5">
              <span className="w-1 h-3.5 bg-emergency-600 rounded-full inline-block" />
              Borough Service Areas
            </h4>
            <ul className="space-y-2.5 text-sm">
              {boroughs.map((boro) => (
                <li key={boro.slug}>
                  <Link href={`/boroughs/${boro.slug}`} className="hover:text-white transition-colors duration-150">
                    {boro.name} Technicians
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Brand Repairs */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4 flex items-center gap-1.5">
              <span className="w-1 h-3.5 bg-emergency-600 rounded-full inline-block" />
              Brand Specializations
            </h4>
            <div className="grid grid-cols-2 gap-x-2 gap-y-2.5 text-sm">
              {brands.map((br) => (
                <Link key={br.slug} href={`/brands/${br.slug}`} className="hover:text-white transition-colors duration-150">
                  {br.name}
                </Link>
              ))}
            </div>
            <div className="mt-5 p-3 rounded-xl bg-slate-800/50 border border-slate-700/50 text-xs flex gap-2">
              <Shield className="w-8 h-8 text-accent-500 shrink-0" />
              <p className="text-slate-400">
                All repairs are backed by our <strong>1-year parts warranty</strong>.
              </p>
            </div>
          </div>

        </div>

        {/* Zip Codes & Local SEO Targeting Strip */}
        <div className="border-t border-slate-800 py-8 text-xs text-slate-500">
          <h5 className="font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
            NYC Service Zip Codes (Same Day Repair Dispatched Instantly):
          </h5>
          <div className="flex flex-wrap gap-x-2 gap-y-1 justify-between max-w-full">
            {boroughs.map((boro) => (
              <div key={boro.slug} className="mb-2">
                <strong className="text-slate-400">{boro.name}: </strong>
                <span>{boro.zipCodes.join(', ')}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom copyright/legal row */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 space-y-4 md:space-y-0">
          <p>
            © {new Date().getFullYear()} Emergency Appliance Repair NYC. All Rights Reserved.
          </p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:underline">Privacy Policy</Link>
            <Link href="/terms" className="hover:underline">Terms of Service</Link>
            <Link href="/blog" className="hover:underline">Resource Center</Link>
          </div>
          <p className="max-w-md text-center md:text-right text-[10px] leading-relaxed">
            Disclaimer: Emergency Appliance Repair NYC is an independent contractor matching network. All licensed technician services and emergency repairs are performed by independent, fully vetted local contractors.
          </p>
        </div>

      </div>
    </footer>
  );
}
export type { Footer };
