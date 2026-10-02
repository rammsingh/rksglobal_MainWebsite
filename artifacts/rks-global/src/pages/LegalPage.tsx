import React from "react";
import { useLocation } from "wouter";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";

const PRIVACY_SECTIONS = [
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
      "Office No. 124, 5th Floor, Gaur World Smart Street, Near Gaur Murti Chowk, Greater Noida West, Uttar Pradesh – 201009, India",
      "Email: contact@rksglobal.co.in | Phone: +91 9990868394",
    ],
  },
];

const TERMS_SECTIONS = [
  {
    title: "1. Acceptance of Terms",
    content: [
      "By accessing or using the website of RKS Global AI Consulting Pvt. Ltd. (\"Company\", \"we\", \"our\", or \"us\"), you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, you must not use this website.",
    ],
  },
  {
    title: "2. Use of Website",
    content: [
      "This website is provided for informational purposes about our services. You agree to use it only for lawful purposes and in a manner that does not infringe the rights of others or restrict their use of the site.",
      "You must not: transmit unsolicited communications, attempt to gain unauthorized access to any part of the site, introduce malicious code, or use the site for any fraudulent or unlawful purpose.",
    ],
  },
  {
    title: "3. Intellectual Property",
    content: [
      "All content on this website — including text, graphics, logos, icons, images, and software — is the property of RKS Global AI Consulting Pvt. Ltd. and is protected under applicable Indian and international intellectual property laws.",
      "You may not reproduce, distribute, modify, or create derivative works of any content without our prior written consent.",
    ],
  },
  {
    title: "4. Services and Engagements",
    content: [
      "Information on this website does not constitute a binding offer to provide services. All service engagements are governed by a separate, mutually executed Statement of Work (SOW) or service agreement.",
      "We reserve the right to accept or decline any project inquiry at our sole discretion.",
    ],
  },
  {
    title: "5. Accuracy of Information",
    content: [
      "We endeavor to keep the information on this website accurate and up to date; however, we make no representations or warranties of any kind, express or implied, regarding the completeness, accuracy, or suitability of the information for any particular purpose.",
      "Content on this site may be changed or updated without notice.",
    ],
  },
  {
    title: "6. Limitation of Liability",
    content: [
      "To the fullest extent permitted by applicable law, RKS Global AI Consulting Pvt. Ltd. shall not be liable for any direct, indirect, incidental, consequential, or punitive damages arising out of your use of or inability to use this website or its content.",
      "We are not responsible for any loss or damage caused by viruses or other technologically harmful material transmitted through the site.",
    ],
  },
  {
    title: "7. Third-Party Links",
    content: [
      "This website may contain links to third-party websites. These links are provided for your convenience only. We have no control over the content of those sites and accept no responsibility for them or for any loss or damage that may arise from your use of them.",
    ],
  },
  {
    title: "8. Privacy",
    content: [
      "Your use of this website is also governed by our Privacy Policy, which is incorporated into these Terms and Conditions by reference. Please review our Privacy Policy to understand our practices.",
    ],
  },
  {
    title: "9. Governing Law and Jurisdiction",
    content: [
      "These Terms and Conditions are governed by and construed in accordance with the laws of India. Any disputes arising in connection with these terms shall be subject to the exclusive jurisdiction of the courts located in Gautam Buddha Nagar, Uttar Pradesh, India.",
    ],
  },
  {
    title: "10. Modifications",
    content: [
      "We reserve the right to modify these Terms and Conditions at any time. Updated terms will be posted on this page with a revised effective date. Continued use of the website after modifications constitutes your acceptance of the revised terms.",
    ],
  },
  {
    title: "11. Contact Us",
    content: [
      "For questions about these Terms and Conditions, please contact us:",
      "RKS Global AI Consulting Pvt. Ltd.",
      "Office No. 124, 5th Floor, Gaur World Smart Street, Near Gaur Murti Chowk, Greater Noida West, Uttar Pradesh – 201009, India",
      "Email: contact@rksglobal.co.in | Phone: +91 9990868394",
    ],
  },
];

type Tab = "privacy" | "terms";

export default function LegalPage() {
  const [location, navigate] = useLocation();
  const active: Tab = location === "/terms" ? "terms" : "privacy";

  const sections = active === "privacy" ? PRIVACY_SECTIONS : TERMS_SECTIONS;
  const title = active === "privacy" ? "Privacy Policy" : "Terms & Conditions";
  const intro =
    active === "privacy"
      ? "RKS Global AI Consulting Pvt. Ltd. is committed to protecting your privacy. This policy explains how we collect, use, disclose, and safeguard your information when you visit our website or interact with us."
      : "Please read these Terms and Conditions carefully before using the RKS Global AI Consulting website. By accessing this site, you agree to be bound by the terms set out below.";

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />

      <main className="flex-1 pt-32 pb-24">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl">

          {/* Header */}
          <div className="mb-8">
            <span className="mono-label text-xs text-primary uppercase tracking-widest">Legal</span>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mt-3 mb-2">Legal Documents</h1>
            <p className="text-muted-foreground text-sm">
              Effective Date: <span className="mono-label">01 January 2025</span>
            </p>
          </div>

          {/* Tab switcher */}
          <div className="flex gap-1 p-1 rounded-lg bg-card border border-border w-fit mb-10">
            {(["privacy", "terms"] as Tab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => navigate(tab === "terms" ? "/terms" : "/privacy-policy")}
                aria-pressed={active === tab}
                className={`px-5 py-2 rounded-md text-sm font-medium transition-all ${
                  active === tab
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab === "privacy" ? "Privacy Policy" : "Terms & Conditions"}
              </button>
            ))}
          </div>

          {/* Active section header */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-3">{title}</h2>
            <p className="text-muted-foreground leading-relaxed text-sm max-w-2xl">{intro}</p>
          </div>

          <div className="h-px bg-border mb-10" />

          {/* Content sections */}
          <div className="space-y-10">
            {sections.map(({ title: sTitle, content }) => (
              <section key={sTitle}>
                <h3 className="text-base font-semibold text-foreground mb-3">{sTitle}</h3>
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
