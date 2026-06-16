'use client';

import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X, Save, AlertTriangle } from 'lucide-react';
import AdminShell from '@/components/AdminShell';
import { apiFetch } from '@/lib/adminAuth';

interface BrandData {
  slug: string;
  name: string;
  title: string;
  description: string;
  tagline: string;
  longDescription: string;
  commonIssues: string[];
  repairsOffered: string[];
  localExpertName: string;
}

const emptyBrand: BrandData = {
  slug: '', name: '', title: '', description: '', tagline: '',
  longDescription: '', commonIssues: [''], repairsOffered: [''], localExpertName: '',
};

function Toast({ message, type }: { message: string; type: 'success' | 'error' }) {
  return (
    <div className={`fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl text-white text-sm font-semibold shadow-xl ${type === 'success' ? 'bg-emerald-600' : 'bg-red-600'}`}>
      {message}
    </div>
  );
}

export default function AdminBrandsPage() {
  const [brands, setBrands] = useState<BrandData[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<'add' | 'edit' | null>(null);
  const [editTarget, setEditTarget] = useState<BrandData | null>(null);
  const [form, setForm] = useState<BrandData>(emptyBrand);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [deleteSlug, setDeleteSlug] = useState<string | null>(null);

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchData = async () => {
    try {
      const res = await apiFetch<{ data: BrandData[] }>('/api/admin/brands');
      setBrands(res.data);
    } catch { /* auth redirect */ } finally { setLoading(false); }
  };

  useEffect(() => {
    Promise.resolve().then(() => {
      fetchData();
    });
  }, []);

  const handleSave = async () => {
    if (!form.slug || !form.name) return showToast('Slug and Name are required', 'error');
    setSaving(true);
    try {
      if (modal === 'add') {
        const current = await apiFetch<{ data: BrandData[] }>('/api/admin/brands');
        await apiFetch('/api/admin/brands', { method: 'PUT', body: JSON.stringify([...current.data, form]) });
        showToast('Brand added!', 'success');
      } else {
        await apiFetch(`/api/admin/brands/${editTarget!.slug}`, { method: 'PUT', body: JSON.stringify(form) });
        showToast('Brand updated!', 'success');
      }
      setModal(null); setEditTarget(null);
      fetchData();
    } catch { showToast('Failed to save', 'error'); } finally { setSaving(false); }
  };

  const handleDelete = async (slug: string) => {
    try {
      await apiFetch(`/api/admin/brands/${slug}`, { method: 'DELETE' });
      showToast('Brand deleted', 'success');
      setDeleteSlug(null); fetchData();
    } catch { showToast('Delete failed', 'error'); }
  };

  const updateList = (field: 'commonIssues' | 'repairsOffered', idx: number, val: string) => {
    setForm(f => ({ ...f, [field]: f[field].map((v, i) => i === idx ? val : v) }));
  };

  return (
    <AdminShell title="Brands">
      {toast && <Toast {...toast} />}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-black text-white">Brands</h2>
            <p className="text-slate-500 text-sm">{brands.length} brands configured</p>
          </div>
          <button onClick={() => { setForm(emptyBrand); setModal('add'); }}
            className="flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white px-4 py-2.5 rounded-xl text-sm font-bold transition shadow-lg shadow-violet-600/20">
            <Plus className="w-4 h-4" /> Add Brand
          </button>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center h-32"><div className="w-6 h-6 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" /></div>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-800">
                  <th className="text-left px-5 py-3.5 text-slate-400 font-semibold text-xs uppercase">Brand</th>
                  <th className="text-left px-5 py-3.5 text-slate-400 font-semibold text-xs uppercase hidden md:table-cell">Expert</th>
                  <th className="text-left px-5 py-3.5 text-slate-400 font-semibold text-xs uppercase hidden lg:table-cell">Tagline</th>
                  <th className="px-5 py-3.5"></th>
                </tr>
              </thead>
              <tbody>
                {brands.map((brand, i) => (
                  <tr key={brand.slug} className={`border-b border-slate-800/50 hover:bg-slate-800/40 transition ${i === brands.length - 1 ? 'border-0' : ''}`}>
                    <td className="px-5 py-4">
                      <p className="text-white font-bold">{brand.name}</p>
                      <code className="text-slate-500 text-xs font-mono">{brand.slug}</code>
                    </td>
                    <td className="px-5 py-4 hidden md:table-cell">
                      <p className="text-slate-400 text-xs">{brand.localExpertName}</p>
                    </td>
                    <td className="px-5 py-4 hidden lg:table-cell">
                      <p className="text-slate-400 text-xs line-clamp-1">{brand.tagline}</p>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => { setEditTarget(brand); setForm({ ...brand }); setModal('edit'); }}
                          className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition"><Pencil className="w-3.5 h-3.5" /></button>
                        <button onClick={() => setDeleteSlug(brand.slug)}
                          className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Delete confirm */}
      {deleteSlug && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 max-w-sm w-full">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-red-500/15 rounded-xl flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-400" />
              </div>
              <h3 className="text-white font-bold">Delete Brand?</h3>
            </div>
            <p className="text-slate-400 text-sm mb-6">This will permanently delete <strong className="text-white">{deleteSlug}</strong> from brands.json.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteSlug(null)} className="flex-1 bg-slate-800 hover:bg-slate-700 text-white font-bold py-2.5 rounded-xl text-sm transition">Cancel</button>
              <button onClick={() => handleDelete(deleteSlug)} className="flex-1 bg-red-600 hover:bg-red-500 text-white font-bold py-2.5 rounded-xl text-sm transition">Delete</button>
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit Modal */}
      {modal && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-start justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-2xl my-6">
            <div className="flex items-center justify-between p-6 border-b border-slate-800">
              <h3 className="text-white font-bold text-lg">{modal === 'add' ? 'Add New Brand' : `Edit: ${editTarget?.name}`}</h3>
              <button onClick={() => { setModal(null); setEditTarget(null); }} className="text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
              {(['slug', 'name', 'title', 'tagline', 'localExpertName'] as const).map((field) => (
                <div key={field}>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">{field.replace(/([A-Z])/g, ' $1')}</label>
                  <input value={form[field]} onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
                    className="w-full px-3.5 py-2.5 bg-slate-800 border border-slate-700 text-white rounded-xl text-sm focus:outline-none focus:border-violet-500 transition" />
                </div>
              ))}
              {(['description', 'longDescription'] as const).map((field) => (
                <div key={field}>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">{field === 'description' ? 'Meta Description' : 'Long Description'}</label>
                  <textarea value={form[field]} onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))} rows={3}
                    className="w-full px-3.5 py-2.5 bg-slate-800 border border-slate-700 text-white rounded-xl text-sm focus:outline-none focus:border-violet-500 transition resize-none" />
                </div>
              ))}
              {(['commonIssues', 'repairsOffered'] as const).map((field) => (
                <div key={field}>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">{field === 'commonIssues' ? 'Common Issues' : 'Repairs Offered'}</label>
                  {form[field].map((item, idx) => (
                    <div key={idx} className="flex gap-2 mb-2">
                      <input value={item} onChange={e => updateList(field, idx, e.target.value)}
                        className="flex-1 px-3.5 py-2 bg-slate-800 border border-slate-700 text-white rounded-xl text-sm focus:outline-none focus:border-violet-500 transition" />
                      <button onClick={() => setForm(f => ({ ...f, [field]: f[field].filter((_, i) => i !== idx) }))}
                        className="p-2 text-slate-500 hover:text-red-400 transition"><X className="w-4 h-4" /></button>
                    </div>
                  ))}
                  <button onClick={() => setForm(f => ({ ...f, [field]: [...f[field], ''] }))}
                    className="text-violet-400 text-xs font-bold hover:text-violet-300 flex items-center gap-1 mt-1">
                    <Plus className="w-3.5 h-3.5" /> Add Item
                  </button>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-end gap-3 p-6 border-t border-slate-800">
              <button onClick={() => { setModal(null); setEditTarget(null); }} className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl text-sm transition">Cancel</button>
              <button onClick={handleSave} disabled={saving}
                className="flex items-center gap-2 px-5 py-2.5 bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white font-bold rounded-xl text-sm transition">
                {saving ? <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                {saving ? 'Saving...' : 'Save Brand'}
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
