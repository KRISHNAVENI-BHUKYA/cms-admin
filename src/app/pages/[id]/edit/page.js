'use client';

import { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import ProtectedRoute from '@/components/ProtectedRoute';
import Sidebar from '@/components/Sidebar';
import PageForm from '@/components/PageForm';
import { fetchPageById, updatePage, clearCurrentPage } from '@/store/slices/pagesSlice';

function EditPageContent() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const router = useRouter();
  const { current } = useSelector((state) => state.pages);

  useEffect(() => {
    dispatch(fetchPageById(id));
    return () => dispatch(clearCurrentPage());
  }, [dispatch, id]);

  const handleSubmit = async (form) => {
    const res = await dispatch(updatePage({ id, payload: form }));
    if (updatePage.fulfilled.match(res)) {
      router.push('/pages');
    } else {
      alert(res.payload || 'Failed to update page');
    }
  };

  return (
    <div className="flex-1 p-8 max-w-3xl">
      <h1 className="text-2xl font-bold text-slate-800 mb-6">Edit Page</h1>
      {current ? (
        <PageForm initial={current} onSubmit={handleSubmit} submitLabel="Save Changes" />
      ) : (
        <p className="text-slate-400">Loading page...</p>
      )}
    </div>
  );
}

export default function EditPagePage() {
  return (
    <ProtectedRoute>
      <div className="flex min-h-screen">
        <Sidebar />
        <EditPageContent />
      </div>
    </ProtectedRoute>
  );
}
