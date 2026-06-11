'use client';

import { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import AdminShell from '@/components/AdminShell';
import { apiFetch } from '@/lib/adminAuth';

interface BusinessData {
  name: string;
  phone: string;
  phoneLink: string;
  email: string;
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  postalCode: string;
  priceRange: string;
  latitude: string;
  longitude: string;
}

function Toast({ message, type }: { message: string; type: 'success' | 'error' }) {
  return (
    <div className={`fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl text-white text-sm font-semibold shadow-xl ${type === 'success' ? 'bg-emerald-600' : 'bg-red-600'}`}>
      {message}
    </div>
  );
}

const fields: { key: keyof BusinessData; label: string; placeholder: string }[] = [
  { key: 'name', label: 'Business Name', placeholder: 'NYC Appliance Repair Experts' },
  { key: 'phone', label: 'Display Phone Number', placeholder: '(212) 555-0199' },
  { key: 'phoneLink', label: 'Phone Link (E.164)', placeholder: '+12125550199' },
  { key: 'email', label: 'Contact Email', placeholder: 'support@nycappliances.com' },
  { key: 'streetAddress', label: 'Street Address', placeholder: '123 W 57th St' },
  { key: 'addressLocality', label: 'City', placeholder: 'New York' },
  { key: 'addressRegion', label: 'State', placeholder: 'NY' },
  { key: 'postalCode', label: 'ZIP Code', placeholder: '10019' },
  { key: 'priceRange', label: 'Price Range (Schema)', placeholder: '$$' },
  { key: 'latitude', label: 'Latitude', placeholder: '40.7580' },
  { key: 'longitude', label: 'Longitude', placeholder: '-73.9855' },
];

export default function AdminBusinessPage() {
  const [data, setData] = useState<BusinessData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    apiFetch<{ data: BusinessData }>('/api/admin/business')
      .then(res => setData(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    if (!data) return;
    setSaving(true);
    try {
      await apiFetch('/api/admin/business', { method: 'PUT', body: JSON.stringify(data) });
      showToast('Business info saved!', 'success');
    } catch {
      showToast('Failed to save', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminShell title="Business Info">
      {toast && <Toast {...toast} />}
      <div className="max-w-2xl space-y-6">
        <div>
          <h2 className="text-xl font-black text-white">Business Information</h2>
          <p className="text-slate-500 text-sm mt-1">Update the business details used across the website and schema markup.</p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-32"><div className="w-6 h-6 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" /></div>
        ) : data ? (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5">
            {fields.map((f) => (
              <div key={f.key}>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">{f.label}</label>
                <input
                  value={data[f.key] || ''}
                  onChange={e => setData(d => d ? { ...d, [f.key]: e.target.value } : d)}
                  placeholder={f.placeholder}
                  className="w-full px-3.5 py-2.5 bg-slate-800 border border-slate-700 text-white rounded-xl text-sm placeholder-slate-600 focus:outline-none focus:border-emerald-500 transition"
                />
              </div>
            ))}

            <div className="pt-2">
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white px-6 py-3 rounded-xl text-sm font-bold transition shadow-lg shadow-emerald-600/20"
              >
                {saving ? <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                {saving ? 'Saving...' : 'Save Business Info'}
              </button>
            </div>
          </div>
        ) : (
          <p className="text-slate-500">Could not load business data.</p>
        )}
      </div>
    </AdminShell>
  );
}
