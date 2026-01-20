"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Privacy() {
  const router = useRouter();
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    const ageVerified = sessionStorage.getItem("ageVerified") === "true";
    if (!ageVerified) {
      router.push("/age-verification");
    } else {
      setVerified(true);
    }
  }, [router]);

  if (!verified) return null;

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-green-600 mb-4">Privacy Policy</h1>
        <p className="text-black mb-2">
          <span className="font-semibold text-green-600">CBD Exchange (CBD EXC)</span>
        </p>
        <p className="text-black mb-2">www.cbdexc.com</p>
        <p className="text-black mb-8">Last Updated: 1/19/2026</p>

        <div className="space-y-8 text-black">
          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">1. Introduction</h2>
            <p className="mb-4">
              CBD Exchange, operating as <span className="font-semibold">CBD EXC</span> (&quot;CBD EXC,&quot; &quot;we,&quot; &quot;our,&quot; or &quot;us&quot;), respects your privacy and is committed to protecting the personal and business information you share with us.
            </p>
            <p className="mb-4">
              This Privacy Policy explains how we collect, use, store, share, and protect information when you access or use our website, directories, advertising services, verification processes, and related features (collectively, the &quot;Platform&quot;).
            </p>
            <p>By accessing or using the Platform, you agree to the practices described in this Privacy Policy.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">2. Age Restriction & Children&apos;s Privacy</h2>
            <p className="mb-4">
              CBD EXC is intended <span className="font-semibold">only for individuals who are 18 years of age or older</span>.
            </p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>We do <span className="font-semibold">not knowingly collect information from minors</span></li>
              <li>Access is restricted through an age-verification entry gate</li>
              <li>If we learn that information has been collected from a person under 18, we will delete it promptly</li>
            </ul>
            <p>You are responsible for ensuring you meet all local legal age requirements, which may be <span className="font-semibold">21+ in some jurisdictions</span>.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">3. Information We Collect</h2>
            <h3 className="text-xl font-bold text-green-600 mb-2">3.1 Information Collected from Visitors</h3>
            <p className="mb-4">When you browse CBD EXC, we may collect:</p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>IP address</li>
              <li>Browser type and version</li>
              <li>Device type and operating system</li>
              <li>Pages visited and navigation behavior</li>
              <li>Date and time of access</li>
              <li>Referring website or source</li>
            </ul>
            <p>This information is collected automatically and used for analytics, security, and performance optimization.</p>

            <h3 className="text-xl font-bold text-green-600 mb-2 mt-6">3.2 Age Verification Information</h3>
            <p className="mb-4">To enter the site, users may be asked to:</p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>Enter a birthdate, or</li>
              <li>Confirm they are 18+ via an age-verification mechanism</li>
            </ul>
            <p>This information is used <span className="font-semibold">only to restrict access</span> and is not used for marketing.</p>

            <h3 className="text-xl font-bold text-green-600 mb-2 mt-6">3.3 Information Collected from Businesses (Dispensaries & Companies)</h3>
            <p className="mb-4">When a business submits a listing or advertising application, we collect:</p>
            <p className="font-semibold mb-2">Business Information</p>
            <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
              <li>Legal business name</li>
              <li>DBA (if applicable)</li>
              <li>Business address</li>
              <li>Website URL</li>
              <li>Business category and description</li>
            </ul>
            <p className="font-semibold mb-2">Contact Information</p>
            <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
              <li>Authorized representative name</li>
              <li>Email address</li>
              <li>Phone number</li>
              <li>Role/title</li>
            </ul>
            <p className="font-semibold mb-2">Verification Information</p>
            <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
              <li>Product license number, dealer license, or authorization ID</li>
              <li>Issuing authority</li>
              <li>Uploaded verification documents (if required)</li>
            </ul>
            <p className="font-semibold mb-2">Subscription Information</p>
            <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
              <li>Selected advertising plan</li>
              <li>Billing and transaction confirmation (payment processing handled by third-party processors)</li>
            </ul>

            <h3 className="text-xl font-bold text-green-600 mb-2 mt-6">3.4 Information We Do NOT Collect</h3>
            <p className="mb-4">CBD EXC does <span className="font-semibold">not</span> collect:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>Cannabis purchase data</li>
              <li>Medical records</li>
              <li>Health information</li>
              <li>Payment card details (processed by third-party payment providers)</li>
              <li>Government ID numbers beyond license verification where required</li>
              <li>Social Security numbers</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">4. How We Use Information</h2>
            <p className="mb-4">CBD EXC uses collected information to:</p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>Operate and maintain the Platform</li>
              <li>Enforce age-restricted access</li>
              <li>Display business profiles and directories</li>
              <li>Process advertising subscriptions</li>
              <li>Review and verify business authorization</li>
              <li>Communicate with advertisers and applicants</li>
              <li>Improve user experience and site performance</li>
              <li>Prevent fraud, abuse, or unauthorized access</li>
              <li>Comply with legal and regulatory obligations</li>
            </ul>
            <p>We do <span className="font-semibold">not</span> use personal data to provide medical advice or recommendations.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">5. Sharing of Information</h2>
            <h3 className="text-xl font-bold text-green-600 mb-2">5.1 Public Directory Information</h3>
            <p className="mb-4">Business profile information submitted by advertisers may be publicly visible, including:</p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>Business name</li>
              <li>Description</li>
              <li>Website link</li>
              <li>Location (if provided)</li>
              <li>Verification badge status</li>
            </ul>
            <p>License numbers may be displayed only as &quot;verified&quot; unless otherwise disclosed by the advertiser.</p>

            <h3 className="text-xl font-bold text-green-600 mb-2 mt-6">5.2 Service Providers</h3>
            <p className="mb-4">We may share information with trusted third-party service providers for:</p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>Website hosting</li>
              <li>Analytics</li>
              <li>Payment processing</li>
              <li>Email delivery</li>
              <li>Security monitoring</li>
            </ul>
            <p>These providers are permitted to use data <span className="font-semibold">only to perform services on our behalf</span>.</p>

            <h3 className="text-xl font-bold text-green-600 mb-2 mt-6">5.3 Legal & Compliance Disclosures</h3>
            <p className="mb-4">We may disclose information when required to:</p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>Comply with legal obligations</li>
              <li>Respond to lawful requests from authorities</li>
              <li>Enforce our Terms & Disclosures</li>
              <li>Protect the rights, safety, or property of CBD EXC, users, or the public</li>
            </ul>

            <h3 className="text-xl font-bold text-green-600 mb-2 mt-6">5.4 No Sale of Personal Data</h3>
            <p>
              CBD EXC does <span className="font-semibold">not sell personal information</span> to unrelated third parties.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">6. Advertising & Analytics Technologies</h2>
            <p className="mb-4">CBD EXC may use:</p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>Cookies</li>
              <li>Session storage</li>
              <li>Analytics tools (e.g., traffic measurement)</li>
            </ul>
            <p className="mb-4">These tools help us:</p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>Understand site usage</li>
              <li>Improve navigation</li>
              <li>Monitor performance</li>
              <li>Maintain security</li>
            </ul>
            <p>You can manage cookies through your browser settings. Disabling cookies may affect site functionality.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">7. Data Retention</h2>
            <p className="mb-4">We retain information only as long as necessary to:</p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>Operate the Platform</li>
              <li>Maintain directories</li>
              <li>Fulfill contractual obligations</li>
              <li>Comply with legal requirements</li>
              <li>Resolve disputes</li>
            </ul>
            <p>Verification documents may be retained for compliance and audit purposes.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">8. Data Security</h2>
            <p className="mb-4">CBD EXC uses reasonable administrative, technical, and organizational safeguards to protect information, including:</p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>Secure servers</li>
              <li>Access controls</li>
              <li>Limited internal access to sensitive data</li>
            </ul>
            <p>However, no system is completely secure, and we cannot guarantee absolute protection against unauthorized access.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">9. Your Rights & Choices</h2>
            <p className="mb-4">Depending on your jurisdiction, you may have the right to:</p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>Request access to your information</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of certain information</li>
              <li>Withdraw consent where applicable</li>
            </ul>
            <p>Requests can be made by contacting us at <span className="font-semibold text-green-600">support@cbdexc.com</span>.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">10. Third-Party Websites</h2>
            <p className="mb-4">CBD EXC may link to third-party websites, including dispensary or company websites.</p>
            <p className="mb-4">We are <span className="font-semibold">not responsible</span> for:</p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>Third-party privacy practices</li>
              <li>External content</li>
              <li>Data collection by other sites</li>
            </ul>
            <p>You should review the privacy policies of any external websites you visit.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">11. International Users</h2>
            <p>If you access CBD EXC from outside the United States, you acknowledge that your information may be transferred to and processed in jurisdictions with different data protection standards.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">12. Changes to This Privacy Policy</h2>
            <p className="mb-4">CBD EXC may update this Privacy Policy periodically.</p>
            <p>Updates will be posted on this page with a revised &quot;Last Updated&quot; date.</p>
            <p className="mt-4">Continued use of the Platform constitutes acceptance of the updated policy.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
