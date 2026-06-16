'use client';

import { useEffect, useState } from 'react';
import { Plus, Save, X } from 'lucide-react';
import AdminShell from '@/components/AdminShell';
import { apiFetch } from '@/lib/adminAuth';

interface FAQItem {
  question: string;
  answer: string;
}

function Toast({ message, type }: { message: string; type: 'success' | 'error' }) {
  return (
    <div className={`fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl text-white text-sm font-semibold shadow-xl ${type === 'success' ? 'bg-emerald-600' : 'bg-red-600'}`}>
      {message}
    </div>
  );
}

export default function AdminFAQsPage() {
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchData = async () => {
    try {
      const res = await apiFetch<{ data: FAQItem[] }>('/api/admin/faqs');
      setFaqs(res.data);
    } catch { /* auth redirect */ } finally { setLoading(false); }
  };

  useEffect(() => {
    Promise.resolve().then(() => {
      fetchData();
    });
  }, []);

  const updateFAQ = (idx: number, field: 'question' | 'answer', val: string) => {
    setFaqs(prev => prev.map((f, i) => i === idx ? { ...f, [field]: val } : f));
  };

  const addFAQ = () => {
    setFaqs(prev => [...prev, { question: '', answer: '' }]);
  };

  const removeFAQ = (idx: number) => {
    setFaqs(prev => prev.filter((_, i) => i !== idx));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await apiFetch('/api/admin/faqs', { method: 'PUT', body: JSON.stringify(faqs) });
      showToast('FAQs saved!', 'success');
    } catch {
      showToast('Failed to save FAQs', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminShell title="FAQs">
      {toast && <Toast {...toast} />}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-black text-white">FAQs</h2>
            <p className="text-slate-500 text-sm">{faqs.length} frequently asked questions</p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={addFAQ}
              className="flex items-center gap-2 bg-pink-600 hover:bg-pink-500 text-white px-4 py-2.5 rounded-xl text-sm font-bold transition shadow-lg shadow-pink-600/20">
              <Plus className="w-4 h-4" /> Add FAQ
            </button>
            <button onClick={handleSave} disabled={saving}
              className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white px-4 py-2.5 rounded-xl text-sm font-bold transition shadow-lg shadow-emerald-600/20">
              {saving ? <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Save className="w-3.5 h-3.5" />}
              {saving ? 'Saving...' : 'Save All'}
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-32"><div className="w-6 h-6 border-2 border-pink-500 border-t-transparent rounded-full animate-spin" /></div>
        ) : (
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <span className="w-7 h-7 bg-pink-500/15 text-pink-400 text-xs font-black rounded-lg flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <button onClick={() => removeFAQ(idx)} className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition shrink-0">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Question</label>
                  <input
                    value={faq.question}
                    onChange={e => updateFAQ(idx, 'question', e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-800 border border-slate-700 text-white rounded-xl text-sm focus:outline-none focus:border-pink-500 transition"
                    placeholder="Enter the question..."
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Answer</label>
                  <textarea
                    value={faq.answer}
                    onChange={e => updateFAQ(idx, 'answer', e.target.value)}
                    rows={3}
                    className="w-full px-3.5 py-2.5 bg-slate-800 border border-slate-700 text-white rounded-xl text-sm focus:outline-none focus:border-pink-500 transition resize-none"
                    placeholder="Enter the answer..."
                  />
                </div>
              </div>
            ))}

            {faqs.length === 0 && (
              <div className="text-center py-16 text-slate-500">
                <p className="text-sm">No FAQs yet. Click &quot;Add FAQ&quot; to get started.</p>
              </div>
            )}
          </div>
        )}

        {!loading && faqs.length > 0 && (
          <div className="sticky bottom-4 flex justify-end">
            <button onClick={handleSave} disabled={saving}
              className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white px-6 py-3 rounded-xl text-sm font-bold transition shadow-xl shadow-emerald-600/30">
              {saving ? <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Save className="w-3.5 h-3.5" />}
              {saving ? 'Saving...' : 'Save All FAQs'}
            </button>
          </div>
        )}
      </div>
    </AdminShell>
  );
}
