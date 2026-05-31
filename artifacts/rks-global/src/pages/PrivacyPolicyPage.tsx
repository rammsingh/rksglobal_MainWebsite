import React from "react";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";

const SECTIONS = [
  {
    title: "1. Information We Collect",
    content: [
      "When you visit our website or submit an inquiry, we may collect the following types of information:",
      "Personal identification information: name, email address, phone number, and company name provided voluntarily through our contact forms.",
      "Usage data: IP address, browser type, pages visited, time spent on pages, and referring URLs — collected automatically via standard web server logs and analytics tools.",
      "Communication data: messages, questions, or project details you share with us via email or the contact form.",
    ],
  },
  {
    title: "2. How We Use Your Information",
    content: [
      "We use the information collected solely for legitimate business purposes, including:",
      "Responding to your inquiries and providing information about our services.",
      "Sending project proposals, quotes, or follow-up communications you have requested.",
      "Improving our website, services, and user experience.",
      "Complying with applicable legal obligations under Indian law, including the Information Technology Act, 2000 and its rules.",
      "We do not sell, rent, or trade your personal information to third parties.",
    ],
  },
  {
    title: "3. Data Sharing",
    content: [
      "We may share your information with trusted third-party service providers who assist us in operating our website or conducting our business — strictly under confidentiality agreements. These may include cloud hosting providers, email service providers, and analytics platforms.",
      "We may disclose information when required by law, court order, or government authority.",
    ],
  },
  {
    title: "4. Data Retention",
    content: [
      "We retain your personal data only for as long as necessary to fulfill the purposes for which it was collected, or as required by applicable law. Inquiry data is typically retained for a period of three years unless a business relationship is established.",
    ],
  },
  {
    title: "5. Cookies",
    content: [
      "Our website may use cookies and similar tracking technologies to enhance your browsing experience. Cookies are small files stored on your device that help us understand how visitors use our site.",
      "You may configure your browser to refuse cookies; however, some features of the site may not function correctly as a result.",
    ],
  },
  {
    title: "6. Data Security",
    content: [
      "We implement industry-standard technical and organizational measures to protect your personal data against unauthorized access, disclosure, alteration, or destruction. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.",
    ],
  },
  {
    title: "7. Your Rights",
    content: [
      "You have the right to access, correct, or request deletion of personal information we hold about you. To exercise these rights, contact us at contact@rksglobal.co.in. We will respond within 30 days.",
    ],
  },
  {
    title: "8. Third-Party Links",
    content: [
      "Our website may contain links to external websites. We are not responsible for the privacy practices or content of those sites and encourage you to review their privacy policies independently.",
    ],
  },
  {
    title: "9. Changes to This Policy",
    content: [
      "We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated effective date. Continued use of our website after changes constitutes your acceptance of the updated policy.",
    ],
  },
  {
    title: "10. Contact Us",
    content: [
      "If you have any questions or concerns about this Privacy Policy, please contact us:",
      "RKS Global AI Consulting Pvt. Ltd.",
      "Shop No. 124, 5th Floor, Gaur World Smart Street, Greater Noida West, Noida, Uttar Pradesh – 201009, India",
      "Email: contact@rksglobal.co.in",
      "Phone: +91 9990868394",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />

      <main className="flex-1 pt-32 pb-24">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl">
          {/* Header */}
          <div className="mb-12">
            <span className="mono-label text-xs text-primary uppercase tracking-widest">Legal</span>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mt-3 mb-4">Privacy Policy</h1>
            <p className="text-muted-foreground text-sm">
              Effective Date: <span className="mono-label">01 January 2025</span>
            </p>
            <p className="text-muted-foreground mt-4 leading-relaxed max-w-2xl">
              RKS Global AI Consulting Pvt. Ltd. ("we", "our", or "us") is committed to protecting
              your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard
              your information when you visit our website or interact with us.
            </p>
          </div>

          {/* Divider */}
          <div className="h-px bg-border mb-12" />

          {/* Sections */}
          <div className="space-y-10">
            {SECTIONS.map(({ title, content }) => (
              <section key={title}>
                <h2 className="text-lg font-semibold text-foreground mb-3">{title}</h2>
                <div className="space-y-2">
                  {content.map((para, i) => (
                    <p key={i} className="text-muted-foreground leading-relaxed text-sm">
                      {para}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
