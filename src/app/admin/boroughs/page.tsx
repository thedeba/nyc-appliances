'use client';

import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X, Save, AlertTriangle } from 'lucide-react';
import AdminShell from '@/components/AdminShell';
import { apiFetch } from '@/lib/adminAuth';

interface BoroughData {
  slug: string;
  name: string;
  title: string;
  description: string;
  tagline: string;
  image?: string;
  longDescription: string;
  zipCodes: string[];
  localTechName: string;
  landmarks: string[];
}

const emptyBorough: BoroughData = {
  slug: '', name: '', title: '', description: '', tagline: '', image: '',
  longDescription: '', zipCodes: [''], localTechName: '', landmarks: [''],
};

function Toast({ message, type }: { message: string; type: 'success' | 'error' }) {
  return (
    <div className={`fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl text-white text-sm font-semibold shadow-xl ${type === 'success' ? 'bg-emerald-600' : 'bg-red-600'}`}>
      {message}
    </div>
  );
}

export default function AdminBoroughsPage() {
  const [boroughs, setBoroughs] = useState<BoroughData[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<'add' | 'edit' | null>(null);
  const [editTarget, setEditTarget] = useState<BoroughData | null>(null);
  const [form, setForm] = useState<BoroughData>(emptyBorough);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [deleteSlug, setDeleteSlug] = useState<string | null>(null);

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchData = async () => {
    try {
      const res = await apiFetch<{ data: BoroughData[] }>('/api/admin/boroughs');
      setBoroughs(res.data);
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
        const current = await apiFetch<{ data: BoroughData[] }>('/api/admin/boroughs');
        await apiFetch('/api/admin/boroughs', { method: 'PUT', body: JSON.stringify([...current.data, form]) });
        showToast('Borough added!', 'success');
      } else {
        await apiFetch(`/api/admin/boroughs/${editTarget!.slug}`, { method: 'PUT', body: JSON.stringify(form) });
        showToast('Borough updated!', 'success');
      }
      setModal(null); setEditTarget(null); fetchData();
    } catch { showToast('Failed to save', 'error'); } finally { setSaving(false); }
  };

  const handleDelete = async (slug: string) => {
    try {
      await apiFetch(`/api/admin/boroughs/${slug}`, { method: 'DELETE' });
      showToast('Borough deleted', 'success');
      setDeleteSlug(null); fetchData();
    } catch { showToast('Delete failed', 'error'); }
  };

  return (
    <AdminShell title="Boroughs">
      {toast && <Toast {...toast} />}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-black text-white">Boroughs</h2>
            <p className="text-slate-500 text-sm">{boroughs.length} boroughs configured</p>
          </div>
          <button onClick={() => { setForm(emptyBorough); setModal('add'); }}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2.5 rounded-xl text-sm font-bold transition shadow-lg shadow-blue-600/20">
            <Plus className="w-4 h-4" /> Add Borough
          </button>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center h-32"><div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" /></div>
          ) : (
            <table className="w-full text-sm">
              <thead><tr className="border-b border-slate-800">
                <th className="text-left px-5 py-3.5 text-slate-400 font-semibold text-xs uppercase">Borough</th>
                <th className="text-left px-5 py-3.5 text-slate-400 font-semibold text-xs uppercase hidden md:table-cell">Lead Tech</th>
                <th className="text-left px-5 py-3.5 text-slate-400 font-semibold text-xs uppercase hidden lg:table-cell">ZIP Codes</th>
                <th className="px-5 py-3.5"></th>
              </tr></thead>
              <tbody>
                {boroughs.map((b, i) => (
                  <tr key={b.slug} className={`border-b border-slate-800/50 hover:bg-slate-800/40 transition ${i === boroughs.length - 1 ? 'border-0' : ''}`}>
                    <td className="px-5 py-4">
                      <p className="text-white font-bold">{b.name}</p>
                      <code className="text-slate-500 text-xs font-mono">{b.slug}</code>
                    </td>
                    <td className="px-5 py-4 hidden md:table-cell"><p className="text-slate-400 text-xs">{b.localTechName}</p></td>
                    <td className="px-5 py-4 hidden lg:table-cell"><p className="text-slate-400 text-xs">{b.zipCodes.length} ZIP codes</p></td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => { setEditTarget(b); setForm({ ...b }); setModal('edit'); }}
                          className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition"><Pencil className="w-3.5 h-3.5" /></button>
                        <button onClick={() => setDeleteSlug(b.slug)}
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

      {deleteSlug && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 max-w-sm w-full">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-red-500/15 rounded-xl flex items-center justify-center"><AlertTriangle className="w-5 h-5 text-red-400" /></div>
              <h3 className="text-white font-bold">Delete Borough?</h3>
            </div>
            <p className="text-slate-400 text-sm mb-6">This will permanently delete <strong className="text-white">{deleteSlug}</strong>.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteSlug(null)} className="flex-1 bg-slate-800 hover:bg-slate-700 text-white font-bold py-2.5 rounded-xl text-sm transition">Cancel</button>
              <button onClick={() => handleDelete(deleteSlug)} className="flex-1 bg-red-600 hover:bg-red-500 text-white font-bold py-2.5 rounded-xl text-sm transition">Delete</button>
            </div>
          </div>
        </div>
      )}

      {modal && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-start justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-2xl my-6">
            <div className="flex items-center justify-between p-6 border-b border-slate-800">
              <h3 className="text-white font-bold text-lg">{modal === 'add' ? 'Add New Borough' : `Edit: ${editTarget?.name}`}</h3>
              <button onClick={() => { setModal(null); setEditTarget(null); }} className="text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
              {(['slug', 'name', 'title', 'tagline', 'localTechName', 'image'] as const).map((field) => (
                <div key={field}>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">{field.replace(/([A-Z])/g, ' $1')}</label>
                  <input value={(form[field] as string) || ''} onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
                    className="w-full px-3.5 py-2.5 bg-slate-800 border border-slate-700 text-white rounded-xl text-sm focus:outline-none focus:border-blue-500 transition" />
                </div>
              ))}
              {(['description', 'longDescription'] as const).map((field) => (
                <div key={field}>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">{field === 'description' ? 'Meta Description' : 'Long Description'}</label>
                  <textarea value={form[field]} onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))} rows={3}
                    className="w-full px-3.5 py-2.5 bg-slate-800 border border-slate-700 text-white rounded-xl text-sm focus:outline-none focus:border-blue-500 transition resize-none" />
                </div>
              ))}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">ZIP Codes (one per line)</label>
                <textarea
                  value={form.zipCodes.join('\n')}
                  onChange={e => setForm(f => ({ ...f, zipCodes: e.target.value.split('\n').map(z => z.trim()).filter(Boolean) }))}
                  rows={4}
                  className="w-full px-3.5 py-2.5 bg-slate-800 border border-slate-700 text-white rounded-xl text-sm font-mono focus:outline-none focus:border-blue-500 transition resize-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Landmarks (one per line)</label>
                <textarea
                  value={form.landmarks.join('\n')}
                  onChange={e => setForm(f => ({ ...f, landmarks: e.target.value.split('\n').map(l => l.trim()).filter(Boolean) }))}
                  rows={3}
                  className="w-full px-3.5 py-2.5 bg-slate-800 border border-slate-700 text-white rounded-xl text-sm focus:outline-none focus:border-blue-500 transition resize-none"
                />
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 p-6 border-t border-slate-800">
              <button onClick={() => { setModal(null); setEditTarget(null); }} className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl text-sm transition">Cancel</button>
              <button onClick={handleSave} disabled={saving}
                className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-bold rounded-xl text-sm transition">
                {saving ? <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                {saving ? 'Saving...' : 'Save Borough'}
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
