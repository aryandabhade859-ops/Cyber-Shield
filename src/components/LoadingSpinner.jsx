import React from 'react';
import { Shield } from 'lucide-react';

export default function LoadingSpinner({ label = 'Loading CyberShield...' }) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 p-8">
      <div className="relative flex h-14 w-14 items-center justify-center">
        <div className="absolute inset-0 rounded-full border-4 border-electric/20 border-t-electric animate-spin" />
        <Shield className="h-6 w-6 text-electric animate-pulse" />
      </div>
      <p className="text-sm font-medium text-slate-600">{label}</p>
    </div>
  );
}
