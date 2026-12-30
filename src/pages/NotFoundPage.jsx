import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldQuestion, Home } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center">
      <div className="card-surface p-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-electric/10 text-electric mb-4">
          <ShieldQuestion className="h-8 w-8" />
        </div>
        <p className="text-sm font-bold text-electric uppercase tracking-widest">404</p>
        <h1 className="mt-1 text-2xl font-extrabold text-navy">Page Not Found</h1>
        <p className="mt-2 text-sm text-slate-600">
          The page you are looking for does not exist or may have been moved.
        </p>
        <Link to="/" className="btn-primary mt-6">
          <Home className="h-4 w-4" />
          Return Home
        </Link>
      </div>
    </div>
  );
}
