'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Phone, Wrench, ChevronDown, MapPin, Award } from 'lucide-react';
import businessRaw from '@data/business.json';
import servicesRaw from '@data/services.json';
import boroughsRaw from '@data/boroughs.json';
import brandsRaw from '@data/brands.json';
import { ServiceData, BoroughData, BrandData, BusinessSettings } from '@/types';

interface HeaderProps {
  services?: ServiceData[];
  boroughs?: BoroughData[];
  brands?: BrandData[];
  business?: BusinessSettings;
}

export default function Header({
  services: servicesProp,
  boroughs: boroughsProp,
  brands: brandsProp,
  business: businessProp,
}: HeaderProps = {}) {
  const services = servicesProp || (servicesRaw as ServiceData[]);
  const boroughs = boroughsProp || (boroughsRaw as BoroughData[]);
  const brands = brandsProp || (brandsRaw as BrandData[]);
  const business = businessProp || (businessRaw as BusinessSettings);

  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top emergency trust strip */}
      <div className="bg-brand-navy text-white text-[11px] sm:text-xs py-2 px-4 w-full">
        <div className="max-w-7xl mx-auto flex items-center justify-center sm:justify-between text-center sm:text-left">
          
          {/* Mobile View: Single Centered Line */}
          <div className="flex items-center gap-2 sm:hidden font-extrabold justify-center text-center relative">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>Technicians Available in NYC | Call 24/7</span>
          </div>

          {/* Desktop/Tablet View: Full Trust Indicators */}
          <div className="hidden sm:flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="flex items-center gap-1 font-medium">
              <Award className="w-3.5 h-3.5 text-accent-500 shrink-0" />
              Licensed & Insured Local Professionals
            </span>
            <span className="flex items-center gap-1 font-medium">
              <MapPin className="w-3.5 h-3.5 text-accent-500 shrink-0" />
              Serving All 5 NYC Boroughs
            </span>
          </div>
          
          <span className="hidden sm:inline font-semibold text-accent-500 animate-pulse">
            ★ Same Day Service Guaranteed | Call 24/7
          </span>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-white py-4 border-b border-slate-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-emergency-600 flex items-center justify-center text-white shadow-md group-hover:bg-emergency-700 transition">
              <Wrench className="w-5 h-5" />
            </div>
            <div>
              <span className="text-lg font-black tracking-tight text-slate-900 block leading-none">
                {business.name.split(' ').slice(0, 2).join(' ').toUpperCase()}
              </span>
              <span className="text-xs font-bold tracking-widest text-emergency-600 block">
                {business.name.split(' ').slice(2).join(' ').toUpperCase()}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link href="/" className="text-sm font-semibold text-slate-700 hover:text-emergency-600 transition">
              Home
            </Link>

            {/* Services Dropdown */}
            <div className="relative group/menu">
              <button className="flex items-center gap-1 text-sm font-semibold text-slate-700 hover:text-emergency-600 transition py-2 cursor-pointer">
                Services
                <ChevronDown className="w-4 h-4 text-slate-400 group-hover/menu:rotate-180 transition-transform duration-250" />
              </button>
              <div className="absolute top-full left-0 w-60 mt-1 bg-white border border-slate-100 rounded-xl shadow-xl py-2 opacity-0 invisible group-hover/menu:opacity-100 group-hover/menu:visible transition-all duration-200">
                {services.map((svc) => (
                  <Link
                    key={svc.slug}
                    href={`/services/${svc.slug}`}
                    className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-emergency-600"
                  >
                    {svc.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Boroughs Dropdown */}
            <div className="relative group/menu">
              <button className="flex items-center gap-1 text-sm font-semibold text-slate-700 hover:text-emergency-600 transition py-2 cursor-pointer">
                Boroughs
                <ChevronDown className="w-4 h-4 text-slate-400 group-hover/menu:rotate-180 transition-transform duration-250" />
              </button>
              <div className="absolute top-full left-0 w-48 mt-1 bg-white border border-slate-100 rounded-xl shadow-xl py-2 opacity-0 invisible group-hover/menu:opacity-100 group-hover/menu:visible transition-all duration-200">
                {boroughs.map((boro) => (
                  <Link
                    key={boro.slug}
                    href={`/boroughs/${boro.slug}`}
                    className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-emergency-600"
                  >
                    {boro.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Brands Dropdown */}
            <div className="relative group/menu">
              <button className="flex items-center gap-1 text-sm font-semibold text-slate-700 hover:text-emergency-600 transition py-2 cursor-pointer">
                Brands
                <ChevronDown className="w-4 h-4 text-slate-400 group-hover/menu:rotate-180 transition-transform duration-250" />
              </button>
              <div className="absolute top-full left-0 w-96 mt-1 bg-white border border-slate-100 rounded-xl shadow-xl p-3 opacity-0 invisible group-hover/menu:opacity-100 group-hover/menu:visible transition-all duration-200 grid grid-cols-2 gap-x-2 gap-y-0.5">
                {brands.map((br) => (
                  <Link
                    key={br.slug}
                    href={`/brands/${br.slug}`}
                    className="block px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-emergency-600 rounded-md"
                  >
                    {br.name}
                  </Link>
                ))}
              </div>
            </div>

            <Link href="/blog" className="text-sm font-semibold text-slate-700 hover:text-emergency-600 transition">
              Blog
            </Link>
          </nav>

          {/* Call CTA Button */}
          <div className="hidden sm:flex items-center gap-4">
            <a
              href={`tel:${business.phoneLink}`}
              className="flex items-center gap-2 bg-emergency-600 hover:bg-emergency-700 text-white font-bold px-5 py-2.5 rounded-xl shadow-md hover:shadow-lg transition duration-200 group hover-float"
            >
              <Phone className="w-4 h-4 text-white animate-bounce group-hover:scale-110" />
              <span>Call 24/7: {business.phone}</span>
            </a>
          </div>

          {/* Mobile hamburger menu */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-xl text-slate-700 hover:text-emergency-600 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emergency-500 cursor-pointer"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-200 shadow-2xl z-40 p-5 space-y-4 animate-fade-in">
          <nav className="flex flex-col gap-3 font-semibold text-slate-800">
            <Link href="/" onClick={() => setIsOpen(false)} className="hover:text-emergency-600 py-1 border-b border-slate-50">Home</Link>
            
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1">Services</span>
              <div className="grid grid-cols-2 gap-2 pl-2 text-sm">
                {services.map((svc) => (
                  <Link
                    key={svc.slug}
                    href={`/services/${svc.slug}`}
                    onClick={() => setIsOpen(false)}
                    className="hover:text-emergency-600 py-1"
                  >
                    {svc.name}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1">Boroughs</span>
              <div className="grid grid-cols-2 gap-2 pl-2 text-sm">
                {boroughs.map((boro) => (
                  <Link
                    key={boro.slug}
                    href={`/boroughs/${boro.slug}`}
                    onClick={() => setIsOpen(false)}
                    className="hover:text-emergency-600 py-1"
                  >
                    {boro.name}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1">Brands</span>
              <div className="grid grid-cols-3 gap-1 pl-2 text-[13px]">
                {brands.map((br) => (
                  <Link
                    key={br.slug}
                    href={`/brands/${br.slug}`}
                    onClick={() => setIsOpen(false)}
                    className="hover:text-emergency-600 py-0.5"
                  >
                    {br.name}
                  </Link>
                ))}
              </div>
            </div>

            <Link href="/blog" onClick={() => setIsOpen(false)} className="hover:text-emergency-600 py-1 border-t border-slate-50 mt-1">Blog</Link>
          </nav>

          <div className="pt-2">
            <a
              href={`tel:${business.phoneLink}`}
              className="flex items-center justify-center gap-2 bg-emergency-600 hover:bg-emergency-700 text-white font-bold py-3 rounded-xl shadow-md transition text-center"
            >
              <Phone className="w-5 h-5 animate-bounce" />
              <span>Call 24/7: {business.phone}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  </>
  );
}
export type { Header };
