'use client';

import { useState, useEffect } from 'react';

const questions = [
  { id: 'age', label: 'Are you between the ages of 26 and 64?' },
  { id: 'income', label: 'Is your annual income over $30,000?' },
  { id: 'medicaid', label: 'Are you currently enrolled in Medicare or Medicaid?' },
  { id: 'pregnant', label: 'Are you currently pregnant?' },
  { id: 'cancer', label: 'Have you ever been diagnosed with cancer?' },
  { id: 'state', label: 'Do you live in MA, ME, NH, VT, or WA?' },
];

interface LeadQualificationPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LeadQualificationPopup({ isOpen, onClose }: LeadQualificationPopupProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [qualified, setQualified] = useState<boolean | null>(null);

  useEffect(() => {
    if (isOpen) {
      setStep(0);
      setAnswers({});
      setQualified(null);
    }
  }, [isOpen]);

  const handleAnswer = (answer: string) => {
    const q = questions[step];
    const newAnswers = { ...answers, [q.id]: answer };
    setAnswers(newAnswers);

    if (q.id === 'medicaid' && answer === 'yes') {
      setQualified(false);
      return;
    }
    if (q.id === 'pregnant' && answer === 'yes') {
      setQualified(false);
      return;
    }
    if (q.id === 'cancer' && answer === 'yes') {
      setQualified(false);
      return;
    }
    if (q.id === 'state' && answer === 'yes') {
      setQualified(false);
      return;
    }

    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      setQualified(true);
    }
  };

  const reset = () => {
    setStep(0);
    setAnswers({});
    setQualified(null);
  };

  if (!isOpen) return null;

  const currentQ = questions[step];

  return (
    <div
      className="exit-popup-backdrop fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Lead qualification"
    >
      <div className="animate-fade-in-up w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
        {qualified === null && (
          <>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">Quick Qualification Check</h2>
              <button
                onClick={onClose}
                className="rounded-full p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
                aria-label="Close"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="mt-2">
              <div className="flex gap-1">
                {questions.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1.5 flex-1 rounded-full ${
                      i < step ? 'bg-accent' : i === step ? 'bg-primary' : 'bg-gray-200'
                    }`}
                  />
                ))}
              </div>
              <p className="mt-1 text-xs text-gray-400">Question {step + 1} of {questions.length}</p>
            </div>

            <div className="mt-6">
              <p className="text-base font-semibold text-gray-900">{currentQ.label}</p>
              <p className="mt-1 text-sm text-gray-500">Please answer honestly to check eligibility.</p>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => handleAnswer('yes')}
                className="flex-1 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
              >
                Yes
              </button>
              <button
                onClick={() => handleAnswer('no')}
                className="flex-1 rounded-full border-2 border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700 transition-colors hover:border-gray-300"
              >
                No
              </button>
            </div>
          </>
        )}

        {qualified === true && (
          <div className="text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent-light">
              <svg className="h-8 w-8 text-accent" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="mt-4 text-xl font-bold text-gray-900">You May Qualify!</h3>
            <p className="mt-2 text-sm text-gray-600">
              Based on your responses, you may be eligible for our short-term health plans. 
              Speak with a licensed agent for a free, personalized quote.
            </p>
            <div className="mt-6 space-y-3">
              <a
                href="tel:+18552349851"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-base font-bold text-white shadow transition-all hover:bg-accent-dark"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                Call Now for Free Quote
              </a>
              <button
                onClick={onClose}
                className="w-full text-sm text-gray-500 hover:text-gray-700"
              >
                No thanks, I&rsquo;ll browse
              </button>
            </div>
          </div>
        )}

        {qualified === false && (
          <div className="text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
              <svg className="h-8 w-8 text-red-500" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <h3 className="mt-4 text-xl font-bold text-gray-900">Not Eligible at This Time</h3>
            <p className="mt-2 text-sm text-gray-600">
              Based on your responses, you may not qualify for our short-term health plans. 
              Eligibility requirements vary; contact us for more information about your specific situation.
            </p>
            <div className="mt-6 space-y-3">
              <a
                href="tel:+18552349851"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-base font-bold text-white shadow transition-all hover:bg-primary-dark"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                Talk to an Agent
              </a>
              <button
                onClick={reset}
                className="w-full text-sm text-gray-500 hover:text-gray-700"
              >
                Retake Quiz
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
