import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ChevronRight, Calendar, User, Clock, ArrowLeft, PhoneCall, ShieldCheck, MapPin, Wrench } from 'lucide-react';
import blogPostsRaw from '@data/blog.json';
import servicesRaw from '@data/services.json';
import boroughsRaw from '@data/boroughs.json';
import businessRaw from '@data/business.json';
import LeadForm from '@/components/LeadForm';
import { BlogPost, ServiceData, BoroughData, BusinessSettings } from '@/types';
import { getBlogPosts, getBlogPostBySlug, getServices, getBoroughs, getBusiness } from '@/lib/db';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  const list = posts.length > 0 ? posts : (blogPostsRaw as BlogPost[]);
  return list.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) {
    const fallbackPost = (blogPostsRaw as BlogPost[]).find((p) => p.slug === slug);
    if (!fallbackPost) return {};
    return {
      title: `${fallbackPost.title} | Appliance Repair NYC Blog`,
      description: fallbackPost.excerpt,
      alternates: {
        canonical: `/blog/${slug}`,
      },
    };
  }

  return {
    title: `${post.title} | Appliance Repair NYC Blog`,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${slug}`,
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;

  const [postDb, servicesDb, boroughsDb, businessDb] = await Promise.all([
    getBlogPostBySlug(slug),
    getServices(),
    getBoroughs(),
    getBusiness(),
  ]);

  let activePost = postDb;
  if (!activePost) {
    activePost = (blogPostsRaw as BlogPost[]).find((p) => p.slug === slug) || null;
  }

  if (!activePost) {
    notFound();
  }

  const post = activePost;
  const services = servicesDb.length > 0 ? servicesDb : (servicesRaw as ServiceData[]);
  const boroughs = boroughsDb.length > 0 ? boroughsDb : (boroughsRaw as BoroughData[]);
  const business = businessDb || (businessRaw as BusinessSettings);

  // Construct structured Article schema
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    'headline': post.title,
    'description': post.excerpt,
    'datePublished': new Date(post.date).toISOString().split('T')[0],
    'author': {
      '@type': 'Person',
      'name': post.author,
    },
    'publisher': {
      '@type': 'Organization',
      'name': 'Emergency Appliance Repair NYC',
      'logo': {
        '@type': 'ImageObject',
        'url': 'https://emergencyappliancerepairnyc.com/logo.png',
      }
    },
    'mainEntityOfPage': {
      '@type': 'WebPage',
      '@id': `https://emergencyappliancerepairnyc.com/blog/${slug}`,
    }
  };

  return (
    <>
      {/* Schema Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      {/* Breadcrumb banner */}
      <div className="bg-slate-50 border-b border-slate-200/50 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-xs font-semibold text-slate-500 text-left">
          <div className="flex items-center gap-2">
            <Link href="/" className="hover:text-emergency-600">Home</Link>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <Link href="/blog" className="hover:text-emergency-600">Blog</Link>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <span className="text-slate-800 font-bold truncate max-w-[200px] sm:max-w-none">{post.title}</span>
          </div>
        </div>
      </div>

      {/* Main Post Section */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
            
            {/* Column 1: Post body */}
            <div className="lg:col-span-8 space-y-6">
              
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-emergency-600 transition"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Blog Archive
              </Link>

              {/* Title & metadata */}
              <div className="space-y-4">
                <span className="inline-block bg-primary-50 text-primary-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  {post.category}
                </span>
                
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  {post.title}
                </h1>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-slate-400 border-y border-slate-100 py-3">
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-slate-400" />
                    By {post.author}
                  </span>
                  <span className="hidden sm:inline text-slate-200">|</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    {post.date}
                  </span>
                  <span className="hidden sm:inline text-slate-200">|</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    {post.readTime}
                  </span>
                </div>
              </div>

              {/* Blog body text */}
              <div
                className="prose prose-slate max-w-none text-slate-600 leading-relaxed text-sm sm:text-base space-y-4"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              {/* Safety warning callout */}
              <div className="p-6 bg-red-50/50 border border-red-100 rounded-2xl space-y-2 mt-8">
                <h4 className="font-extrabold text-red-950 flex items-center gap-2 text-sm sm:text-base">
                  <ShieldCheck className="w-5 h-5 text-red-600 shrink-0" />
                  Important Safety Notice
                </h4>
                <p className="text-xs sm:text-sm text-red-800 leading-relaxed">
                  Appliance components hold electrical charges and gas connections represent significant fire or carbon monoxide hazards. Never attempt to disassemble gas lines, heating units, or compressors yourself. If you are unsure, immediately shut off the breaker or gas valve and request professional service.
                </p>
              </div>

            </div>

            {/* Column 2: Lead Form & Sidebar links */}
            <div className="lg:col-span-4 space-y-8">
              
              {/* Lead Form card */}
              <LeadForm />

              {/* Emergency dispatch banner */}
              <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 space-y-4 text-center">
                <h4 className="font-bold text-base">Appliance Repair Dispatch</h4>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Get a local technician on the schedule. Waived diagnostics fee on successful repairs.
                </p>
                <a
                  href={`tel:${business.phoneLink}`}
                  className="w-full bg-emergency-600 hover:bg-emergency-700 text-white font-extrabold py-3 rounded-xl transition duration-150 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4 text-white animate-bounce shrink-0" />
                  <span>Call {business.phone}</span>
                </a>
              </div>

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

              {/* Sidebar: Borough Coverage */}
              <div className="p-6 bg-slate-50 border border-slate-100 rounded-2xl space-y-4">
                <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wider flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emergency-600" />
                  Coverage Areas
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
