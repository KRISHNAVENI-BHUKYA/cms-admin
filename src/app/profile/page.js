'use client';

import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ProtectedRoute from '@/components/ProtectedRoute';
import Sidebar from '@/components/Sidebar';
import { updateProfile } from '@/store/slices/authSlice';

function ProfileContent() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const [form, setForm] = useState({ name: user?.name || '', avatarUrl: user?.avatarUrl || '', password: '' });
  const [saved, setSaved] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { name: form.name, avatarUrl: form.avatarUrl };
    if (form.password) payload.password = form.password;
    const res = await dispatch(updateProfile(payload));
    if (updateProfile.fulfilled.match(res)) {
      setSaved(true);
      setForm({ ...form, password: '' });
      setTimeout(() => setSaved(false), 2000);
    }
  };

  return (
    <div className="flex-1 p-8 max-w-lg">
      <h1 className="text-2xl font-bold text-slate-800 mb-6">My Profile</h1>
      <form onSubmit={handleSubmit} className="card space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
          <input className="input-field bg-slate-50" value={user?.email || ''} disabled />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
          <input className="input-field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Avatar URL</label>
          <input
            className="input-field"
            value={form.avatarUrl}
            onChange={(e) => setForm({ ...form, avatarUrl: e.target.value })}
            placeholder="https://..."
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">New Password</label>
          <input
            type="password"
            className="input-field"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            placeholder="Leave blank to keep current password"
          />
        </div>
        <div className="flex items-center gap-3">
          <button type="submit" className="btn-primary">Save Changes</button>
          {saved && <span className="text-sm text-green-600">Saved!</span>}
        </div>
      </form>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <div className="flex min-h-screen">
        <Sidebar />
        <ProfileContent />
      </div>
    </ProtectedRoute>
  );
}
