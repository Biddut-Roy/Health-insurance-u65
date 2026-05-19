import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import StickyMobileCTA from '@/components/StickyMobileCTA';
import SchemaMarkup from '@/components/SchemaMarkup';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: 'Affordable Health Insurance | Short-Term Plans from $99/mo | Health Insurance U65',
    template: '%s | Health Insurance U65',
  },
  description:
    'Get affordable short-term health insurance plans starting at $99/month. Coverage in 24 hours. Nationwide network. Speak with a licensed agent today.',
  keywords: [
    'short term health insurance',
    'affordable health insurance',
    'temporary health coverage',
    'health insurance under 65',
    'private health insurance',
    'catastrophic coverage',
    'USA health plans',
    'health insurance quotes',
  ],
  authors: [{ name: 'Health Insurance U65' }],
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Health Insurance U65',
    title: 'Affordable Health Insurance | Short-Term Plans from $99/mo',
    description:
      'Get covered in as little as 24 hours. Short-term health plans with nationwide network access and flexible terms.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Affordable Health Insurance | Short-Term Plans from $99/mo',
    description:
      'Get covered in as little as 24 hours. Short-term health plans with nationwide network access.',
  },
  other: {
    'format-detection': 'telephone=yes',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <meta name="google-site-verification" content="placeholder" />
        <meta name="msvalidate.01" content="placeholder" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <SchemaMarkup />
      </head>
      <body className="min-h-screen bg-white antialiased">
        <div id="skip-to-content">
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
        </div>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <StickyMobileCTA />
      </body>
    </html>
  );
}
