"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Terms() {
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
        <h1 className="text-4xl font-bold text-green-600 mb-4">Terms & Disclosures</h1>
        <p className="text-black mb-2">
          <span className="font-semibold text-green-600">CBD Exchange (CBD EXC)</span>
        </p>
        <p className="text-black mb-2">www.cbdexc.com</p>
        <p className="text-black mb-8">Last Updated: 1/19/2026</p>

        <div className="space-y-8 text-black">
          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">1. Introduction & Acceptance of Terms</h2>
            <p className="mb-4">
              Welcome to <span className="font-semibold">CBD Exchange</span>, also known as <span className="font-semibold">CBD EXC</span> (&quot;CBD EXC,&quot; &quot;we,&quot; &quot;our,&quot; or &quot;us&quot;). CBD EXC operates an online directory and advertising platform that allows users to view profiles of cannabis dispensaries and cannabis-related companies (collectively, the &quot;Platform&quot;).
            </p>
            <p className="mb-4">
              By accessing, browsing, or using the Platform in any manner, including submitting information or purchasing advertising subscriptions, you agree to be bound by these Terms & Disclosures (&quot;Terms&quot;).
            </p>
            <p>If you do not agree to these Terms, you must not access or use the Platform.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">2. Age Restriction & Eligibility</h2>
            <h3 className="text-xl font-bold text-green-600 mb-2">18+ Requirement</h3>
            <p className="mb-4">
              CBD EXC is intended <span className="font-semibold">only for individuals who are at least 18 years of age</span>.
            </p>
            <p className="mb-4">By entering the site, you represent and warrant that:</p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>You are <span className="font-semibold">18 years of age or older</span></li>
              <li>You understand that cannabis-related laws vary by jurisdiction</li>
              <li>You are responsible for complying with all applicable local, state, and federal laws</li>
            </ul>
            <p className="mb-4">
              CBD EXC does <span className="font-semibold">not knowingly permit access by minors</span>. Any access or account suspected to involve a minor may be blocked or removed immediately.
            </p>
            <p>
              <span className="font-semibold">Important:</span> In some jurisdictions, legal cannabis age requirements may be <span className="font-semibold">21+</span>. CBD EXC does not determine legality for you — you are solely responsible for compliance.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">3. Nature of the Platform (Critical Disclosure)</h2>
            <p className="mb-4 font-semibold text-green-600">CBD Exchange is a directory and advertising platform only.</p>
            <p className="mb-4">CBD EXC:</p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>Does <span className="font-semibold">not</span> sell cannabis, CBD, THC, or related products</li>
              <li>Does <span className="font-semibold">not</span> distribute or facilitate transactions</li>
              <li>Does <span className="font-semibold">not</span> provide medical advice</li>
              <li>Does <span className="font-semibold">not</span> provide legal advice</li>
              <li>Does <span className="font-semibold">not</span> guarantee product availability, legality, or quality</li>
            </ul>
            <p>All profiles are informational and promotional in nature.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">4. No Medical or Legal Advice</h2>
            <p className="mb-4">
              Content on CBD EXC is provided <span className="font-semibold">for informational purposes only</span>.
            </p>
            <p className="mb-4">Nothing on the Platform should be interpreted as:</p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>Medical advice</li>
              <li>Health claims</li>
              <li>Treatment recommendations</li>
              <li>Legal guidance</li>
            </ul>
            <p>You should consult licensed professionals for medical or legal advice. CBD EXC does not evaluate or endorse health claims made by advertisers.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">5. Business Listings & Advertising Subscriptions</h2>
            <h3 className="text-xl font-bold text-green-600 mb-2">5.1 Listing Types</h3>
            <p className="mb-4">CBD EXC offers paid advertising subscriptions for:</p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li><span className="font-semibold">Cannabis Dispensaries</span></li>
              <li><span className="font-semibold">Cannabis-Related Companies</span></li>
            </ul>
            <p>Subscription tiers may include <span className="font-semibold">Basic</span> and <span className="font-semibold">Premium</span> options, each with different visibility and placement features.</p>

            <h3 className="text-xl font-bold text-green-600 mb-2 mt-6">5.2 Verification & Authorization Requirement</h3>
            <p className="mb-4">All businesses purchasing advertising subscriptions must submit:</p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>Accurate business information</li>
              <li>A <span className="font-semibold">valid product license number, dealer license, or other dealer authorization</span></li>
              <li>Issuing authority details</li>
              <li>Supporting documentation if requested</li>
            </ul>
            <p className="mb-4">CBD EXC reserves the right to:</p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>Verify submitted information</li>
              <li>Request additional documentation</li>
              <li>Reject, suspend, or remove listings that fail verification</li>
            </ul>
            <p>Verification indicates <span className="font-semibold">submission and review</span>, not government certification or endorsement.</p>

            <h3 className="text-xl font-bold text-green-600 mb-2 mt-6">5.3 Accuracy of Business Information</h3>
            <p className="mb-4">Advertisers are solely responsible for ensuring that:</p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>All information is accurate and current</li>
              <li>Listings comply with applicable laws</li>
              <li>No false, misleading, or prohibited claims are made</li>
            </ul>
            <p>CBD EXC is not responsible for errors, omissions, or misrepresentations made by advertisers.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">6. Prohibited Content & Conduct</h2>
            <p className="mb-4">Advertisers and users may <span className="font-semibold">not</span>:</p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>Make medical or therapeutic claims</li>
              <li>Promote illegal activity</li>
              <li>Misrepresent licensing status</li>
              <li>Use deceptive or misleading language</li>
              <li>Post content involving minors</li>
              <li>Engage in fraud or impersonation</li>
              <li>Circumvent verification processes</li>
            </ul>
            <p>CBD EXC may remove content or terminate subscriptions for violations, with or without notice.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">7. Subscription Billing & Cancellation</h2>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>Advertising subscriptions are billed <span className="font-semibold">monthly</span></li>
              <li>Fees are clearly disclosed at checkout</li>
              <li>Subscriptions renew automatically unless canceled</li>
              <li>Cancellation policies (timing, refunds, proration) are disclosed at purchase</li>
            </ul>
            <p>CBD EXC reserves the right to modify pricing with notice.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">8. No Endorsement or Guarantee</h2>
            <p className="mb-4">Listing on CBD EXC does <span className="font-semibold">not</span> constitute:</p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>Endorsement by CBD EXC</li>
              <li>Certification of legality</li>
              <li>Approval of products or services</li>
              <li>Guarantee of consumer results or business performance</li>
            </ul>
            <p>Users interact with listed businesses at their own discretion and risk.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">9. Third-Party Interactions</h2>
            <p className="mb-4">CBD EXC is <span className="font-semibold">not a party</span> to any interaction between:</p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>Consumers and dispensaries</li>
              <li>Consumers and cannabis companies</li>
              <li>Businesses and third-party service providers</li>
            </ul>
            <p>Any disputes, transactions, or communications occur directly between the parties involved.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">10. Intellectual Property</h2>
            <p className="mb-4">All Platform content, branding, layout, text, and design are the property of CBD EXC or its licensors.</p>
            <p>
              Advertisers retain ownership of their submitted content but grant CBD EXC a <span className="font-semibold">non-exclusive, royalty-free license</span> to display, promote, and distribute that content on the Platform.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">11. Disclaimer of Warranties</h2>
            <p className="mb-4">
              The Platform is provided <span className="font-semibold">&quot;AS IS&quot; and &quot;AS AVAILABLE.&quot;</span>
            </p>
            <p className="mb-4">CBD EXC makes no warranties regarding:</p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>Accuracy of listings</li>
              <li>Business compliance</li>
              <li>Product legality</li>
              <li>Site availability</li>
              <li>User outcomes</li>
            </ul>
            <p>Use of the Platform is at your own risk.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">12. Limitation of Liability</h2>
            <p className="mb-4">
              To the maximum extent permitted by law, CBD EXC is <span className="font-semibold">not liable</span> for:
            </p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>Business actions or omissions</li>
              <li>Product quality or safety</li>
              <li>Legal compliance of advertisers</li>
              <li>User decisions or reliance on listings</li>
              <li>Losses, damages, or injuries arising from use of the Platform</li>
            </ul>
            <p>CBD EXC&apos;s total liability, if any, shall not exceed the amount paid by an advertiser to CBD EXC in the preceding 12 months.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">13. Indemnification</h2>
            <p className="mb-4">You agree to indemnify and hold harmless CBD EXC from claims arising out of:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>Your use of the Platform</li>
              <li>Your submitted content</li>
              <li>Your violation of these Terms</li>
              <li>Your violation of applicable laws</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">14. Termination & Removal</h2>
            <p className="mb-4">CBD EXC reserves the right to:</p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>Remove listings</li>
              <li>Suspend or terminate subscriptions</li>
              <li>Block access to the Platform</li>
            </ul>
            <p>…at its sole discretion, particularly for compliance, safety, or legal concerns.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">15. Privacy</h2>
            <p>
              Use of the Platform is also governed by our <span className="font-semibold">Privacy Policy</span>, which explains how personal and business information is collected, used, and shared.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">16. Changes to These Terms</h2>
            <p className="mb-4">CBD EXC may update these Terms at any time.</p>
            <p>Changes become effective upon posting. Continued use constitutes acceptance.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-4">17. Governing Law</h2>
            <p>These Terms are governed by the laws of <span className="font-semibold text-green-600">NEW YORK</span>, without regard to conflict-of-law principles.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
