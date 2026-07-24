'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import ProtectedRoute from '@/components/ProtectedRoute';
import Sidebar from '@/components/Sidebar';
import { fetchPages, deletePage } from '@/store/slices/pagesSlice';

function PagesContent() {
  const dispatch = useDispatch();
  const { items: pages, status } = useSelector((state) => state.pages);

  useEffect(() => {
    dispatch(fetchPages());
  }, [dispatch]);

  const handleDelete = (id, title) => {
    if (confirm(`Delete "${title}"? This cannot be undone.`)) {
      dispatch(deletePage(id));
    }
  };

  return (
    <div className="flex-1 p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Page Management</h1>
        <Link href="/pages/new" className="btn-primary">+ New Page</Link>
      </div>

      <div className="card overflow-x-auto">
        {status === 'loading' && <p className="text-slate-400 text-sm">Loading pages...</p>}
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-slate-500 border-b border-slate-200">
              <th className="pb-3">Title</th>
              <th className="pb-3">Slug</th>
              <th className="pb-3">Template</th>
              <th className="pb-3">Status</th>
              <th className="pb-3">Updated</th>
              <th className="pb-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {pages.map((p) => (
              <tr key={p._id}>
                <td className="py-3 font-medium text-slate-800">{p.title}</td>
                <td className="py-3 text-slate-500">/{p.slug}</td>
                <td className="py-3 text-slate-500">{p.template}</td>
                <td className="py-3">
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      p.status === 'published' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                    }`}
                  >
                    {p.status}
                  </span>
                </td>
                <td className="py-3 text-slate-500">{new Date(p.updatedAt).toLocaleDateString()}</td>
                <td className="py-3 text-right space-x-3">
                  <Link href={`/pages/${p._id}/edit`} className="text-brand-600 hover:underline">
                    Edit
                  </Link>
                  <button onClick={() => handleDelete(p._id, p.title)} className="text-red-600 hover:underline">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {pages.length === 0 && status !== 'loading' && (
          <p className="text-slate-400 text-sm py-6 text-center">No pages found. Create your first page.</p>
        )}
      </div>
    </div>
  );
}

export default function PagesPage() {
  return (
    <ProtectedRoute>
      <div className="flex min-h-screen">
        <Sidebar />
        <PagesContent />
      </div>
    </ProtectedRoute>
  );
}
