'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Refrigerator, MapPin, Tag, BookOpen, HelpCircle, Settings,
  TrendingUp, ChevronRight, Activity, Globe
} from 'lucide-react';
import AdminShell from '@/components/AdminShell';
import { apiFetch } from '@/lib/adminAuth';

interface Stats {
  services: number;
  boroughs: number;
  brands: number;
  blog: number;
  faqs: number;
}

const statCards = [
  { key: 'services', label: 'Services', href: '/admin/services', icon: Refrigerator, color: 'emerald' },
  { key: 'boroughs', label: 'Boroughs', href: '/admin/boroughs', icon: MapPin, color: 'blue' },
  { key: 'brands', label: 'Brands', href: '/admin/brands', icon: Tag, color: 'violet' },
  { key: 'blog', label: 'Blog Posts', href: '/admin/blog', icon: BookOpen, color: 'orange' },
  { key: 'faqs', label: 'FAQ Items', href: '/admin/faqs', icon: HelpCircle, color: 'pink' },
];

const colorMap: Record<string, string> = {
  emerald: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
  blue: 'bg-blue-500/15 text-blue-400 border-blue-500/20',
  violet: 'bg-violet-500/15 text-violet-400 border-violet-500/20',
  orange: 'bg-orange-500/15 text-orange-400 border-orange-500/20',
  pink: 'bg-pink-500/15 text-pink-400 border-pink-500/20',
};

const iconBg: Record<string, string> = {
  emerald: 'bg-emerald-500 shadow-emerald-500/30',
  blue: 'bg-blue-500 shadow-blue-500/30',
  violet: 'bg-violet-500 shadow-violet-500/30',
  orange: 'bg-orange-500 shadow-orange-500/30',
  pink: 'bg-pink-500 shadow-pink-500/30',
};

interface ApiResponse {
  data: unknown[];
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({ services: 0, boroughs: 0, brands: 0, blog: 0, faqs: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [services, boroughs, brands, blog, faqs] = await Promise.all([
          apiFetch<ApiResponse>('/api/admin/services'),
          apiFetch<ApiResponse>('/api/admin/boroughs'),
          apiFetch<ApiResponse>('/api/admin/brands'),
          apiFetch<ApiResponse>('/api/admin/blog'),
          apiFetch<ApiResponse>('/api/admin/faqs'),
        ]);
        setStats({
          services: services.data.length,
          boroughs: boroughs.data.length,
          brands: brands.data.length,
          blog: blog.data.length,
          faqs: faqs.data.length,
        });
      } catch {
        // auth guard will redirect if needed
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const quickLinks = [
    { label: 'Business Settings', href: '/admin/business', icon: Settings, desc: 'Update phone, address, hours' },
    { label: 'Change Password', href: '/admin/settings', icon: Activity, desc: 'Update admin login password' },
    { label: 'View Website', href: '/', icon: Globe, desc: 'Open the live public website', target: '_blank' },
  ];

  return (
    <AdminShell title="Dashboard">
      <div className="space-y-8">
        {/* Welcome header */}
        <div>
          <h2 className="text-2xl font-black text-white">Welcome back, Admin 👋</h2>
          <p className="text-slate-500 text-sm mt-1">Manage your NYC Appliances website content from here.</p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {statCards.map((card) => (
            <Link
              key={card.key}
              href={card.href}
              className={`group p-5 bg-slate-900 border rounded-2xl hover:scale-[1.02] transition-all duration-200 ${colorMap[card.color]}`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-lg mb-4 ${iconBg[card.color]}`}>
                <card.icon className="w-5 h-5 text-white" />
              </div>
              <div className="text-3xl font-black text-white">
                {loading ? <div className="w-8 h-8 bg-slate-700 rounded animate-pulse" /> : stats[card.key as keyof Stats]}
              </div>
              <div className="text-xs font-semibold mt-1 opacity-80">{card.label}</div>
            </Link>
          ))}
        </div>

        {/* Quick access */}
        <div>
          <h3 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Quick Actions</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                target={link.target as '_blank' | undefined}
                className="flex items-center gap-4 p-4 bg-slate-900 border border-slate-800 rounded-xl hover:border-slate-600 hover:bg-slate-800 transition group"
              >
                <div className="w-9 h-9 bg-slate-800 group-hover:bg-slate-700 rounded-xl flex items-center justify-center transition">
                  <link.icon className="w-4.5 h-4.5 text-slate-400 group-hover:text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-bold">{link.label}</p>
                  <p className="text-slate-500 text-xs">{link.desc}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-slate-400 shrink-0" />
              </Link>
            ))}
          </div>
        </div>

        {/* Content sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {statCards.map((card) => (
            <Link
              key={card.key}
              href={card.href}
              className="flex items-center justify-between p-5 bg-slate-900 border border-slate-800 rounded-xl hover:border-slate-600 transition group"
            >
              <div className="flex items-center gap-4">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shadow-md ${iconBg[card.color]}`}>
                  <card.icon className="w-4.5 h-4.5 text-white" />
                </div>
                <div>
                  <p className="text-white font-bold text-sm">{card.label}</p>
                  <p className="text-slate-500 text-xs">
                    {loading ? 'Loading...' : `${stats[card.key as keyof Stats]} entries`}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold opacity-0 group-hover:opacity-100 transition">
                <TrendingUp className="w-3.5 h-3.5" />
                Manage
                <ChevronRight className="w-3.5 h-3.5" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
