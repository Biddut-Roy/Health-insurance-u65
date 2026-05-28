export default function SchemaMarkup() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'InsuranceAgency',
    name: 'Health Insurance U65',
    url: 'https://www.healthinsuranceu65.com',
    logo: 'https://www.healthinsuranceu65.com/logo.png',
    description: 'Short-term health insurance plans for Americans aged 26-64. Affordable coverage with nationwide network access.',
    telephone: '+19087423196',
    email: 'info@healthinsuranceu65.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '123 Health Plaza, Suite 200',
      addressLocality: 'Dallas',
      addressRegion: 'TX',
      postalCode: '75201',
      addressCountry: 'US',
    },
    areaServed: {
      '@type': 'Country',
      name: 'United States',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+19087423196',
      contactType: 'customer service',
      hoursAvailable: [
        { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '20:00' },
        { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '09:00', closes: '17:00' },
      ],
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Health Insurance Plans',
      itemListElement: [
        { '@type': 'Offer', name: 'Basic Plan', price: '99', priceCurrency: 'USD' },
        { '@type': 'Offer', name: 'Standard Plan', price: '149', priceCurrency: 'USD' },
        { '@type': 'Offer', name: 'Premium Plan', price: '229', priceCurrency: 'USD' },
      ],
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What is short-term health insurance?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Short-term health insurance provides temporary medical coverage for individuals between life transitions, such as job changes, waiting for employer benefits, or recent graduation.',
        },
      },
      {
        '@type': 'Question',
        name: 'How quickly can I get covered?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Most applicants can get coverage as soon as 24 hours after application approval.',
        },
      },
      {
        '@type': 'Question',
        name: 'How much does a plan cost?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Plans start as low as $99 per month. The exact cost depends on factors including age, location, and coverage amount.',
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
