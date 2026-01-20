import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-bold text-green-600 mb-4">CBD EXC</h3>
            <p className="text-black text-sm">
              Find verified cannabis dispensaries & brands — in one place.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-black mb-4">Directories</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/dispensaries" className="text-black hover:text-green-600 text-sm focus:outline-none">
                  Dispensaries
                </Link>
              </li>
              <li>
                <Link href="/companies" className="text-black hover:text-green-600 text-sm focus:outline-none">
                  Cannabis Companies
                </Link>
              </li>
              <li>
                <Link href="/articles" className="text-black hover:text-green-600 text-sm focus:outline-none">
                  Articles
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-black mb-4">Business</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/advertise" className="text-black hover:text-green-600 text-sm focus:outline-none">
                  Advertise
                </Link>
              </li>
              <li>
                <Link href="/verification" className="text-black hover:text-green-600 text-sm focus:outline-none">
                  Verification
                </Link>
              </li>
              <li>
                <Link href="/advertiser-agreement" className="text-black hover:text-green-600 text-sm focus:outline-none">
                  Advertiser Agreement
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-black mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/terms" className="text-black hover:text-green-600 text-sm focus:outline-none">
                  Terms & Disclosures
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-black hover:text-green-600 text-sm focus:outline-none">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-black hover:text-green-600 text-sm focus:outline-none">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-black hover:text-green-600 text-sm focus:outline-none">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-200 text-center text-sm text-black">
          <p>CBD EXC is a directory platform. We do not sell cannabis products. Availability and legality vary by jurisdiction.</p>
          <p className="mt-2">© {new Date().getFullYear()} CBD Exchange (CBD EXC). All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
