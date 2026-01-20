"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import LatestNews from "@/components/LatestNews";

export default function Home() {
  const router = useRouter();
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    // Check if age has been verified (stored in sessionStorage)
    const ageVerified = sessionStorage.getItem("ageVerified") === "true";
    if (!ageVerified) {
      router.push("/age-verification");
    } else {
      setVerified(true);
    }
  }, [router]);

  if (!verified) {
    return null;
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl md:text-5xl font-bold text-green-600 mb-6">
          CBD EXC — CBD Exchange
        </h1>
        <p className="text-xl text-black mb-4">
          Discover verified cannabis dispensaries and cannabis companies.
        </p>
        <p className="text-lg text-black mb-8 max-w-3xl">
          Search, browse, and compare <span className="font-semibold text-green-600">licensed businesses</span> with profiles designed to help you find what you need faster—whether you&apos;re looking for a local dispensary or a trusted cannabis brand.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link
            href="/dispensaries"
            className="px-6 py-3 bg-green-600 text-white font-semibold rounded hover:bg-green-700 transition"
          >
            Browse Dispensaries
          </Link>
          <Link
            href="/companies"
            className="px-6 py-3 bg-green-600 text-white font-semibold rounded hover:bg-green-700 transition"
          >
            Browse Companies
          </Link>
          <Link
            href="/advertise"
            className="px-6 py-3 bg-green-600 text-white font-semibold rounded hover:bg-green-700 transition"
          >
            Advertise
          </Link>
        </div>
      </section>

      <hr className="border-gray-300 my-8" />

      {/* Two Ways to Explore */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-green-600 mb-8">Two Ways to Explore</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-green-600 mb-4">🏪 Dispensaries</h3>
            <p className="text-black">
              Find dispensaries by location, products, and services. View verified business details, links, hours, and contact info.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-green-600 mb-4">🌿 Cannabis Companies</h3>
            <p className="text-black">
              Explore cannabis brands, producers, processors, wholesalers, and service providers. Learn what they offer and how to contact them.
            </p>
          </div>
        </div>
      </section>

      <hr className="border-gray-300 my-8" />

      {/* Verified Listings */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-green-600 mb-6">Verified Listings</h2>
        <p className="text-black mb-4">
          CBD EXC prioritizes authenticity. Paid advertisers must submit:
        </p>
        <ul className="list-disc list-inside space-y-2 text-black mb-4">
          <li>Business details</li>
          <li>License/authorization number</li>
          <li>Supporting documentation as needed</li>
        </ul>
        <p className="text-black">
          Profiles may display a <span className="font-semibold text-green-600">&quot;Verified&quot;</span> badge once approved.
        </p>
      </section>

      <hr className="border-gray-300 my-8" />

      {/* Latest News Section */}
      <LatestNews />

      <hr className="border-gray-300 my-8" />

      {/* For Businesses */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-green-600 mb-4">For Businesses: Get Discovered</h2>
        <p className="text-black mb-6">
          Increase visibility with Basic or Premium placements.
        </p>
        <Link
          href="/advertise"
          className="inline-block px-6 py-3 bg-green-600 text-white font-semibold rounded hover:bg-green-700 transition"
        >
          View Advertising Plans
        </Link>
      </section>
    </div>
  );
}
