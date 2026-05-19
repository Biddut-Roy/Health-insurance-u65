const testimonials = [
  {
    name: 'Michael R.',
    location: 'Dallas, TX',
    text: 'I was between jobs and needed coverage fast. The agent walked me through everything in one call. Had my plan active the next day. Highly recommend.',
    rating: 5,
  },
  {
    name: 'Sarah L.',
    location: 'Atlanta, GA',
    text: 'After my COBRA ran out I was worried about being uninsured. These plans are affordable and the customer service was outstanding. Very happy with my choice.',
    rating: 5,
  },
  {
    name: 'David M.',
    location: 'Phoenix, AZ',
    text: 'I was paying over $500/month for insurance I barely used. Switched to a short-term plan and saved over 60%. The network access is great.',
    rating: 5,
  },
  {
    name: 'Jennifer K.',
    location: 'Orlando, FL',
    text: 'The eligibility check was quick and easy. No pressure sales, just helpful information. Signed up for the Standard plan and couldnt be happier.',
    rating: 5,
  },
];

export default function TestimonialsSection() {
  return (
    <section className="bg-white py-16 sm:py-24" aria-labelledby="testimonials-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="testimonials-heading" className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            What Our Customers Say
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Join thousands of satisfied Americans who found affordable coverage through our plans.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t) => (
            <div key={t.name} className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm transition-all hover:shadow-md">
              <div className="flex gap-0.5" role="img" aria-label={`${t.rating} out of 5 stars`}>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <svg key={i} className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">&ldquo;{t.text}&rdquo;</p>
              <div className="mt-4 border-t border-gray-100 pt-3">
                <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                <p className="text-xs text-gray-500">{t.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
