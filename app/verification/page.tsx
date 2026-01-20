"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Verification() {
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
        <h1 className="text-4xl font-bold text-green-600 mb-8">✅ Verification & Compliance</h1>

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-green-600 mb-4">Why verification exists</h2>
          <p className="text-black mb-6">
            CBD EXC is a directory built on trust. To protect visitors and legitimate businesses, we verify paid listings.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-green-600 mb-4">What we require</h2>
          <p className="text-black mb-4">Dispensary / Company applicants must submit:</p>
          <ul className="list-disc list-inside space-y-2 text-black mb-6">
            <li>Legal business name</li>
            <li>Operating address (if applicable)</li>
            <li>Contact person + email + phone</li>
            <li>Website</li>
            <li><span className="font-semibold text-green-600">License number / authorization ID</span></li>
            <li>Issuing authority (state/province/agency)</li>
            <li>Proof document upload (optional but may be required)</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-green-600 mb-4">Review process</h2>
          <ol className="list-decimal list-inside space-y-2 text-black">
            <li>Submission received</li>
            <li>Manual review (1–3 business days suggested text)</li>
            <li>Approved → Verified badge applied</li>
            <li>Not approved → request more info / refund policy rules (your choice)</li>
          </ol>
        </section>
      </div>
    </div>
  );
}
