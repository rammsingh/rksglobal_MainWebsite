import React from "react";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";

const SECTIONS = [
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
      "Shop No. 124, 5th Floor, Gaur World Smart Street, Greater Noida West, Noida, Uttar Pradesh – 201009, India",
      "Email: contact@rksglobal.co.in",
      "Phone: +91 9990868394",
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />

      <main className="flex-1 pt-32 pb-24">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl">
          {/* Header */}
          <div className="mb-12">
            <span className="mono-label text-xs text-primary uppercase tracking-widest">Legal</span>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mt-3 mb-4">Terms &amp; Conditions</h1>
            <p className="text-muted-foreground text-sm">
              Effective Date: <span className="mono-label">01 January 2025</span>
            </p>
            <p className="text-muted-foreground mt-4 leading-relaxed max-w-2xl">
              Please read these Terms and Conditions carefully before using the RKS Global AI Consulting
              website. By accessing this site, you agree to be bound by the terms set out below.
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
