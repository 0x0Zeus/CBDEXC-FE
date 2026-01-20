"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function FAQ() {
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
        <h1 className="text-4xl font-bold text-green-600 mb-8">❓ FAQ</h1>

        <div className="space-y-8">
          <div>
            <h2 className="text-xl font-bold text-green-600 mb-2">Do you sell cannabis or CBD products?</h2>
            <p className="text-black">No. CBD EXC is a directory and advertising platform only.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-green-600 mb-2">Why do I need to verify my age?</h2>
            <p className="text-black">This site contains cannabis-related business listings and is restricted to users 21+.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-green-600 mb-2">How do you verify businesses?</h2>
            <p className="text-black">Advertisers submit a license/authorization number and supporting details for review.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-green-600 mb-2">Are all listings verified?</h2>
            <p className="text-black">Featured/advertising listings require verification. Some free/basic directory entries may exist until claimed.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-green-600 mb-2">Can I cancel my subscription?</h2>
            <p className="text-black">Yes. Plans renew monthly until canceled (spell out cancellation timing).</p>
          </div>
        </div>
      </div>
    </div>
  );
}
