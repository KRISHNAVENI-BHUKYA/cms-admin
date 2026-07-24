'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMe } from '@/store/slices/authSlice';

export default function ProtectedRoute({ children }) {
  const dispatch = useDispatch();
  const router = useRouter();
  const { user, checkedAuth } = useSelector((state) => state.auth);

  useEffect(() => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('cms_admin_token') : null;
    if (!token) {
      router.replace('/login');
      return;
    }
    if (!user && !checkedAuth) {
      dispatch(fetchMe());
    }
  }, [dispatch, router, user, checkedAuth]);

  useEffect(() => {
    if (checkedAuth && !user) {
      router.replace('/login');
    }
  }, [checkedAuth, user, router]);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-500">
        Checking authentication...
      </div>
    );
  }

  return children;
}
