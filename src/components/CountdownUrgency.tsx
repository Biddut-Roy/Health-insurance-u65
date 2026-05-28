'use client';

import { useEffect, useState } from 'react';

export default function CountdownUrgency() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 59,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 23, minutes: 59, seconds: 59 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const pad = (n: number) => n.toString().padStart(2, '0');

  return (
    <section className="bg-gradient-to-r from-primary to-primary-dark py-10" aria-label="Limited time offer">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <div className="flex flex-col items-center gap-1">
          <span className="inline-flex items-center gap-2 text-sm font-medium text-blue-200">
            <span className="flex h-2 w-2 rounded-full bg-red-400 animate-pulse" aria-hidden="true" />
            Limited Time Enrollment Offer
          </span>
          <p className="text-lg font-bold text-white sm:text-xl">
            Call Now to Lock In Your Rate Before This Offer Expires
          </p>
        </div>

        <div className="mt-4 flex items-center justify-center gap-4">
          <div className="flex items-center gap-3 rounded-xl bg-white/10 px-6 py-3 backdrop-blur-sm">
            <div className="text-center">
              <span className="block text-2xl font-bold text-white sm:text-3xl">{pad(timeLeft.hours)}</span>
              <span className="text-[10px] font-medium uppercase tracking-wider text-blue-200">Hours</span>
            </div>
            <span className="text-2xl font-bold text-blue-200">:</span>
            <div className="text-center">
              <span className="block text-2xl font-bold text-white sm:text-3xl">{pad(timeLeft.minutes)}</span>
              <span className="text-[10px] font-medium uppercase tracking-wider text-blue-200">Mins</span>
            </div>
            <span className="text-2xl font-bold text-blue-200">:</span>
            <div className="text-center">
              <span className="block text-2xl font-bold text-white sm:text-3xl">{pad(timeLeft.seconds)}</span>
              <span className="text-[10px] font-medium uppercase tracking-wider text-blue-200">Secs</span>
            </div>
          </div>
        </div>

        <div className="mt-5">
          <a
            href="tel:+19087423196"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-8 py-3.5 text-base font-bold text-white shadow-lg transition-all hover:bg-accent-dark hover:shadow-xl"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
            </svg>
            Call Now & Get Covered Today
          </a>
        </div>
      </div>
    </section>
  );
}
