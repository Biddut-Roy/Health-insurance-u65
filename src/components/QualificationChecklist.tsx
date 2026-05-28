const qualifyingItems = [
  { text: 'Age 26–64', icon: true },
  { text: 'Employed with income over $30,000/year', icon: true },
  { text: 'Can afford $150/month individual or $300/month family', icon: true },
  { text: 'Need plan activation within 30 days', icon: true },
  { text: 'Speak English as primary language', icon: true },
  { text: 'US resident (excl. MA, ME, NH, VT, WA)', icon: true },
];

const exclusionItems = [
  { text: 'Not currently pregnant', icon: false },
  { text: 'No cancer diagnosis', icon: false },
  { text: 'No prior heart attack', icon: false },
  { text: 'Not enrolled in Medicare or Medicaid', icon: false },
];

export default function QualificationChecklist() {
  return (
    <section id="eligibility" className="bg-white py-16 sm:py-24" aria-labelledby="eligibility-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="eligibility-heading" className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Quick Qualification Check
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">
            See if you qualify for affordable short-term health coverage in just 60 seconds.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-green-100 bg-green-50/50 p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-light text-accent">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900">You May Qualify If&hellip;</h3>
            </div>
            <ul className="mt-6 space-y-3" role="list">
              {qualifyingItems.map((item) => (
                <li key={item.text} className="flex items-start gap-3">
                  <svg className="mt-0.5 h-5 w-5 shrink-0 text-accent" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-base text-gray-700">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-red-100 bg-red-50/50 p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-100 text-red-600">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900">Please Note</h3>
            </div>
            <ul className="mt-6 space-y-3" role="list">
              {exclusionItems.map((item) => (
                <li key={item.text} className="flex items-start gap-3">
                  <svg className="mt-0.5 h-5 w-5 shrink-0 text-red-500" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span className="text-base text-gray-700">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 text-center">
          <a
            href="tel:+19087423196"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-bold text-white shadow-lg transition-all hover:bg-primary-dark hover:shadow-xl"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
            </svg>
            Speak With Licensed Agent
          </a>
        </div>
      </div>
    </section>
  );
}
