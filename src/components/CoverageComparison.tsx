const plans = [
  {
    name: 'Basic',
    price: '$99',
    period: '/mo',
    desc: 'Essential short-term coverage',
    features: [
      'Up to $500K coverage',
      'Doctor visits (after deductible)',
      'Emergency room coverage',
      'Prescription drug discount',
      'No preventative care',
    ],
    highlighted: false,
    cta: 'Call for Details',
  },
  {
    name: 'Standard',
    price: '$149',
    period: '/mo',
    desc: 'Our most popular plan',
    features: [
      'Up to $1M coverage',
      'Doctor visits & specialists',
      'Emergency room & hospital',
      'Prescription drug coverage',
      'Lab & imaging services',
      'Urgent care visits',
    ],
    highlighted: true,
    cta: 'Call for Free Quote',
  },
  {
    name: 'Premium',
    price: '$229',
    period: '/mo',
    desc: 'Maximum protection',
    features: [
      'Up to $2M coverage',
      'Doctor visits & specialists',
      'Emergency room & hospital',
      'Prescription drug coverage',
      'Lab & imaging services',
      'Urgent care visits',
      'Mental health coverage',
      'Physical therapy',
    ],
    highlighted: false,
    cta: 'Speak With Agent',
  },
];

export default function CoverageComparison() {
  return (
    <section id="plans" className="bg-gray-50 py-16 sm:py-24" aria-labelledby="plans-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="plans-heading" className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Compare Our Coverage Plans
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">
            Find the right plan for your needs. All plans include access to our nationwide provider network.
          </p>
        </div>

        <div className="mt-8 rounded-2xl border border-primary/20 bg-primary/5 p-4 sm:p-6">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-gray-700">
            <span className="font-semibold text-primary">Eligibility:</span>
            <span className="flex items-center gap-1">
              <svg className="h-4 w-4 text-accent" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              Age 26–64
            </span>
            <span className="flex items-center gap-1">
              <svg className="h-4 w-4 text-accent" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              Employed &gt;$30K/yr
            </span>
            <span className="flex items-center gap-1">
              <svg className="h-4 w-4 text-accent" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              $150/mo Ind / $300/mo Family
            </span>
            <span className="flex items-center gap-1">
              <svg className="h-4 w-4 text-red-500" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
              No Medicare/Medicaid
            </span>
            <span className="flex items-center gap-1">
              <svg className="h-4 w-4 text-red-500" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
              No cancer, heart attack, or pregnant
            </span>
            <span className="flex items-center gap-1">
              <svg className="h-4 w-4 text-accent" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              Start in 30 days
            </span>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-2xl border p-6 transition-all hover:shadow-xl ${
                plan.highlighted
                  ? 'border-primary bg-white shadow-lg ring-2 ring-primary'
                  : 'border-gray-200 bg-white'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center rounded-full bg-primary px-4 py-1 text-xs font-semibold text-white">
                    Most Popular
                  </span>
                </div>
              )}
              <div className="text-center">
                <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
                <p className="mt-1 text-sm text-gray-500">{plan.desc}</p>
                <div className="mt-4 flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-extrabold text-gray-900">{plan.price}</span>
                  <span className="text-sm text-gray-500">{plan.period}</span>
                </div>
              </div>
              <ul className="mt-6 flex-1 space-y-3" role="list">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <svg className="mt-0.5 h-5 w-5 shrink-0 text-accent" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-sm text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <a
                  href="tel:+19087423196"
                  className={`flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all ${
                    plan.highlighted
                      ? 'bg-accent text-white shadow hover:bg-accent-dark'
                      : 'border-2 border-gray-300 text-gray-700 hover:border-primary hover:text-primary'
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs text-gray-400">
            * Rates and coverage vary by state. Call for exact pricing and availability in your area. 
            Not all plans available in all states.
          </p>
        </div>
      </div>
    </section>
  );
}
