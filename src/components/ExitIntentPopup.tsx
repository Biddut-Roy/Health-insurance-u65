'use client';

import { useEffect, useState, useCallback } from 'react';

export default function ExitIntentPopup() {
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const handleMouseLeave = useCallback(
    (e: MouseEvent) => {
      if (dismissed || show) return;
      if (e.clientY <= 0) {
        setShow(true);
      }
    },
    [dismissed, show]
  );

  useEffect(() => {
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [handleMouseLeave]);

  const handleDismiss = () => {
    setShow(false);
    setDismissed(true);
  };

  if (!show) return null;

  return (
    <div
      className="exit-popup-backdrop fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Don't miss out"
    >
      <div className="animate-fade-in-up relative w-full max-w-lg rounded-2xl bg-white p-8 shadow-2xl sm:p-10">
        <button
          onClick={handleDismiss}
          className="absolute right-4 top-4 rounded-full p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
          aria-label="Close"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-light">
            <svg className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
            </svg>
          </div>
          <h2 className="mt-4 text-2xl font-bold text-gray-900">Wait! Don&rsquo;t Leave Yet</h2>
          <p className="mt-3 text-base text-gray-600">
            Most people save <strong className="text-gray-900">40–60%</strong> by switching to short-term health insurance. 
            Plans start at just <strong className="text-gray-900">$99/month</strong> with coverage possible in 24 hours.
          </p>
          <div className="mt-2 rounded-lg bg-green-50 p-3">
            <p className="text-sm font-semibold text-accent-dark">
              &checkmark; No long-term commitment &bull; No hidden fees
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-3">
          <a
            href="tel:+19087423196"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-4 text-base font-bold text-white shadow-lg transition-all hover:bg-accent-dark"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
            </svg>
            Speak With a Licensed Agent Now
          </a>
          <button
            onClick={handleDismiss}
            className="w-full text-sm text-gray-500 hover:text-gray-700"
          >
            No thanks, I&rsquo;ll come back later
          </button>
        </div>
      </div>
    </div>
  );
}
