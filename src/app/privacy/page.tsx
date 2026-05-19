import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy for Health Insurance U65. Learn how we collect, use, and protect your personal information.',
};

export default function PrivacyPage() {
  return (
    <div className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Privacy Policy</h1>
          <p className="mt-2 text-sm text-gray-500">Last updated: January 1, 2025</p>
        </div>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-gray-600">
          <section>
            <h2 className="text-lg font-semibold text-gray-900">1. Information We Collect</h2>
            <p className="mt-2">
              We collect information you voluntarily provide when using our website, including but not limited to:
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li><strong>Personal Identification Information:</strong> Name, date of birth, gender, Social Security number (when required for quotes)</li>
              <li><strong>Contact Information:</strong> Phone number, email address, mailing address</li>
              <li><strong>Health Information:</strong> Health status, medical history, tobacco use, and related health data</li>
              <li><strong>Financial Information:</strong> Income information for eligibility purposes</li>
              <li><strong>Technical Data:</strong> IP address, browser type, device information, operating system</li>
              <li><strong>Usage Data:</strong> Pages visited, time spent on pages, click patterns, referral sources</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">2. How We Use Your Information</h2>
            <p className="mt-2">We use the information collected for the following purposes:</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Providing insurance quotes and comparing plan options</li>
              <li>Connecting you with licensed insurance agents and brokers</li>
              <li>Processing applications and facilitating enrollment</li>
              <li>Communicating about your account, quotes, and plan information</li>
              <li>Improving our website and user experience</li>
              <li>Complying with legal and regulatory requirements</li>
              <li>Fraud prevention and security purposes</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">3. Cookies &amp; Tracking Technologies</h2>
            <p className="mt-2">
              Our website uses cookies, web beacons, and similar tracking technologies to enhance your browsing 
              experience, analyze website traffic, and understand where our visitors come from. Cookies are small 
              text files stored on your device.
            </p>
            <p className="mt-2">We use the following types of cookies:</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li><strong>Essential Cookies:</strong> Required for basic website functionality</li>
              <li><strong>Analytics Cookies:</strong> Help us understand how visitors use our site</li>
              <li><strong>Advertising Cookies:</strong> Used to deliver relevant ads and track conversions</li>
              <li><strong>Third-Party Cookies:</strong> From services like Google Analytics and Facebook Pixel</li>
            </ul>
            <p className="mt-2">
              You can control cookie preferences through your browser settings. Disabling certain cookies may 
              affect website functionality. By continuing to use our website, you consent to our use of cookies 
              as described in this policy.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">4. Phone &amp; Email Data Usage</h2>
            <p className="mt-2">
              When you provide your phone number or email address, we may use that information to:
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Contact you regarding insurance quotes and plan options</li>
              <li>Send important updates about your application or policy</li>
              <li>Respond to your inquiries and requests</li>
              <li>Provide customer support and service notifications</li>
            </ul>
            <p className="mt-2">
              We do not sell your phone number to third parties for their own marketing purposes. However, 
              as described in Section 5, we may share your contact information with licensed insurance agents 
              and carriers for the purpose of providing quotes and facilitating enrollment.
            </p>
            <p className="mt-2">
              You may opt out of marketing communications at any time by following the unsubscribe instructions 
              in our emails or by contacting us directly. Please note that transactional communications 
              related to your application or policy may still be sent.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">5. Lead Sharing Disclosure</h2>
            <p className="mt-2">
              By submitting your information through our website, you consent to Health Insurance U65 sharing 
              your information with:
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Licensed insurance agents and brokers in our network</li>
              <li>Insurance carriers and underwriting companies</li>
              <li>Third-party service providers who assist with operations</li>
              <li>Marketing partners for lead verification and analytics</li>
            </ul>
            <p className="mt-2">
              These third parties may contact you via phone, email, or text message regarding insurance quotes 
              and related services. We take reasonable measures to ensure our partners maintain appropriate 
              data protection standards.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">6. Data Security</h2>
            <p className="mt-2">
              We implement reasonable administrative, technical, and physical security measures to protect 
              your personal information from unauthorized access, disclosure, alteration, or destruction. 
              These measures include:
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>SSL/TLS encryption for data transmission</li>
              <li>Secure server infrastructure and firewalls</li>
              <li>Access controls and authentication procedures</li>
              <li>Regular security assessments and monitoring</li>
              <li>Employee training on data protection practices</li>
            </ul>
            <p className="mt-2">
              No method of electronic storage or transmission is 100% secure. While we strive to protect 
              your personal information, we cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">7. Your Rights</h2>
            <p className="mt-2">You have the following rights regarding your personal information:</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li><strong>Right to Know:</strong> Request information about the categories and specific pieces of personal data we collect</li>
              <li><strong>Right to Access:</strong> Request a copy of your personal data in our possession</li>
              <li><strong>Right to Correct:</strong> Request correction of inaccurate personal information</li>
              <li><strong>Right to Delete:</strong> Request deletion of your personal information, subject to legal exceptions</li>
              <li><strong>Right to Opt-Out:</strong> Opt out of the sale or sharing of your personal information</li>
              <li><strong>Right to Non-Discrimination:</strong> You will not be discriminated against for exercising your privacy rights</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">8. Opt-Out Instructions</h2>
            <p className="mt-2">
              You may opt out of marketing communications and data sharing at any time:
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li><strong>Email:</strong> Click the &ldquo;unsubscribe&rdquo; link in any marketing email</li>
              <li><strong>Phone:</strong> Request to be added to our Do Not Call list during any call</li>
              <li><strong>Online:</strong> Contact us through our website contact form</li>
              <li><strong>Mail:</strong> Send written request to our business address</li>
            </ul>
            <p className="mt-2">
              We will process your opt-out request within 10 business days. Please note that requests to 
              delete data may be subject to certain legal and regulatory retention requirements.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">9. CCPA Privacy Rights</h2>
            <p className="mt-2">
              For California residents, the California Consumer Privacy Act (CCPA) provides additional 
              rights regarding personal information. This section describes how we comply with the CCPA.
            </p>
            <p className="mt-2">
              We collect the following categories of personal information: identifiers (name, address, email, 
              phone), health information, financial information, internet activity, and geolocation data. We 
              collect this information for business purposes including providing services, marketing, analytics, 
              and legal compliance.
            </p>
            <p className="mt-2">
              California residents may submit a verifiable request to know what personal information we have 
              collected, request deletion of their information, or opt out of the sale of their information. 
              We will respond to verifiable requests within 45 days. To exercise your CCPA rights, contact us 
              using the information below.
            </p>
            <p className="mt-2">
              We do not knowingly sell the personal information of minors under 16 years of age without 
              affirmative authorization.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">10. Data Retention</h2>
            <p className="mt-2">
              We retain your personal information for as long as necessary to fulfill the purposes described 
              in this policy, or as required by applicable law. Retention periods vary based on the type of 
              data and legal requirements. When data is no longer needed, we securely dispose of it.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">11. Children&apos;s Privacy</h2>
            <p className="mt-2">
              Our website is not intended for individuals under the age of 18. We do not knowingly collect 
              personal information from minors. If we become aware that a minor has provided us with personal 
              information, we will take steps to delete that information.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">12. Changes to This Policy</h2>
            <p className="mt-2">
              We may update this Privacy Policy from time to time. Changes will be posted on this page with 
              an updated revision date. We encourage you to review this policy periodically. Continued use 
              of our website after changes constitutes acceptance of the updated policy.
            </p>
          </section>
        </div>

        <div className="mt-10 rounded-xl bg-gray-50 p-6 text-center">
          <p className="text-sm text-gray-600">
            If you have questions about this Privacy Policy or wish to exercise your rights, please{' '}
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
