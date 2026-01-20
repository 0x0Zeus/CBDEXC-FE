"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-2xl font-bold text-green-600 hover:text-green-700 focus:outline-none">
            CBD EXC
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            <Link href="/" className="text-black hover:text-green-600 font-medium focus:outline-none">
              Home
            </Link>
            <Link href="/dispensaries" className="text-black hover:text-green-600 font-medium focus:outline-none">
              Dispensaries
            </Link>
            <Link href="/companies" className="text-black hover:text-green-600 font-medium focus:outline-none">
              Cannabis Companies
            </Link>
            <Link href="/advertise" className="text-black hover:text-green-600 font-medium focus:outline-none">
              Advertise
            </Link>
            <Link href="/articles" className="text-black hover:text-green-600 font-medium focus:outline-none">
              Articles
            </Link>
            <Link href="/verification" className="text-black hover:text-green-600 font-medium focus:outline-none">
              Verification
            </Link>
            <Link href="/faq" className="text-black hover:text-green-600 font-medium focus:outline-none">
              FAQ
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-black"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href="/" className="block py-2 text-black hover:text-green-600 focus:outline-none">
              Home
            </Link>
            <Link href="/dispensaries" className="block py-2 text-black hover:text-green-600 focus:outline-none">
              Dispensaries
            </Link>
            <Link href="/companies" className="block py-2 text-black hover:text-green-600 focus:outline-none">
              Cannabis Companies
            </Link>
            <Link href="/advertise" className="block py-2 text-black hover:text-green-600 focus:outline-none">
              Advertise
            </Link>
            <Link href="/articles" className="block py-2 text-black hover:text-green-600 focus:outline-none">
              Articles
            </Link>
            <Link href="/verification" className="block py-2 text-black hover:text-green-600 focus:outline-none">
              Verification
            </Link>
            <Link href="/faq" className="block py-2 text-black hover:text-green-600 focus:outline-none">
              FAQ
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
