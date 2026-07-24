'use client';

import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import ProtectedRoute from '@/components/ProtectedRoute';
import Sidebar from '@/components/Sidebar';
import PageForm from '@/components/PageForm';
import { createPage } from '@/store/slices/pagesSlice';

function NewPageContent() {
  const dispatch = useDispatch();
  const router = useRouter();

  const handleSubmit = async (form) => {
    const res = await dispatch(createPage(form));
    if (createPage.fulfilled.match(res)) {
      router.push('/pages');
    } else {
      alert(res.payload || 'Failed to create page');
    }
  };

  return (
    <div className="flex-1 p-8 max-w-3xl">
      <h1 className="text-2xl font-bold text-slate-800 mb-6">Create New Page</h1>
      <PageForm onSubmit={handleSubmit} submitLabel="Create Page" />
    </div>
  );
}

export default function NewPagePage() {
  return (
    <ProtectedRoute>
      <div className="flex min-h-screen">
        <Sidebar />
        <NewPageContent />
      </div>
    </ProtectedRoute>
  );
}
