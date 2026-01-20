"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AgeVerification() {
  const router = useRouter();
  const [month, setMonth] = useState("");
  const [day, setDay] = useState("");
  const [year, setYear] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState("");

  const validateDate = (month: string, day: string, year: string): string | null => {
    const monthNum = parseInt(month);
    const dayNum = parseInt(day);
    const yearNum = parseInt(year);

    // Check if all fields are filled
    if (!month || !day || !year) {
      return "Please enter your complete birthdate.";
    }

    // Validate month
    if (monthNum < 1 || monthNum > 12) {
      return "Please enter a valid month (1-12).";
    }

    // Validate year
    const currentYear = new Date().getFullYear();
    if (yearNum < 1900 || yearNum > currentYear) {
      return `Please enter a valid year (1900-${currentYear}).`;
    }

    // Validate day based on month
    const daysInMonth = new Date(yearNum, monthNum, 0).getDate();
    if (dayNum < 1 || dayNum > daysInMonth) {
      const monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
      ];
      return `Please enter a valid day for ${monthNames[monthNum - 1]} (1-${daysInMonth}).`;
    }

    // Check if date is valid (handles edge cases like Feb 30)
    const birthDate = new Date(yearNum, monthNum - 1, dayNum);
    if (
      birthDate.getFullYear() !== yearNum ||
      birthDate.getMonth() !== monthNum - 1 ||
      birthDate.getDate() !== dayNum
    ) {
      return "Please enter a valid date.";
    }

    // Check if date is in the future
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (birthDate > today) {
      return "Birthdate cannot be in the future.";
    }

    return null;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!confirmed) {
      setError("Please confirm you are 21+ and will comply with local laws.");
      return;
    }

    // Validate date
    const dateError = validateDate(month, day, year);
    if (dateError) {
      setError(dateError);
      return;
    }

    const birthDate = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    if (age < 21) {
      setError("You must be 21 years or older to access this site.");
      return;
    }

    // Store verification in sessionStorage
    sessionStorage.setItem("ageVerified", "true");
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white border-2 border-green-600 rounded-lg p-8 shadow-lg">
        <h1 className="text-3xl font-bold text-green-600 mb-2">Enter CBD EXC</h1>
        <p className="text-black mb-6">
          You must be <span className="font-semibold text-green-600">21 years or older</span> to access this site.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-black font-semibold mb-2">Birthdate (Required)</label>
            <div className="grid grid-cols-3 gap-3">
              <input
                type="number"
                placeholder="Month"
                min="1"
                max="12"
                value={month}
                onChange={(e) => {
                  const value = e.target.value;
                  if (value === "" || (parseInt(value) >= 1 && parseInt(value) <= 12)) {
                    setMonth(value);
                    setError("");
                  }
                }}
                onBlur={(e) => {
                  const value = e.target.value;
                  if (value && (parseInt(value) < 1 || parseInt(value) > 12)) {
                    setError("Please enter a valid month (1-12).");
                  }
                }}
                className="px-4 py-2 border border-gray-300 rounded text-black focus:outline-none focus:ring-2 focus:ring-green-600"
                required
              />
              <input
                type="number"
                placeholder="Day"
                min="1"
                max="31"
                value={day}
                onChange={(e) => {
                  const value = e.target.value;
                  if (value === "" || (parseInt(value) >= 1 && parseInt(value) <= 31)) {
                    setDay(value);
                    setError("");
                  }
                }}
                onBlur={(e) => {
                  const value = e.target.value;
                  if (value && (parseInt(value) < 1 || parseInt(value) > 31)) {
                    setError("Please enter a valid day (1-31).");
                  } else if (month && year && value) {
                    const dateError = validateDate(month, value, year);
                    if (dateError) setError(dateError);
                  }
                }}
                className="px-4 py-2 border border-gray-300 rounded text-black focus:outline-none focus:ring-2 focus:ring-green-600"
                required
              />
              <input
                type="text"
                inputMode="numeric"
                placeholder="Year"
                maxLength={4}
                value={year}
                onChange={(e) => {
                  const value = e.target.value;
                  // Only allow digits
                  if (value === "" || /^\d+$/.test(value)) {
                    const currentYear = new Date().getFullYear();
                    const numValue = value === "" ? 0 : parseInt(value);
                    
                    // Allow empty, or if it's a valid year range
                    if (value === "" || (numValue >= 1900 && numValue <= currentYear) || value.length < 4) {
                      setYear(value);
                      setError("");
                    }
                  }
                }}
                onKeyDown={(e) => {
                  // Prevent non-numeric keys except backspace, delete, arrow keys, etc.
                  if (!/[0-9]/.test(e.key) && 
                      !['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab', 'Enter'].includes(e.key) &&
                      !(e.ctrlKey || e.metaKey)) {
                    e.preventDefault();
                  }
                }}
                onBlur={(e) => {
                  const value = e.target.value;
                  const currentYear = new Date().getFullYear();
                  if (value) {
                    const numValue = parseInt(value);
                    if (value.length !== 4) {
                      setError("Please enter a 4-digit year.");
                    } else if (numValue < 1900 || numValue > currentYear) {
                      setError(`Please enter a valid year (1900-${currentYear}).`);
                    } else if (month && day) {
                      const dateError = validateDate(month, day, value);
                      if (dateError) setError(dateError);
                    }
                  }
                }}
                className="px-4 py-2 border border-gray-300 rounded text-black focus:outline-none focus:ring-2 focus:ring-green-600"
                required
              />
            </div>
          </div>

          <div className="flex items-start">
            <input
              type="checkbox"
              id="confirm"
              checked={confirmed}
              onChange={(e) => setConfirmed(e.target.checked)}
              className="mt-1 mr-2 h-4 w-4 text-green-600 focus:ring-green-600 border-gray-300 rounded"
              required
            />
            <label htmlFor="confirm" className="text-black text-sm">
              I confirm I am 21+ and will comply with my local laws.
            </label>
          </div>

          {error && (
            <p className="text-red-600 text-sm">{error}</p>
          )}

          <div className="flex gap-4">
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-green-600 text-white font-semibold rounded hover:bg-green-700 transition"
            >
              Enter Site
            </button>
            <Link
              href="https://www.google.com"
              className="flex-1 px-6 py-3 bg-gray-200 text-black font-semibold rounded hover:bg-gray-300 transition text-center"
            >
              Exit
            </Link>
          </div>
        </form>

        <p className="text-xs text-black mt-6 text-center">
          CBD EXC is a directory platform. We do not sell cannabis products. Availability and legality vary by jurisdiction.
        </p>
      </div>
    </div>
  );
}
