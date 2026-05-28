'use client';

import { useState } from 'react';

const faqs = [
  {
    q: 'What is short-term health insurance?',
    a: 'Short-term health insurance provides temporary medical coverage for individuals between life transitions, such as job changes, waiting for employer benefits, or recent graduation. These plans typically offer lower premiums and faster enrollment than traditional health insurance, though they may not cover pre-existing conditions or all essential health benefits.',
  },
  {
    q: 'How quickly can I get covered?',
    a: 'Most applicants can get coverage as soon as 24 hours after application approval. Our streamlined enrollment process means minimal paperwork and fast activation. Call us today and you could be covered by tomorrow.',
  },
  {
    q: 'Do you accept pre-existing conditions?',
    a: 'Short-term health plans generally do not cover pre-existing conditions. However, they provide excellent catastrophic coverage for unexpected illnesses and accidents. Our licensed agents can help you understand exactly what is and is not covered under each plan option.',
  },
  {
    q: 'What states are eligible for coverage?',
    a: 'We offer plans in most US states. However, short-term plans are not available in Massachusetts (MA), Maine (ME), New Hampshire (NH), Vermont (VT), and Washington (WA). Additional state restrictions may apply. Call us to verify availability in your state.',
  },
  {
    q: 'How much does a plan cost?',
    a: 'Plans start as low as $99 per month. The exact cost depends on factors including your age, location, desired coverage amount, deductible, and plan term length. Our licensed agents can provide a personalized quote based on your specific needs during a free consultation.',
  },
  {
    q: 'Can I cancel my plan at any time?',
    a: 'Yes, most short-term plans allow cancellation at any time without penalty. Unlike long-term insurance plans with annual commitments, short-term plans offer flexibility to cancel when your needs change.',
  },
  {
    q: 'Is this Medicare or government insurance?',
    a: 'No. We are a private insurance marketplace and are NOT affiliated with Medicare or any government agency. The plans we offer are private short-term health insurance policies designed to bridge gaps in coverage.',
  },
  {
    q: 'How do I enroll?',
    a: 'Enrollment is simple: Call our licensed agents at (908) 742-3196. They will ask a few questions to determine eligibility, walk you through plan options, and help you enroll over the phone. The entire process typically takes less than 15 minutes.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="bg-gray-50 py-16 sm:py-24" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 id="faq-heading" className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Everything you need to know about short-term health insurance.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="rounded-xl border border-gray-200 bg-white transition-shadow hover:shadow-sm"
            >
              <button
                className="faq-button flex w-full items-center justify-between px-5 py-4 text-left"
                onClick={() => toggle(index)}
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
              >
                <span className="text-sm font-semibold text-gray-900 sm:text-base">{faq.q}</span>
                <svg
                  className={`h-5 w-5 shrink-0 text-gray-400 transition-transform duration-200 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              </button>
              <div
                id={`faq-answer-${index}`}
                role="region"
                className={`accordion-content ${openIndex === index ? 'open' : ''}`}
              >
                <div className="border-t border-gray-100 px-5 py-4">
                  <p className="text-sm leading-relaxed text-gray-600">{faq.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="text-sm text-gray-500">Still have questions?</p>
          <a
            href="tel:+19087423196"
            className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark"
          >
            Call (908) 742-3196
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
