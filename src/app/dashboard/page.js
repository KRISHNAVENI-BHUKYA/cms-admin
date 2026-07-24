'use client';

import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ProtectedRoute from '@/components/ProtectedRoute';
import Sidebar from '@/components/Sidebar';
import { fetchPages } from '@/store/slices/pagesSlice';
import { fetchMedia } from '@/store/slices/mediaSlice';
import Link from 'next/link';

function DashboardContent() {
  const dispatch = useDispatch();
  const { items: pages } = useSelector((state) => state.pages);
  const { items: media } = useSelector((state) => state.media);
  const user = useSelector((state) => state.auth.user);

  useEffect(() => {
    dispatch(fetchPages());
    dispatch(fetchMedia());
  }, [dispatch]);

  const published = pages.filter((p) => p.status === 'published').length;
  const drafts = pages.filter((p) => p.status === 'draft').length;

  return (
    <div className="flex-1 p-8">
      <h1 className="text-2xl font-bold text-slate-800 mb-1">Welcome back, {user?.name}</h1>
      <p className="text-slate-500 mb-8">Here's what's happening with your website.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="card">
          <p className="text-sm text-slate-500">Total Pages</p>
          <p className="text-3xl font-bold text-slate-800">{pages.length}</p>
        </div>
        <div className="card">
          <p className="text-sm text-slate-500">Published</p>
          <p className="text-3xl font-bold text-green-600">{published}</p>
        </div>
        <div className="card">
          <p className="text-sm text-slate-500">Drafts</p>
          <p className="text-3xl font-bold text-amber-600">{drafts}</p>
        </div>
        <div className="card">
          <p className="text-sm text-slate-500">Media Files</p>
          <p className="text-3xl font-bold text-brand-600">{media.length}</p>
        </div>
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-slate-800">Recent Pages</h2>
          <Link href="/pages/new" className="btn-primary text-sm">+ New Page</Link>
        </div>
        <div className="divide-y divide-slate-100">
          {pages.slice(0, 5).map((p) => (
            <div key={p._id} className="py-3 flex items-center justify-between">
              <div>
                <p className="font-medium text-slate-800">{p.title}</p>
                <p className="text-xs text-slate-500">/{p.slug}</p>
              </div>
              <span
                className={`text-xs px-2 py-1 rounded-full ${
                  p.status === 'published' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                }`}
              >
                {p.status}
              </span>
            </div>
          ))}
          {pages.length === 0 && <p className="text-slate-400 text-sm py-4">No pages yet. Create your first one!</p>}
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <div className="flex min-h-screen">
        <Sidebar />
        <DashboardContent />
      </div>
    </ProtectedRoute>
  );
}
