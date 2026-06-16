'use client';

import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X, Save, AlertTriangle } from 'lucide-react';
import AdminShell from '@/components/AdminShell';
import { apiFetch } from '@/lib/adminAuth';

interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  category: string;
  readTime: string;
}

const emptyPost: BlogPost = {
  slug: '', title: '', excerpt: '', content: '',
  date: new Date().toISOString().split('T')[0], author: 'NYC Appliances Team',
  category: 'Tips', readTime: '5 min read',
};

function Toast({ message, type }: { message: string; type: 'success' | 'error' }) {
  return (
    <div className={`fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl text-white text-sm font-semibold shadow-xl ${type === 'success' ? 'bg-emerald-600' : 'bg-red-600'}`}>
      {message}
    </div>
  );
}

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<'add' | 'edit' | null>(null);
  const [editTarget, setEditTarget] = useState<BlogPost | null>(null);
  const [form, setForm] = useState<BlogPost>(emptyPost);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [deleteSlug, setDeleteSlug] = useState<string | null>(null);

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchData = async () => {
    try {
      const res = await apiFetch<{ data: BlogPost[] }>('/api/admin/blog');
      setPosts(res.data);
    } catch { /* auth redirect */ } finally { setLoading(false); }
  };

  useEffect(() => {
    Promise.resolve().then(() => {
      fetchData();
    });
  }, []);

  const handleSave = async () => {
    if (!form.slug || !form.title) return showToast('Slug and Title are required', 'error');
    setSaving(true);
    try {
      if (modal === 'add') {
        const current = await apiFetch<{ data: BlogPost[] }>('/api/admin/blog');
        await apiFetch('/api/admin/blog', { method: 'PUT', body: JSON.stringify([...current.data, form]) });
        showToast('Post added!', 'success');
      } else {
        await apiFetch(`/api/admin/blog/${editTarget!.slug}`, { method: 'PUT', body: JSON.stringify(form) });
        showToast('Post updated!', 'success');
      }
      setModal(null); setEditTarget(null); fetchData();
    } catch { showToast('Failed to save', 'error'); } finally { setSaving(false); }
  };

  const handleDelete = async (slug: string) => {
    try {
      await apiFetch(`/api/admin/blog/${slug}`, { method: 'DELETE' });
      showToast('Post deleted', 'success');
      setDeleteSlug(null); fetchData();
    } catch { showToast('Delete failed', 'error'); }
  };

  const inputClass = "w-full px-3.5 py-2.5 bg-slate-800 border border-slate-700 text-white rounded-xl text-sm focus:outline-none focus:border-orange-500 transition";

  return (
    <AdminShell title="Blog Posts">
      {toast && <Toast {...toast} />}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-black text-white">Blog Posts</h2>
            <p className="text-slate-500 text-sm">{posts.length} posts published</p>
          </div>
          <button onClick={() => { setForm({ ...emptyPost, date: new Date().toISOString().split('T')[0] }); setModal('add'); }}
            className="flex items-center gap-2 bg-orange-600 hover:bg-orange-500 text-white px-4 py-2.5 rounded-xl text-sm font-bold transition shadow-lg shadow-orange-600/20">
            <Plus className="w-4 h-4" /> New Post
          </button>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center h-32"><div className="w-6 h-6 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" /></div>
          ) : (
            <table className="w-full text-sm">
              <thead><tr className="border-b border-slate-800">
                <th className="text-left px-5 py-3.5 text-slate-400 font-semibold text-xs uppercase">Title</th>
                <th className="text-left px-5 py-3.5 text-slate-400 font-semibold text-xs uppercase hidden md:table-cell">Category</th>
                <th className="text-left px-5 py-3.5 text-slate-400 font-semibold text-xs uppercase hidden lg:table-cell">Date</th>
                <th className="px-5 py-3.5"></th>
              </tr></thead>
              <tbody>
                {posts.map((post, i) => (
                  <tr key={post.slug} className={`border-b border-slate-800/50 hover:bg-slate-800/40 transition ${i === posts.length - 1 ? 'border-0' : ''}`}>
                    <td className="px-5 py-4">
                      <p className="text-white font-bold line-clamp-1">{post.title}</p>
                      <code className="text-slate-500 text-xs font-mono">{post.slug}</code>
                    </td>
                    <td className="px-5 py-4 hidden md:table-cell">
                      <span className="bg-orange-500/15 text-orange-400 text-xs font-bold px-2.5 py-1 rounded-full">{post.category}</span>
                    </td>
                    <td className="px-5 py-4 hidden lg:table-cell"><p className="text-slate-400 text-xs">{post.date}</p></td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => { setEditTarget(post); setForm({ ...post }); setModal('edit'); }}
                          className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition"><Pencil className="w-3.5 h-3.5" /></button>
                        <button onClick={() => setDeleteSlug(post.slug)}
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
              <h3 className="text-white font-bold">Delete Post?</h3>
            </div>
            <p className="text-slate-400 text-sm mb-6">Permanently deletes <strong className="text-white">{deleteSlug}</strong> from blog.json.</p>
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
              <h3 className="text-white font-bold text-lg">{modal === 'add' ? 'New Blog Post' : `Edit: ${editTarget?.title?.slice(0, 40)}...`}</h3>
              <button onClick={() => { setModal(null); setEditTarget(null); }} className="text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Slug</label>
                  <input value={form.slug} onChange={e => setForm(f => ({ ...f, slug: e.target.value }))} className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Date</label>
                  <input type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} className={inputClass} />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Title</label>
                <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} className={inputClass} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Category</label>
                  <input value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Read Time</label>
                  <input value={form.readTime} onChange={e => setForm(f => ({ ...f, readTime: e.target.value }))} className={inputClass} placeholder="5 min read" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Author</label>
                <input value={form.author} onChange={e => setForm(f => ({ ...f, author: e.target.value }))} className={inputClass} />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Excerpt</label>
                <textarea value={form.excerpt} onChange={e => setForm(f => ({ ...f, excerpt: e.target.value }))} rows={2}
                  className="w-full px-3.5 py-2.5 bg-slate-800 border border-slate-700 text-white rounded-xl text-sm focus:outline-none focus:border-orange-500 transition resize-none" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Content (Markdown supported)</label>
                <textarea value={form.content} onChange={e => setForm(f => ({ ...f, content: e.target.value }))} rows={10}
                  className="w-full px-3.5 py-2.5 bg-slate-800 border border-slate-700 text-white rounded-xl text-sm font-mono focus:outline-none focus:border-orange-500 transition resize-none" />
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 p-6 border-t border-slate-800">
              <button onClick={() => { setModal(null); setEditTarget(null); }} className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl text-sm transition">Cancel</button>
              <button onClick={handleSave} disabled={saving}
                className="flex items-center gap-2 px-5 py-2.5 bg-orange-600 hover:bg-orange-500 disabled:opacity-50 text-white font-bold rounded-xl text-sm transition">
                {saving ? <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                {saving ? 'Saving...' : 'Publish Post'}
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
