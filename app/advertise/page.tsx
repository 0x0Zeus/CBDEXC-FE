"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Advertise() {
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-green-600 mb-8">📺 Advertise on CBD EXC</h1>

        {/* Dispensary Advertising */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-green-600 mb-6">Dispensary Advertising</h2>
          
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="border-2 border-green-600 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-green-600 mb-4">Basic — $75/month</h3>
              <ul className="space-y-3 text-black">
                <li>✓ Standard profile listing</li>
                <li>✓ Search visibility in directory</li>
                <li>✓ Up to 5 category tags</li>
                <li>✓ Contact button + website/menu link</li>
                <li>✓ Basic analytics (profile views)</li>
              </ul>
              <Link
                href="/dispensaries/add"
                className="block mt-6 px-6 py-3 bg-green-600 text-white font-semibold rounded hover:bg-green-700 transition text-center"
              >
                Get Started
              </Link>
            </div>

            <div className="border-2 border-green-600 rounded-lg p-8 bg-green-50">
              <h3 className="text-2xl font-bold text-green-600 mb-4">Premium — $145/month</h3>
              <p className="text-black font-semibold mb-3">Everything in Basic, plus:</p>
              <ul className="space-y-3 text-black">
                <li>✓ Featured placement near top</li>
                <li>✓ &quot;Premium&quot; highlight badge</li>
                <li>✓ Up to 15 category tags</li>
                <li>✓ Enhanced description sections</li>
                <li>✓ Priority support</li>
                <li>✓ Expanded analytics (views + clicks)</li>
              </ul>
              <Link
                href="/dispensaries/add"
                className="block mt-6 px-6 py-3 bg-green-600 text-white font-semibold rounded hover:bg-green-700 transition text-center"
              >
                Get Started
              </Link>
            </div>
          </div>
        </section>

        {/* Cannabis Company Advertising */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-green-600 mb-6">Cannabis Company Advertising</h2>
          
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="border-2 border-green-600 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-green-600 mb-4">Basic — $125/month</h3>
              <ul className="space-y-3 text-black">
                <li>✓ Standard company profile</li>
                <li>✓ Category placement</li>
                <li>✓ Up to 8 tags</li>
                <li>✓ Contact + website link</li>
                <li>✓ Basic analytics</li>
              </ul>
              <Link
                href="/companies/add"
                className="block mt-6 px-6 py-3 bg-green-600 text-white font-semibold rounded hover:bg-green-700 transition text-center"
              >
                Get Started
              </Link>
            </div>

            <div className="border-2 border-green-600 rounded-lg p-8 bg-green-50">
              <h3 className="text-2xl font-bold text-green-600 mb-4">Premium — $200/month</h3>
              <p className="text-black font-semibold mb-3">Everything in Basic, plus:</p>
              <ul className="space-y-3 text-black">
                <li>✓ Featured placement at top of company listings</li>
                <li>✓ Premium highlight badge</li>
                <li>✓ Up to 20 tags</li>
                <li>✓ Extended profile sections (products/services, regions served)</li>
                <li>✓ Priority verification review</li>
                <li>✓ Expanded analytics</li>
              </ul>
              <Link
                href="/companies/add"
                className="block mt-6 px-6 py-3 bg-green-600 text-white font-semibold rounded hover:bg-green-700 transition text-center"
              >
                Get Started
              </Link>
            </div>
          </div>
        </section>

        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-8">
          <p className="text-black">
            <span className="font-semibold">Important:</span> All paid plans require <span className="font-semibold text-green-600">license/authorization verification</span>.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 justify-center mb-8">
          <Link
            href="/dispensaries/add"
            className="px-6 py-3 bg-green-600 text-white font-semibold rounded hover:bg-green-700 transition"
          >
            Advertise as a Dispensary
          </Link>
          <Link
            href="/companies/add"
            className="px-6 py-3 bg-green-600 text-white font-semibold rounded hover:bg-green-700 transition"
          >
            Advertise as a Cannabis Company
          </Link>
        </div>

        <div className="text-center mt-8 pt-8 border-t border-gray-200">
          <p className="text-black mb-4">
            By advertising on CBD EXC, you agree to our Advertiser Agreement.
          </p>
          <Link
            href="/advertiser-agreement"
            className="text-green-600 hover:text-green-700 font-semibold underline focus:outline-none"
          >
            Review Advertiser Agreement
          </Link>
        </div>
      </div>
    </div>
  );
}
