"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { basic_url } from "@/lib/config";
import { CheckCircle, XCircle, Loader2 } from "lucide-react";

interface FormData {
  user: string;
  email: string;
  message: string;
}

export default function Contact() {
  const router = useRouter();
  const [verified, setVerified] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    user: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  useEffect(() => {
    const ageVerified = sessionStorage.getItem("ageVerified") === "true";
    if (!ageVerified) {
      router.push("/age-verification");
    } else {
      setVerified(true);
    }
  }, [router]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear notification when user starts typing
    if (notification.type) {
      setNotification({ type: null, message: "" });
    }
  };

  const validateForm = (): boolean => {
    if (!formData.user.trim()) {
      setNotification({
        type: "error",
        message: "Please enter your name.",
      });
      return false;
    }
    if (!formData.email.trim()) {
      setNotification({
        type: "error",
        message: "Please enter your email address.",
      });
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setNotification({
        type: "error",
        message: "Please enter a valid email address.",
      });
      return false;
    }
    if (!formData.message.trim()) {
      setNotification({
        type: "error",
        message: "Please enter your message.",
      });
      return false;
    }
    if (formData.message.trim().length < 10) {
      setNotification({
        type: "error",
        message: "Message must be at least 10 characters long.",
      });
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotification({ type: null, message: "" });

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      // Encode URL parameters to handle special characters
      const encodedUser = encodeURIComponent(formData.user.trim());
      const encodedEmail = encodeURIComponent(formData.email.trim());
      const encodedMessage = encodeURIComponent(formData.message.trim());
      
      await axios.post(
        `${basic_url}contact_us/${encodedUser}/${encodedEmail}/${encodedMessage}`
      );
      
      setNotification({
        type: "success",
        message: "Message sent successfully! We'll get back to you soon.",
      });
      
      // Reset form
      setFormData({
        user: "",
        email: "",
        message: "",
      });
    } catch (error) {
      setNotification({
        type: "error",
        message: "Network error. Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  if (!verified) return null;

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-green-600 mb-8">Contact Us</h1>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Information */}
          <div>
            <h2 className="text-2xl font-bold text-green-600 mb-6">Get in Touch</h2>
            <p className="text-black mb-6">
              Have questions? We&apos;d love to hear from you. Send us a message and we&apos;ll respond as soon as possible.
            </p>
            <div className="space-y-4 text-black">
              <div>
                <h3 className="font-semibold text-green-600 mb-2">Email</h3>
                <p>support@cbdexc.com</p>
              </div>
              <div>
                <h3 className="font-semibold text-green-600 mb-2">Website</h3>
                <p>www.cbdexc.com</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-gray-50 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-green-600 mb-6">Send us a Message</h2>
            
            {notification.type && (
              <div
                className={`mb-6 p-4 rounded-lg flex items-center gap-3 ${
                  notification.type === "success"
                    ? "bg-green-50 border border-green-200 text-green-800"
                    : "bg-red-50 border border-red-200 text-red-800"
                }`}
              >
                {notification.type === "success" ? (
                  <CheckCircle className="h-5 w-5 flex-shrink-0" />
                ) : (
                  <XCircle className="h-5 w-5 flex-shrink-0" />
                )}
                <p className="text-sm font-medium">{notification.message}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="user" className="block text-black font-semibold mb-2">
                  Name <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  id="user"
                  name="user"
                  value={formData.user}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent"
                  placeholder="Your name"
                  required
                  disabled={loading}
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-black font-semibold mb-2">
                  Email <span className="text-red-600">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent"
                  placeholder="your.email@example.com"
                  required
                  disabled={loading}
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-black font-semibold mb-2">
                  Message <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent resize-none"
                  placeholder="Your message here..."
                  required
                  disabled={loading}
                />
                <p className="text-xs text-gray-500 mt-1">
                  Minimum 10 characters required
                </p>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 focus:outline-none"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  "Send Message"
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
