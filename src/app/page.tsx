'use client';

import dynamic from 'next/dynamic';

// Dynamic import to avoid SSR issues with browser-only APIs
const BaladyApp = dynamic(
  () => import('@/components/app/balady-app'),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center mx-auto mb-4 animate-pulse">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-white">
              <path d="M3 21H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M3 7V17C3 18.1046 3.89543 19 5 19H19C20.1046 19 21 18.1046 21 17V7" stroke="currentColor" strokeWidth="2" />
              <path d="M3 7L12 3L21 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M12 11V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M8 11V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M16 11V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <h1 className="text-lg font-semibold text-slate-800">Balady</h1>
          <p className="text-sm text-slate-500 mt-1">Loading...</p>
        </div>
      </div>
    )
  }
);

export default function Home() {
  return <BaladyApp />;
}
