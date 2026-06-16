'use client';

import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X, Save, AlertTriangle } from 'lucide-react';
import AdminShell from '@/components/AdminShell';
import { apiFetch } from '@/lib/adminAuth';

interface ServiceData {
  slug: string;
  name: string;
  title: string;
  description: string;
  iconName: string;
  image?: string;
  color?: string;
  tagline: string;
  longDescription: string;
  commonProblems: string[];
  benefits: string[];
  faqs: { question: string; answer: string }[];
}

const emptyService: ServiceData = {
  slug: '',
  name: '',
  title: '',
  description: '',
  iconName: 'Wrench',
  image: '',
  color: 'blue',
  tagline: '',
  longDescription: '',
  commonProblems: [''],
  benefits: [''],
  faqs: [{ question: '', answer: '' }],
};

function Toast({ message, type }: { message: string; type: 'success' | 'error' }) {
  return (
    <div className={`fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl text-white text-sm font-semibold shadow-xl transition ${type === 'success' ? 'bg-emerald-600' : 'bg-red-600'}`}>
      {message}
    </div>
  );
}

export default function AdminServicesPage() {
  const [services, setServices] = useState<ServiceData[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<'add' | 'edit' | null>(null);
  const [editTarget, setEditTarget] = useState<ServiceData | null>(null);
  const [form, setForm] = useState<ServiceData>(emptyService);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [deleteSlug, setDeleteSlug] = useState<string | null>(null);

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchData = async () => {
    try {
      const res = await apiFetch<{ data: ServiceData[] }>('/api/admin/services');
      setServices(res.data);
    } catch { /* auth redirect */ }
    finally { setLoading(false); }
  };

  useEffect(() => {
    Promise.resolve().then(() => {
      fetchData();
    });
  }, []);

  const openAdd = () => {
    setForm(emptyService);
    setModal('add');
  };

  const openEdit = (svc: ServiceData) => {
    setEditTarget(svc);
    setForm({ ...svc });
    setModal('edit');
  };

  const closeModal = () => {
    setModal(null);
    setEditTarget(null);
  };

  const handleSave = async () => {
    if (!form.slug || !form.name) return showToast('Slug and Name are required', 'error');
    setSaving(true);
    try {
      if (modal === 'add') {
        const current = await apiFetch<{ data: ServiceData[] }>('/api/admin/services');
        await apiFetch('/api/admin/services', {
          method: 'PUT',
          body: JSON.stringify([...current.data, form]),
        });
        showToast('Service added!', 'success');
      } else {
        await apiFetch(`/api/admin/services/${editTarget!.slug}`, {
          method: 'PUT',
          body: JSON.stringify(form),
        });
        showToast('Service updated!', 'success');
      }
      closeModal();
      fetchData();
    } catch {
      showToast('Failed to save', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (slug: string) => {
    try {
      await apiFetch(`/api/admin/services/${slug}`, { method: 'DELETE' });
      showToast('Service deleted', 'success');
      setDeleteSlug(null);
      fetchData();
    } catch {
      showToast('Delete failed', 'error');
    }
  };

  const updateList = (field: 'commonProblems' | 'benefits', idx: number, val: string) => {
    setForm(f => ({ ...f, [field]: f[field].map((v, i) => i === idx ? val : v) }));
  };
  const addListItem = (field: 'commonProblems' | 'benefits') => {
    setForm(f => ({ ...f, [field]: [...f[field], ''] }));
  };
  const removeListItem = (field: 'commonProblems' | 'benefits', idx: number) => {
    setForm(f => ({ ...f, [field]: f[field].filter((_, i) => i !== idx) }));
  };

  return (
    <AdminShell title="Services">
      {toast && <Toast {...toast} />}

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-black text-white">Services</h2>
            <p className="text-slate-500 text-sm">{services.length} services configured</p>
          </div>
          <button
            onClick={openAdd}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2.5 rounded-xl text-sm font-bold transition shadow-lg shadow-emerald-600/20"
          >
            <Plus className="w-4 h-4" /> Add Service
          </button>
        </div>

        {/* Table */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center h-32">
              <div className="w-6 h-6 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-800">
                  <th className="text-left px-5 py-3.5 text-slate-400 font-semibold text-xs uppercase">Name</th>
                  <th className="text-left px-5 py-3.5 text-slate-400 font-semibold text-xs uppercase hidden md:table-cell">Slug</th>
                  <th className="text-left px-5 py-3.5 text-slate-400 font-semibold text-xs uppercase hidden lg:table-cell">Tagline</th>
                  <th className="px-5 py-3.5"></th>
                </tr>
              </thead>
              <tbody>
                {services.map((svc, i) => (
                  <tr key={svc.slug} className={`border-b border-slate-800/50 hover:bg-slate-800/40 transition ${i === services.length - 1 ? 'border-0' : ''}`}>
                    <td className="px-5 py-4">
                      <p className="text-white font-bold">{svc.name}</p>
                    </td>
                    <td className="px-5 py-4 hidden md:table-cell">
                      <code className="text-slate-400 text-xs font-mono">{svc.slug}</code>
                    </td>
                    <td className="px-5 py-4 hidden lg:table-cell">
                      <p className="text-slate-400 text-xs line-clamp-1">{svc.tagline}</p>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEdit(svc)}
                          className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition"
                          title="Edit"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setDeleteSlug(svc.slug)}
                          className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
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
              <h3 className="text-white font-bold">Delete Service?</h3>
            </div>
            <p className="text-slate-400 text-sm mb-6">This will permanently delete the <strong className="text-white">{deleteSlug}</strong> service from the JSON file.</p>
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
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-2xl my-6 shadow-2xl">
            {/* Modal header */}
            <div className="flex items-center justify-between p-6 border-b border-slate-800">
              <h3 className="text-white font-bold text-lg">{modal === 'add' ? 'Add New Service' : `Edit: ${editTarget?.name}`}</h3>
              <button onClick={closeModal} className="text-slate-400 hover:text-white transition">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
              {/* Basic fields */}
              {([
                ['slug', 'Slug (URL identifier)', 'refrigerator-repair'],
                ['name', 'Display Name', 'Refrigerator Repair'],
                ['title', 'SEO Title', ''],
                ['tagline', 'Tagline', ''],
                ['iconName', 'Icon Name', 'Wrench'],
                ['color', 'Color Theme (blue/red/orange/teal/indigo)', 'blue'],
                ['image', 'Image Path (optional)', '/images/services/...'],
              ] as [keyof ServiceData, string, string][]).map(([field, label, placeholder]) => (
                <div key={field}>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">{label}</label>
                  <input
                    value={(form[field] as string) || ''}
                    onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
                    placeholder={placeholder}
                    className="w-full px-3.5 py-2.5 bg-slate-800 border border-slate-700 text-white rounded-xl text-sm placeholder-slate-600 focus:outline-none focus:border-emerald-500 transition"
                  />
                </div>
              ))}

              {/* Description */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Meta Description</label>
                <textarea
                  value={form.description}
                  onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                  rows={2}
                  className="w-full px-3.5 py-2.5 bg-slate-800 border border-slate-700 text-white rounded-xl text-sm placeholder-slate-600 focus:outline-none focus:border-emerald-500 transition resize-none"
                />
              </div>

              {/* Long description */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Long Description</label>
                <textarea
                  value={form.longDescription}
                  onChange={e => setForm(f => ({ ...f, longDescription: e.target.value }))}
                  rows={4}
                  className="w-full px-3.5 py-2.5 bg-slate-800 border border-slate-700 text-white rounded-xl text-sm placeholder-slate-600 focus:outline-none focus:border-emerald-500 transition resize-none"
                />
              </div>

              {/* Common Problems */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Common Problems</label>
                {form.commonProblems.map((p, i) => (
                  <div key={i} className="flex gap-2 mb-2">
                    <input
                      value={p}
                      onChange={e => updateList('commonProblems', i, e.target.value)}
                      className="flex-1 px-3.5 py-2 bg-slate-800 border border-slate-700 text-white rounded-xl text-sm focus:outline-none focus:border-emerald-500 transition"
                      placeholder={`Problem ${i + 1}`}
                    />
                    <button onClick={() => removeListItem('commonProblems', i)} className="p-2 text-slate-500 hover:text-red-400 transition">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                <button onClick={() => addListItem('commonProblems')} className="text-emerald-400 text-xs font-bold hover:text-emerald-300 flex items-center gap-1 mt-1">
                  <Plus className="w-3.5 h-3.5" /> Add Problem
                </button>
              </div>

              {/* Benefits */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Benefits</label>
                {form.benefits.map((b, i) => (
                  <div key={i} className="flex gap-2 mb-2">
                    <input
                      value={b}
                      onChange={e => updateList('benefits', i, e.target.value)}
                      className="flex-1 px-3.5 py-2 bg-slate-800 border border-slate-700 text-white rounded-xl text-sm focus:outline-none focus:border-emerald-500 transition"
                      placeholder={`Benefit ${i + 1}`}
                    />
                    <button onClick={() => removeListItem('benefits', i)} className="p-2 text-slate-500 hover:text-red-400 transition">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                <button onClick={() => addListItem('benefits')} className="text-emerald-400 text-xs font-bold hover:text-emerald-300 flex items-center gap-1 mt-1">
                  <Plus className="w-3.5 h-3.5" /> Add Benefit
                </button>
              </div>
            </div>

            {/* Modal footer */}
            <div className="flex items-center justify-end gap-3 p-6 border-t border-slate-800">
              <button onClick={closeModal} className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl text-sm transition">
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold rounded-xl text-sm transition"
              >
                {saving ? <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                {saving ? 'Saving...' : 'Save Service'}
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
