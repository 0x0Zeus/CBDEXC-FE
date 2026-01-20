"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import emailjs from "@emailjs/browser";
import { Loader2, CheckCircle, XCircle } from "lucide-react";

export default function AddCompany() {
  const router = useRouter();
  const [verified, setVerified] = useState(false);
  const [formData, setFormData] = useState({
    companyName: "",
    companyType: "",
    regionServed: "",
    contactName: "",
    role: "",
    email: "",
    phone: "",
    website: "",
    description: "",
    licenseNumber: "",
    issuingAuthority: "",
    plan: "basic",
  });
  const [file, setFile] = useState<File | null>(null);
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

  useEffect(() => {
    // Initialize EmailJS
    emailjs.init("YqhHimx4WJvVTMIXU");
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setNotification({ type: null, message: "" });

    try {
      // Check file size - EmailJS has a 50KB limit for total payload
      const MAX_FILE_SIZE = 40 * 1024; // 40KB to leave room for other data
      let fileToSend: File | null = null;
      let fileSizeWarning = "";

      if (file) {
        if (file.size > MAX_FILE_SIZE) {
          fileSizeWarning = `\n\nNote: A proof document (${file.name}, ${(file.size / 1024).toFixed(1)}KB) was uploaded but could not be attached due to size limitations. Please send it separately or contact us directly.`;
          // Remove file from form to avoid exceeding size limit
          fileToSend = null;
        } else {
          fileToSend = file;
        }
      }

      // Format the message with all form data
      const planName = formData.plan === "basic" ? "Basic ($125/month)" : "Premium ($200/month)";
      
      const message = `
New Cannabis Company Application

Company Information:
- Company Name: ${formData.companyName}
- Company Type: ${formData.companyType}
- Region Served: ${formData.regionServed}
- Website: ${formData.website}
- Description: ${formData.description}

Contact Information:
- Contact Name: ${formData.contactName}
- Role: ${formData.role}
- Email: ${formData.email}
- Phone: ${formData.phone}

Verification Information:
- License/Authorization Number: ${formData.licenseNumber}
- Issuing Authority: ${formData.issuingAuthority}
${file ? `- Proof Document: ${file.name}${fileToSend ? " (attached)" : fileSizeWarning}` : ""}

Subscription:
- Plan: ${planName}${fileSizeWarning}
      `.trim();

      // Use sendForm for small files, send for large files (without attachment)
      if (fileToSend) {
        // File is small enough, use sendForm to include attachment
        // Update hidden message input before sending
        const formElement = document.getElementById("company-form") as HTMLFormElement;
        const messageInput = document.querySelector('#company-form input[name="message"]') as HTMLInputElement;
        if (messageInput) {
          messageInput.value = message;
        } else {
          // Create message input if it doesn't exist
          const hiddenMessage = document.createElement('input');
          hiddenMessage.type = 'hidden';
          hiddenMessage.name = 'message';
          hiddenMessage.value = message;
          formElement.appendChild(hiddenMessage);
        }

        // Update reply_to hidden input
        const replyToInput = document.querySelector('#company-form input[name="reply_to"]') as HTMLInputElement;
        if (replyToInput) {
          replyToInput.value = formData.email;
        } else {
          const hiddenReplyTo = document.createElement('input');
          hiddenReplyTo.type = 'hidden';
          hiddenReplyTo.name = 'reply_to';
          hiddenReplyTo.value = formData.email;
          formElement.appendChild(hiddenReplyTo);
        }

        await emailjs.sendForm(
          "service_sfn99yn",
          "template_weetxsy",
          formElement,
          {
            publicKey: "YqhHimx4WJvVTMIXU",
          }
        );
      } else {
        // File is too large or no file, use send without attachment
        const templateParams = {
          name: "CBDEXC",
          recipient: "info@xgepro.com",
          from_name: formData.contactName,
          email: formData.email,
          phone_number: formData.phone,
          company: formData.companyName,
          reply_to: formData.email,
          message: message,
          logoUrl: "https://www.ingagin.com/logo.png",
          logoLink: "https://www.ingagin.com/",
          logoString: "CBDEXC",
        };
        
        await emailjs.send(
          "service_sfn99yn",
          "template_weetxsy",
          templateParams
        );
      }

      setNotification({
        type: "success",
        message: "Application submitted successfully! We will review your application and get back to you soon.",
      });

      // Reset form
      setFormData({
        companyName: "",
        companyType: "",
        regionServed: "",
        contactName: "",
        role: "",
        email: "",
        phone: "",
        website: "",
        description: "",
        licenseNumber: "",
        issuingAuthority: "",
        plan: "basic",
      });
      setFile(null);
    } catch (error) {
      console.error("Error sending email:", error);
      setNotification({
        type: "error",
        message: "Failed to submit application. Please try again or contact us directly.",
      });
    } finally {
      setLoading(false);
    }
  };

  if (!verified) return null;

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-green-600 mb-8">Add Your Company Profile</h1>

        <form id="company-form" onSubmit={handleSubmit} className="space-y-6">
          {/* Hidden inputs for EmailJS template variables */}
          <input type="hidden" name="name" value="CBDEXC" />
          <input type="hidden" name="recipient" value="info@xgepro.com" />
          <input type="hidden" name="logoUrl" value="https://www.ingagin.com/logo.png" />
          <input type="hidden" name="logoLink" value="https://www.ingagin.com/" />
          <input type="hidden" name="logoString" value="CBDEXC" />
          
          <div>
            <label className="block text-black font-semibold mb-2">Company Name *</label>
            <input
              type="text"
              name="company"
              required
              value={formData.companyName}
              onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded text-black"
            />
          </div>

          <div>
            <label className="block text-black font-semibold mb-2">Company Type (brand/manufacturer/etc.) *</label>
            <select
              required
              value={formData.companyType}
              onChange={(e) => setFormData({ ...formData, companyType: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded text-black"
            >
              <option value="">Select Type</option>
              <option value="brand">Brand</option>
              <option value="manufacturer">Manufacturer</option>
              <option value="distributor">Distributor</option>
              <option value="processor">Processor</option>
              <option value="farm">Farm</option>
              <option value="accessories">Accessories</option>
              <option value="software">Software</option>
              <option value="marketing">Marketing</option>
              <option value="logistics">Logistics</option>
            </select>
          </div>

          <div>
            <label className="block text-black font-semibold mb-2">Region Served *</label>
            <input
              type="text"
              required
              value={formData.regionServed}
              onChange={(e) => setFormData({ ...formData, regionServed: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded text-black"
              placeholder="e.g., California, Colorado, Nationwide"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-black font-semibold mb-2">Contact Name *</label>
              <input
                type="text"
                name="from_name"
                required
                value={formData.contactName}
                onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded text-black"
              />
            </div>
            <div>
              <label className="block text-black font-semibold mb-2">Role *</label>
              <input
                type="text"
                required
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded text-black"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-black font-semibold mb-2">Email *</label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded text-black"
              />
            </div>
            <div>
              <label className="block text-black font-semibold mb-2">Phone *</label>
              <input
                type="tel"
                name="phone_number"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded text-black"
              />
            </div>
          </div>

          <div>
            <label className="block text-black font-semibold mb-2">Website *</label>
            <input
              type="url"
              required
              value={formData.website}
              onChange={(e) => setFormData({ ...formData, website: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded text-black"
            />
          </div>

          <div>
            <label className="block text-black font-semibold mb-2">Description of Products/Services (no medical claims) *</label>
            <textarea
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded text-black"
            />
          </div>

          <div>
            <label className="block text-black font-semibold mb-2">License/Authorization Number *</label>
            <input
              type="text"
              required
              value={formData.licenseNumber}
              onChange={(e) => setFormData({ ...formData, licenseNumber: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded text-black"
            />
          </div>

          <div>
            <label className="block text-black font-semibold mb-2">Issuing Authority *</label>
            <input
              type="text"
              required
              value={formData.issuingAuthority}
              onChange={(e) => setFormData({ ...formData, issuingAuthority: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded text-black"
            />
          </div>

          <div>
            <label className="block text-black font-semibold mb-2">Upload Proof (PDF/JPG) (optional but may be required)</label>
            <input
              type="file"
              name="attachment"
              id="attachment"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={(e) => {
                const selectedFile = e.target.files?.[0];
                if (selectedFile) {
                  const maxSize = 40 * 1024; // 40KB
                  if (selectedFile.size > maxSize) {
                    setNotification({
                      type: "error",
                      message: `File size (${(selectedFile.size / 1024).toFixed(1)}KB) exceeds the limit of 40KB. The email will be sent without the attachment, but we'll note that a file was uploaded.`,
                    });
                  }
                  setFile(selectedFile);
                }
              }}
              className="w-full px-4 py-2 border border-gray-300 rounded text-black"
              disabled={loading}
            />
            {file && (
              <p className={`text-sm mt-1 ${file.size > 40 * 1024 ? 'text-orange-600' : 'text-green-600'}`}>
                Selected: {file.name} ({(file.size / 1024).toFixed(1)}KB)
                {file.size > 40 * 1024 && " - File too large, will be noted in email"}
              </p>
            )}
            <p className="text-xs text-gray-500 mt-1">Accepted formats: PDF, JPG, JPEG, PNG (Max 40KB for attachment)</p>
          </div>

          <div>
            <label className="block text-black font-semibold mb-2">Plan Selection *</label>
            <select
              required
              value={formData.plan}
              onChange={(e) => setFormData({ ...formData, plan: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded text-black"
            >
              <option value="basic">Basic ($125/month)</option>
              <option value="premium">Premium ($200/month)</option>
            </select>
          </div>

          <div className="space-y-3">
            <div className="flex items-start">
              <input type="checkbox" id="auth1" required className="mt-1 mr-2" />
              <label htmlFor="auth1" className="text-black text-sm">
                I confirm I am authorized to represent this business. *
              </label>
            </div>
            <div className="flex items-start">
              <input type="checkbox" id="auth2" required className="mt-1 mr-2" />
              <label htmlFor="auth2" className="text-black text-sm">
                I confirm compliance with local laws. *
              </label>
            </div>
            <div className="flex items-start">
              <input type="checkbox" id="auth3" required className="mt-1 mr-2" />
              <label htmlFor="auth3" className="text-black text-sm">
                No medical claims will be made on my profile. *
              </label>
            </div>
          </div>

          {notification.type && (
            <div
              className={`p-4 rounded-lg flex items-center gap-3 ${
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

          <button
            type="submit"
            disabled={loading}
            className="w-full px-6 py-3 bg-green-600 text-white font-semibold rounded hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                <span>Submitting...</span>
              </>
            ) : (
              "Submit Application"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
