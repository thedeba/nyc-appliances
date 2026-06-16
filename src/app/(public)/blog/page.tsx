import React from 'react';
import Link from 'next/link';
import { ChevronRight, Calendar, Clock, Wrench, MapPin } from 'lucide-react';
import blogPostsRaw from '@data/blog.json';
import servicesRaw from '@data/services.json';
import boroughsRaw from '@data/boroughs.json';
import businessRaw from '@data/business.json';
import { BlogPost, ServiceData, BoroughData, BusinessSettings } from '@/types';
import { getBlogPosts, getServices, getBoroughs, getBusiness } from '@/lib/db';

export const metadata = {
  title: 'Appliance Repair Blog & Troubleshooting Guides | NYC Dispatch',
  description: 'Read expert appliance maintenance tips, DIY troubleshooting guides, and home safety recommendations from local New York City appliance repair technicians.',
  alternates: {
    canonical: '/blog',
  },
};

export default async function BlogIndex() {
  const [blogDb, servicesDb, boroughsDb, businessDb] = await Promise.all([
    getBlogPosts(),
    getServices(),
    getBoroughs(),
    getBusiness(),
  ]);

  const blogPosts = blogDb.length > 0 ? blogDb : (blogPostsRaw as BlogPost[]);
  const services = servicesDb.length > 0 ? servicesDb : (servicesRaw as ServiceData[]);
  const boroughs = boroughsDb.length > 0 ? boroughsDb : (boroughsRaw as BoroughData[]);
  const business = businessDb || (businessRaw as BusinessSettings);
  return (
    <>
      {/* Breadcrumb banner */}
      <div className="bg-slate-50 border-b border-slate-200/50 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-xs font-semibold text-slate-500 text-left">
          <div className="flex items-center gap-2">
            <Link href="/" className="hover:text-emergency-600">Home</Link>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <span className="text-slate-800 font-bold">Blog & Resources</span>
          </div>
        </div>
      </div>

      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
            
            {/* Main Blog Post Grid */}
            <div className="lg:col-span-8 space-y-10">
              <div>
                <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                  Appliance Care & Troubleshooting Guides
                </h1>
                <p className="mt-2 text-slate-500 text-sm sm:text-base">
                  Expert advice, safety precautions, and quick-diagnostics guides authored by our local New York City technical team.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {blogPosts.map((post) => (
                  <article
                    key={post.slug}
                    className="flex flex-col justify-between p-6 bg-slate-50 border border-slate-100 rounded-2xl hover:border-primary-200 hover:shadow-lg transition-all duration-200"
                  >
                    <div>
                      {/* Meta header */}
                      <div className="flex flex-wrap items-center gap-2.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-4">
                        <span className="bg-primary-50 text-primary-700 px-2.5 py-1 rounded-full">
                          {post.category}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {post.date}
                        </span>
                      </div>

                      <h2 className="font-extrabold text-slate-950 text-lg leading-snug hover:text-primary-700 transition">
                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                      </h2>

                      <p className="text-slate-500 text-xs mt-3 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>

                    {/* Bottom row metadata */}
                    <div className="border-t border-slate-200/50 pt-4 mt-6 flex justify-between items-center text-xs font-semibold text-slate-500">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {post.readTime}
                      </span>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="text-primary-600 hover:text-primary-800 flex items-center gap-0.5"
                      >
                        Read Article <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Sidebar Column */}
            <div className="lg:col-span-4 space-y-8">
              
              {/* Emergency Sidebar CTA */}
              <div className="bg-gradient-to-br from-emergency-600 to-emergency-700 text-white p-6 rounded-2xl shadow-xl space-y-4">
                <h4 className="font-black text-lg">Appliance Emergency?</h4>
                <p className="text-red-100 text-xs leading-relaxed">
                  Don&apos;t wait until it&apos;s too late. Food spoilage and water leaks get expensive fast. Contact us for instant dispatch.
                </p>
                <a
                  href={`tel:${business.phoneLink}`}
                  className="w-full bg-white hover:bg-slate-50 text-emergency-600 font-extrabold py-3.5 px-4 rounded-xl text-sm shadow-md transition flex items-center justify-center gap-2 group cursor-pointer"
                >
                  <Clock className="w-4 h-4 text-emergency-600" />
                  <span>Call 24/7: {business.phone}</span>
                </a>
              </div>

              {/* Sidebar: Core Services */}
              <div className="p-6 bg-slate-50 border border-slate-100 rounded-2xl space-y-4">
                <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wider flex items-center gap-2">
                  <Wrench className="w-4 h-4 text-emergency-600" />
                  Repair Services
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
                  Service Boroughs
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
