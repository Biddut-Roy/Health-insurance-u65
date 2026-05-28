interface CTASectionProps {
  variant?: 'primary' | 'accent';
  title: string;
  subtitle?: string;
}

export default function CTASection({ variant = 'primary', title, subtitle }: CTASectionProps) {
  const isAccent = variant === 'accent';

  return (
    <section className={`py-14 sm:py-20 ${isAccent ? 'bg-gradient-to-r from-accent to-accent-dark' : 'bg-primary'}`}>
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 className="text-2xl font-bold text-white sm:text-3xl">{title}</h2>
        {subtitle && (
          <p className="mt-3 text-base text-white/80 sm:text-lg">{subtitle}</p>
        )}
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="tel:+19087423196"
            className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-8 py-4 text-base font-bold shadow-lg transition-all hover:shadow-xl sm:w-auto ${
              isAccent
                ? 'bg-white text-accent-dark hover:bg-gray-100'
                : 'bg-accent text-white hover:bg-accent-dark'
            }`}
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
            </svg>
            Call Now for Free Quote
          </a>
          <a
            href="#eligibility"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-white/40 px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto"
          >
            Check Eligibility
          </a>
        </div>
      </div>
    </section>
  );
}
