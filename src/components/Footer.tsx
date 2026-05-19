import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300" role="contentinfo">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white text-sm font-bold">HI</div>
              <div>
                <span className="text-sm font-bold leading-tight text-white">Health Insurance</span>
                <span className="block text-[10px] font-medium leading-tight text-primary">U65 Plans</span>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              Helping Americans find affordable short-term health insurance coverage. Speak with a licensed agent today.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="/" className="text-sm text-gray-400 transition-colors hover:text-white">Home</Link></li>
              <li><Link href="/contact" className="text-sm text-gray-400 transition-colors hover:text-white">Contact Us</Link></li>
              <li><Link href="/privacy" className="text-sm text-gray-400 transition-colors hover:text-white">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-sm text-gray-400 transition-colors hover:text-white">Terms &amp; Conditions</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Contact</h3>
            <ul className="mt-4 space-y-2 text-sm text-gray-400">
              <li>
                <a href="tel:+18552349851" className="transition-colors hover:text-white">
                  (855) 234-9851
                </a>
              </li>
              <li>
                <a href="mailto:info@healthinsuranceu65.com" className="transition-colors hover:text-white">
                  info@healthinsuranceu65.com
                </a>
              </li>
              <li>123 Health Plaza, Suite 200</li>
              <li>Dallas, TX 75201</li>
              <li>Mon–Fri: 8:00 AM – 8:00 PM EST</li>
              <li>Sat: 9:00 AM – 5:00 PM EST</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Hours</h3>
            <ul className="mt-4 space-y-2 text-sm text-gray-400">
              <li>Monday – Friday: 8am – 8pm EST</li>
              <li>Saturday: 9am – 5pm EST</li>
              <li>Sunday: Closed</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-800 pt-8">
          <div className="space-y-4 text-xs leading-relaxed text-gray-500">
            <p>
              <strong>Disclaimer:</strong> This website is for informational purposes only and does not constitute medical or insurance advice. 
              We are <strong>not affiliated with Medicare</strong> or any government agency. Short-term health insurance plans are not 
              comprehensive health insurance and may not cover pre-existing conditions or all essential health benefits. Availability 
              varies by state and plan terms. Eligibility requirements, exclusions, and limitations apply. Plans may have waiting 
              periods, benefit limits, and renewal restrictions.
            </p>
            <p>
              Not all plans are available in all states. Residents of Massachusetts (MA), Maine (ME), New Hampshire (NH), 
              Vermont (VT), and Washington (WA) may not be eligible for short-term plans. Additional state restrictions may apply.
            </p>
            <p>
              By submitting your information, you consent to be contacted by a licensed insurance agent via phone, email, or text 
              message. <strong>Calls may be monitored or recorded for quality assurance and training purposes.</strong> You are not 
              obligated to purchase any product or service. Standard message and data rates may apply.
            </p>
            <p>
              This site is protected by reCAPTCHA and the Google Privacy Policy and Terms of Service apply.
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-800 pt-6">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-xs text-gray-500">
              &copy; {currentYear} Health Insurance U65. All rights reserved.
            </p>
            <div className="flex gap-4">
              <Link href="/privacy" className="text-xs text-gray-500 transition-colors hover:text-gray-300">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-xs text-gray-500 transition-colors hover:text-gray-300">
                Terms &amp; Conditions
              </Link>
              <Link href="/contact" className="text-xs text-gray-500 transition-colors hover:text-gray-300">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
