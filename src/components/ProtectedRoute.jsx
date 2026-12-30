import React from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { ShieldAlert, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from './LoadingSpinner';

export default function ProtectedRoute({ children, requireAdmin = false }) {
  const { user, loading, isAdmin, isDemoMode, loginAsDemo } = useAuth();
  const location = useLocation();

  if (loading) {
    return <LoadingSpinner label="Verifying secure session..." />;
  }

  if (!user) {
    return <Navigate to="/auth" state={{ from: location }} replace />;
  }

  if (requireAdmin && !isAdmin) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <div className="card-surface p-8 sm:p-10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-500 mb-4">
            <ShieldAlert className="h-7 w-7" />
          </div>
          <h1 className="text-2xl font-extrabold text-navy">Administrator Access Required</h1>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            This area is protected by Role-Based Access Control (RBAC). Your current account (
            <span className="font-semibold text-navy">{user.email}</span>) has the{' '}
            <span className="font-semibold">organization</span> role.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/dashboard" className="btn-secondary">
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Link>
            {isDemoMode && (
              <button
                type="button"
                onClick={() => loginAsDemo('admin')}
                className="btn-primary"
              >
                Switch to Demo Admin
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return children;
}
