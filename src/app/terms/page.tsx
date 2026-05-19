import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Terms and conditions for Health Insurance U65. Understand your rights and responsibilities when using our services.',
};

export default function TermsPage() {
  return (
    <div className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Terms &amp; Conditions</h1>
          <p className="mt-2 text-sm text-gray-500">Last updated: January 1, 2025</p>
        </div>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-gray-600">
          <section>
            <h2 className="text-lg font-semibold text-gray-900">1. Acceptance of Terms</h2>
            <p className="mt-2">
              By accessing or using the Health Insurance U65 website, you agree to be bound by these Terms &amp; Conditions. 
              If you do not agree with any part of these terms, you should not use our website or services. We reserve 
              the right to update or modify these terms at any time without prior notice.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">2. User Responsibilities</h2>
            <p className="mt-2">As a user of this website, you agree to:</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Provide accurate, current, and complete information when requested</li>
              <li>Use the website only for lawful purposes and in accordance with applicable laws</li>
              <li>Not engage in any activity that could damage, disable, or impair the website</li>
              <li>Not attempt to gain unauthorized access to any part of the website</li>
              <li>Not use automated scripts, bots, or data scraping tools without written permission</li>
              <li>Not misrepresent your identity or eligibility for insurance products</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">3. Marketing Disclosure</h2>
            <p className="mt-2">
              Health Insurance U65 is a marketing platform that connects consumers with licensed insurance agents and 
              brokers. We may receive compensation from insurance carriers or agents when you request a quote or 
              purchase a policy through our platform. This compensation does not increase the cost of your policy. 
            </p>
            <p className="mt-2">
              Quotes and plan availability may vary based on your location, age, health status, and other 
              underwriting factors. All plan information displayed on this website is for illustrative purposes 
              and does not constitute a binding offer of insurance.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">4. TCPA Consent &amp; Communications</h2>
            <p className="mt-2">
              By providing your telephone number (including mobile number) on this website, you expressly consent 
              to receive calls, text messages, and pre-recorded messages from Health Insurance U65 and its 
              licensed insurance agents regarding insurance quotes, plan information, and related services. 
            </p>
            <p className="mt-2">
              You understand that your consent is not a condition of purchasing any insurance product. You may 
              revoke your consent at any time by contacting us. Standard message and data rates may apply to 
              text messages. You represent that the phone number you provide is your own and you are authorized 
              to consent to receiving communications at that number.
            </p>
            <p className="mt-2">
              <strong>Telephone Consumer Protection Act (TCPA) Compliance:</strong> By submitting your information, 
              you agree that Health Insurance U65 and its agents may contact you using an automatic telephone 
              dialing system or artificial or pre-recorded voice, even if your number is listed on a Do Not 
              Call list or similar registry.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">5. Call Recording &amp; Monitoring</h2>
            <p className="mt-2">
              All calls made to or from Health Insurance U65 may be monitored or recorded for quality assurance, 
              training, and compliance purposes. By calling us, you acknowledge and consent to such monitoring 
              and recording. Recorded calls are retained in accordance with our data retention policies and 
              applicable laws.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">6. Limitation of Liability</h2>
            <p className="mt-2">
              Health Insurance U65 provides this website and its content on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis. 
              We make no representations or warranties of any kind, express or implied, regarding the operation 
              of this website or the information, content, materials, or products included.
            </p>
            <p className="mt-2">
              To the fullest extent permitted by law, Health Insurance U65 shall not be liable for any damages 
              arising from the use or inability to use this website, including but not limited to direct, 
              indirect, incidental, punitive, and consequential damages.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">7. Third-Party Links</h2>
            <p className="mt-2">
              This website may contain links to third-party websites or services that are not owned or controlled 
              by Health Insurance U65. We have no control over, and assume no responsibility for, the content, 
              privacy policies, or practices of any third-party websites. You access such websites at your own risk.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">8. Eligibility Disclaimer</h2>
            <p className="mt-2">
              Insurance eligibility is determined by underwriting guidelines established by insurance carriers 
              and may vary by state. Factors affecting eligibility include but are not limited to age, health 
              status, medical history, tobacco use, and geographic location. Short-term health insurance plans 
              typically do not cover pre-existing conditions. Submission of an application does not guarantee 
              approval. All applications are subject to underwriting review and carrier approval.
            </p>
            <p className="mt-2">
              Short-term health insurance plans are not comprehensive health insurance and may not cover all 
              essential health benefits as defined by the Affordable Care Act. These plans may have benefit 
              limits, exclusions, and waiting periods. Please review your plan documents carefully.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">9. Intellectual Property</h2>
            <p className="mt-2">
              All content on this website, including but not limited to text, graphics, logos, images, 
              software, and design elements, is the property of Health Insurance U65 or its content suppliers 
              and is protected by United States and international copyright, trademark, and other intellectual 
              property laws. Unauthorized use, reproduction, distribution, or modification of any content 
              is strictly prohibited without prior written consent.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">10. Governing Law</h2>
            <p className="mt-2">
              These terms shall be governed by and construed in accordance with the laws of the State of Texas, 
              without regard to its conflict of law provisions. Any legal action arising from these terms shall 
              be brought exclusively in the courts of Dallas County, Texas.
            </p>
          </section>
        </div>

        <div className="mt-10 rounded-xl bg-gray-50 p-6 text-center">
          <p className="text-sm text-gray-600">
            If you have any questions about these Terms &amp; Conditions, please{' '}
            <Link href="/contact" className="font-semibold text-primary hover:text-primary-dark">
              contact us
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
