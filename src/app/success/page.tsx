'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Suspense } from 'react';

function SuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white flex items-center justify-center">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <div className="text-6xl mb-6">✅</div>
        <h1 className="text-4xl font-extrabold mb-4">Payment Successful!</h1>
        <p className="text-xl text-slate-300 mb-8">
          Your Professional Property Tax Appeal Package is ready.
        </p>

        <div className="bg-slate-800/60 border border-emerald-500/30 rounded-xl p-8 mb-8 text-left">
          <h2 className="text-lg font-bold mb-4 text-emerald-400">📦 Your Package Includes:</h2>
          <ul className="space-y-3">
            <li className="flex gap-3 text-slate-300">
              <span className="text-emerald-400">✓</span>
              <span>Professional appeal letter with state-specific legal citations</span>
            </li>
            <li className="flex gap-3 text-slate-300">
              <span className="text-emerald-400">✓</span>
              <span>Comparable sales analysis template</span>
            </li>
            <li className="flex gap-3 text-slate-300">
              <span className="text-emerald-400">✓</span>
              <span>Evidence checklist tailored to your state</span>
            </li>
            <li className="flex gap-3 text-slate-300">
              <span className="text-emerald-400">✓</span>
              <span>Step-by-step filing instructions</span>
            </li>
            <li className="flex gap-3 text-slate-300">
              <span className="text-emerald-400">✓</span>
              <span>Tips for your hearing (if required)</span>
            </li>
          </ul>
        </div>

        {sessionId && (
          <p className="text-sm text-slate-500 mb-6">
            Transaction ID: {sessionId.slice(0, 20)}...
          </p>
        )}

        <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-4 mb-8 text-left">
          <p className="text-amber-300 text-sm">
            <strong>⚡ Next Steps:</strong> Your appeal letter will be emailed to you shortly.
            In the meantime, gather your comparable sales data and property condition photos.
            File before your state&apos;s deadline — check your analysis report for the exact date.
          </p>
        </div>

        <Link
          href="/"
          className="inline-block bg-slate-700 hover:bg-slate-600 text-white px-8 py-3 rounded-lg font-medium transition"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-900 flex items-center justify-center text-white">Loading...</div>}>
      <SuccessContent />
    </Suspense>
  );
}
