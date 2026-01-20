"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Companies() {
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
        <h1 className="text-4xl font-bold text-green-600 mb-8">🌿 Cannabis Companies Directory</h1>

        {/* Filters */}
        <div className="bg-gray-50 p-6 rounded-lg mb-8">
          <h2 className="text-xl font-bold text-green-600 mb-4">Filters</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-black font-semibold mb-2">Category</label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded text-black">
                <option>All Categories</option>
                <option>Brand</option>
                <option>Manufacturer</option>
                <option>Distributor</option>
                <option>Processor</option>
                <option>Farm</option>
                <option>Accessories</option>
                <option>Software</option>
                <option>Marketing</option>
                <option>Logistics</option>
              </select>
            </div>
            <div>
              <label className="block text-black font-semibold mb-2">Region Served</label>
              <input
                type="text"
                placeholder="Enter region"
                className="w-full px-4 py-2 border border-gray-300 rounded text-black"
              />
            </div>
            <div className="flex items-center">
              <input type="checkbox" id="verifiedOnly" className="mr-2" />
              <label htmlFor="verifiedOnly" className="text-black">Verified only</label>
            </div>
            <div className="flex items-center">
              <input type="checkbox" id="premiumFirst" className="mr-2" />
              <label htmlFor="premiumFirst" className="text-black">Premium featured first</label>
            </div>
          </div>
        </div>

        {/* Directory Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {/* Example card */}
          <div className="border border-gray-300 rounded-lg p-6 hover:shadow-lg transition">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xl font-bold text-green-600">Example Company</h3>
              <span className="bg-green-100 text-green-800 text-xs font-semibold px-2 py-1 rounded">Verified</span>
            </div>
            <p className="text-black text-sm mb-2">Category: Brand</p>
            <p className="text-black text-sm mb-4">Company overview...</p>
            <div className="flex gap-2">
              <a href="#" className="text-green-600 hover:underline text-sm">Website</a>
              <button className="text-green-600 hover:underline text-sm">Contact</button>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/companies/add"
            className="inline-block px-6 py-3 bg-green-600 text-white font-semibold rounded hover:bg-green-700 transition"
          >
            Add Your Company Profile
          </Link>
        </div>
      </div>
    </div>
  );
}
