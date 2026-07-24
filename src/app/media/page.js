'use client';

import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ProtectedRoute from '@/components/ProtectedRoute';
import Sidebar from '@/components/Sidebar';
import { fetchMedia, uploadMedia, deleteMedia } from '@/store/slices/mediaSlice';

const API_ORIGIN = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api').replace('/api', '');

function MediaContent() {
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);
  const { items: media, uploading } = useSelector((state) => state.media);

  useEffect(() => {
    dispatch(fetchMedia());
  }, [dispatch]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      dispatch(uploadMedia(file));
      e.target.value = '';
    }
  };

  const handleDelete = (id) => {
    if (confirm('Delete this file?')) dispatch(deleteMedia(id));
  };

  const copyUrl = (url) => {
    navigator.clipboard?.writeText(`${API_ORIGIN}${url}`);
  };

  return (
    <div className="flex-1 p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Media Library</h1>
        <div>
          <input ref={fileInputRef} type="file" accept="image/*" hidden onChange={handleFileChange} />
          <button className="btn-primary" onClick={() => fileInputRef.current?.click()} disabled={uploading}>
            {uploading ? 'Uploading...' : '+ Upload Image'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {media.map((m) => (
          <div key={m._id} className="card p-2">
            <img
              src={`${API_ORIGIN}${m.url}`}
              alt={m.originalName}
              className="w-full h-28 object-cover rounded-md mb-2 bg-slate-100"
            />
            <p className="text-xs text-slate-600 truncate" title={m.originalName}>{m.originalName}</p>
            <div className="flex justify-between mt-2">
              <button onClick={() => copyUrl(m.url)} className="text-xs text-brand-600 hover:underline">
                Copy URL
              </button>
              <button onClick={() => handleDelete(m._id)} className="text-xs text-red-600 hover:underline">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
      {media.length === 0 && <p className="text-slate-400 text-sm mt-4">No media uploaded yet.</p>}
    </div>
  );
}

export default function MediaPage() {
  return (
    <ProtectedRoute>
      <div className="flex min-h-screen">
        <Sidebar />
        <MediaContent />
      </div>
    </ProtectedRoute>
  );
}
