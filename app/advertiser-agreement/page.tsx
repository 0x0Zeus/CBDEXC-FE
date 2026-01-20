"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdvertiserAgreement() {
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
        <h1 className="text-4xl font-bold text-green-600 mb-4">Advertiser Agreement</h1>
        <p className="text-black mb-2">
          <span className="font-semibold text-green-600">CBD Exchange (CBD EXC)</span>
        </p>
        <p className="text-black mb-2">www.cbdexc.com</p>
        <p className="text-black mb-8">Last Updated: 1/19/2026</p>

        <div className="space-y-8 text-black">
          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">1. Introduction & Agreement Scope</h2>
            <p className="mb-4">
              This Advertiser Agreement (&quot;Agreement&quot;) is entered into between <span className="font-semibold">CBD Exchange</span>, operating as <span className="font-semibold">CBD EXC</span> (&quot;CBD EXC,&quot; &quot;we,&quot; &quot;our,&quot; or &quot;us&quot;), and the business entity submitting an application for advertising or listing services (&quot;Advertiser,&quot; &quot;you,&quot; or &quot;your&quot;).
            </p>
            <p className="mb-4">
              This Agreement applies to <span className="font-semibold">all Dispensary and Cannabis Company advertisers</span> purchasing or using paid listings, promotional placements, or related services on <span className="font-semibold">www.cbdexc.com</span> (the &quot;Platform&quot;).
            </p>
            <p>By submitting an application, purchasing a subscription, or displaying content on the Platform, you agree to be bound by this Agreement.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">2. Nature of the Platform (Important Disclosure)</h2>
            <p className="mb-4 font-semibold text-green-600">CBD EXC is a directory and advertising platform only.</p>
            <p className="mb-4">CBD EXC:</p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>Does <span className="font-semibold">not</span> sell cannabis or cannabis-related products</li>
              <li>Does <span className="font-semibold">not</span> facilitate transactions</li>
              <li>Does <span className="font-semibold">not</span> provide medical, legal, or regulatory advice</li>
              <li>Does <span className="font-semibold">not</span> verify product safety or efficacy</li>
            </ul>
            <p>All listings are <span className="font-semibold">promotional and informational</span>.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">3. Eligibility & Authority</h2>
            <p className="mb-4">By entering into this Agreement, you represent and warrant that:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>You are a legally registered business entity</li>
              <li>You are authorized to advertise cannabis-related goods or services</li>
              <li>You have full authority to bind the business to this Agreement</li>
              <li>Your business operates in compliance with all applicable laws</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">4. License & Authorization Verification</h2>
            <h3 className="text-xl font-bold text-green-600 mb-2">4.1 Required Documentation</h3>
            <p className="mb-4">All Advertisers must submit:</p>
            <ul className="list-disc list-inside space-y-2 mb-6">
              <li>Legal business name</li>
              <li>Business address (if applicable)</li>
              <li>Contact information of an authorized representative</li>
              <li><span className="font-semibold">Valid license number, dealer authorization, or regulatory approval</span></li>
              <li>Issuing authority details</li>
              <li>Supporting documentation if requested</li>
            </ul>

            <h3 className="text-xl font-bold text-green-600 mb-2">4.2 Verification Process</h3>
            <p className="mb-4">CBD EXC reserves the right to:</p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>Review submitted license or authorization information</li>
              <li>Request additional documentation</li>
              <li>Reject or suspend listings that cannot be verified</li>
              <li>Re-verify listings periodically</li>
            </ul>
            <p><span className="font-semibold">Verification indicates review, not endorsement or certification.</span></p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">5. Advertising Subscriptions & Plans</h2>
            <h3 className="text-xl font-bold text-green-600 mb-2">5.1 Subscription Tiers</h3>
            <p className="mb-4">CBD EXC offers subscription-based advertising plans, including but not limited to:</p>
            <p className="mb-2 font-semibold">Dispensaries</p>
            <ul className="list-disc list-inside space-y-1 mb-4 ml-4">
              <li>Basic — $75/month</li>
              <li>Premium — $145/month</li>
            </ul>
            <p className="mb-2 font-semibold">Cannabis Companies</p>
            <ul className="list-disc list-inside space-y-1 mb-4 ml-4">
              <li>Basic — $125/month</li>
              <li>Premium — $200/month</li>
            </ul>
            <p>Features vary by plan and are disclosed at checkout.</p>

            <h3 className="text-xl font-bold text-green-600 mb-2 mt-6">5.2 Billing & Renewal</h3>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>Subscriptions are billed <span className="font-semibold">monthly</span></li>
              <li>Plans renew automatically unless canceled</li>
              <li>Prices are subject to change with notice</li>
              <li>Failure to pay may result in suspension or removal of your listing</li>
            </ul>

            <h3 className="text-xl font-bold text-green-600 mb-2 mt-6">5.3 Cancellation</h3>
            <ul className="list-disc list-inside space-y-2">
              <li>Advertisers may cancel at any time via account settings or written request</li>
              <li>Cancellation prevents future billing but does not guarantee refunds</li>
              <li>Refund policies (if any) are disclosed at purchase</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">6. Content Standards & Restrictions</h2>
            <p className="mb-4">Advertisers agree that all submitted content:</p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>Is truthful, accurate, and current</li>
              <li>Does not include false or misleading claims</li>
              <li>Does <span className="font-semibold">not</span> include medical or therapeutic claims</li>
              <li>Does not target or appeal to minors</li>
              <li>Complies with all advertising and cannabis regulations</li>
              <li>Does not infringe third-party rights</li>
            </ul>
            <p>CBD EXC may edit, reject, or remove content at its discretion.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">7. Prohibited Content</h2>
            <p className="mb-4">Advertisers may <span className="font-semibold">not</span>:</p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>Make health or medical claims</li>
              <li>Promote illegal activity</li>
              <li>Misrepresent licensing status</li>
              <li>Use deceptive marketing practices</li>
              <li>Include content involving minors</li>
              <li>Circumvent verification requirements</li>
            </ul>
            <p>Violations may result in immediate removal without refund.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">8. No Endorsement or Guarantee</h2>
            <p className="mb-4">Advertising on CBD EXC:</p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>Does <span className="font-semibold">not</span> imply endorsement</li>
              <li>Does <span className="font-semibold">not</span> guarantee visibility, traffic, or results</li>
              <li>Does <span className="font-semibold">not</span> guarantee legal compliance</li>
            </ul>
            <p>CBD EXC does not guarantee business outcomes.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">9. Intellectual Property</h2>
            <p className="mb-4">
              Advertisers retain ownership of their content but grant CBD EXC a <span className="font-semibold">non-exclusive, royalty-free, worldwide license</span> to:
            </p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>Display listings</li>
              <li>Promote profiles</li>
              <li>Distribute content across the Platform</li>
            </ul>
            <p>CBD EXC retains all rights to its branding, layout, and platform technology.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">10. Advertiser Responsibilities</h2>
            <p className="mb-4">Advertisers are solely responsible for:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>Maintaining valid licenses</li>
              <li>Ensuring ongoing legal compliance</li>
              <li>Updating information promptly</li>
              <li>Responding to regulatory changes</li>
              <li>All interactions with consumers</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">11. Limitation of Liability</h2>
            <p className="mb-4">
              To the maximum extent permitted by law, CBD EXC is <span className="font-semibold">not liable</span> for:
            </p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>Regulatory enforcement actions</li>
              <li>Loss of business or revenue</li>
              <li>Consumer disputes</li>
              <li>Advertising performance</li>
              <li>Errors in advertiser-provided content</li>
            </ul>
            <p>CBD EXC&apos;s total liability shall not exceed the amount paid by the Advertiser in the preceding 12 months.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">12. Indemnification</h2>
            <p className="mb-4">Advertiser agrees to indemnify and hold harmless CBD EXC from claims arising from:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>Advertiser content</li>
              <li>Regulatory violations</li>
              <li>Misrepresentation of licensing</li>
              <li>Use of the Platform</li>
              <li>Violation of this Agreement</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">13. Suspension & Termination</h2>
            <p className="mb-4">CBD EXC may suspend or terminate listings if:</p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>Verification fails</li>
              <li>Laws change affecting compliance</li>
              <li>Content violates policies</li>
              <li>Payment obligations are not met</li>
            </ul>
            <p>Termination may occur with or without notice.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">14. Privacy</h2>
            <p>
              Advertiser data is governed by CBD EXC&apos;s <span className="font-semibold">Privacy Policy</span>, which explains data collection, use, and retention.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">15. Changes to Agreement</h2>
            <p className="mb-4">CBD EXC may update this Agreement at any time.</p>
            <p>Continued advertising constitutes acceptance of revised terms.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">16. Governing Law</h2>
            <p>This Agreement is governed by the laws of <span className="font-semibold text-green-600">NEW YORK</span>, without regard to conflict-of-law principles.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
