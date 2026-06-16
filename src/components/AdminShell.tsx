'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard,
  Refrigerator,
  MapPin,
  Tag,
  BookOpen,
  HelpCircle,
  Settings,
  LogOut,
  Lock,
  Menu,
  ChevronRight,
  Wrench,
} from 'lucide-react';
import { isAuthenticated, clearToken } from '@/lib/adminAuth';

const navItems = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { href: '/admin/services', label: 'Services', icon: Refrigerator },
  { href: '/admin/boroughs', label: 'Boroughs', icon: MapPin },
  { href: '/admin/brands', label: 'Brands', icon: Tag },
  { href: '/admin/blog', label: 'Blog Posts', icon: BookOpen },
  { href: '/admin/faqs', label: 'FAQs', icon: HelpCircle },
  { href: '/admin/business', label: 'Business Info', icon: Settings },
  { href: '/admin/settings', label: 'Change Password', icon: Lock },
];

interface AdminShellProps {
  children: React.ReactNode;
  title?: string;
}

export default function AdminShell({ children, title }: AdminShellProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!isAuthenticated()) {
      router.replace('/admin/login');
    } else {
      Promise.resolve().then(() => {
        setReady(true);
      });
    }
  }, [router]);

  const handleLogout = () => {
    clearToken();
    router.replace('/admin/login');
  };

  if (!ready) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 flex">
      {/* Desktop sidebar */}
      <div className="hidden lg:flex lg:w-60 lg:flex-col lg:fixed lg:inset-y-0">
        <Sidebar pathname={pathname} setSidebarOpen={setSidebarOpen} handleLogout={handleLogout} />
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setSidebarOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-64 z-10">
            <Sidebar pathname={pathname} setSidebarOpen={setSidebarOpen} handleLogout={handleLogout} />
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 lg:ml-60 flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="bg-slate-900/80 border-b border-slate-800 px-4 sm:px-6 h-14 flex items-center gap-4 sticky top-0 z-30 backdrop-blur-sm">
          <button
            className="lg:hidden text-slate-400 hover:text-white"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="w-5 h-5" />
          </button>
          {title && (
            <h1 className="text-white font-bold text-base">{title}</h1>
          )}
          <button
            className="ml-auto lg:hidden text-slate-500 hover:text-white"
            onClick={handleLogout}
          >
            <LogOut className="w-4 h-4" />
          </button>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

interface SidebarProps {
  pathname: string;
  setSidebarOpen: (open: boolean) => void;
  handleLogout: () => void;
}

function Sidebar({ pathname, setSidebarOpen, handleLogout }: SidebarProps) {
  return (
    <aside className="flex flex-col h-full bg-slate-900 border-r border-slate-800">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-slate-800">
        <div className="w-9 h-9 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg">
          <Wrench className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="text-white font-black text-sm leading-tight">NYC Appliances</p>
          <p className="text-emerald-400 text-xs font-semibold">Admin Panel</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const active = item.exact ? pathname === item.href : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-150 ${
                active
                  ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/25'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <item.icon className="w-4.5 h-4.5 shrink-0" />
              <span>{item.label}</span>
              {active && <ChevronRight className="w-3.5 h-3.5 ml-auto text-emerald-400" />}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-slate-800 p-4 space-y-2">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-2.5 text-xs text-slate-500 hover:text-slate-300 transition px-2 py-1.5 rounded-lg hover:bg-slate-800"
        >
          <ChevronRight className="w-3 h-3" />
          View Live Website
        </Link>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-2.5 text-xs text-red-400 hover:text-red-300 transition px-2 py-1.5 rounded-lg hover:bg-red-500/10"
        >
          <LogOut className="w-3.5 h-3.5" />
          Log Out
        </button>
      </div>
    </aside>
  );
}
