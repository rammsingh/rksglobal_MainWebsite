import React, { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, MessageCircle, ChevronDown, CheckCircle2, ExternalLink } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { getWhatsAppUrl, WHATSAPP_DISPLAY, WHATSAPP_LINK } from "@/lib/contact";
import { saveInquiry } from "@/lib/inquiries";

const GLOBAL_OFFICES = [
  {
    flag: "IN",
    country: "India (HQ)",
    tz: "IST (UTC +5:30)",
    hours: "Mon–SUN, 12:00 AM – 9:00 PM IST",
    primary: true,
  },
  {
    flag: "US",
    country: "United States",
    tz: "EST / PST (UTC -5 / -8)",
    hours: "Available for calls during US business hours",
    primary: false,
  },
  {
    flag: "GB",
    country: "United Kingdom",
    tz: "GMT (UTC +0)",
    hours: "Available for calls during UK business hours",
    primary: false,
  },
  {
    flag: "AE",
    country: "UAE & GCC",
    tz: "GST (UTC +4)",
    hours: "Available for calls during Gulf business hours",
    primary: false,
  },
];

const FAQ = [
  {
    q: "How quickly can you start a new project?",
    a: "Most projects can begin within 1–2 weeks of signing. For urgent needs, we can fast-track onboarding to start in days.",
  },
  {
    q: "Do you work with international clients remotely?",
    a: "Yes. We serve clients in USA, UK, UAE, and across the globe fully remotely. Our IST timezone allows overlap with all major markets.",
  },
  {
    q: "What is your typical engagement model?",
    a: "We offer Time & Material (T&M), fixed-price project, and dedicated team (monthly retainer) models depending on your needs.",
  },
  {
    q: "Do you offer a free initial consultation?",
    a: "Absolutely. The first consultation is always free — we'll discuss your requirements, suggest an approach, and provide a scoping estimate.",
  },
];

function formatInquiryWhatsAppMessage(fields: {
  name: string;
  company?: string;
  email: string;
  mobile?: string;
  country?: string;
  service?: string;
  budget?: string;
  message: string;
}) {
  return [
    "Hello RKS Global, I would like to discuss a project.",
    `Name: ${fields.name || "Not provided"}`,
    `Company: ${fields.company || "Not provided"}`,
    `Email: ${fields.email || "Not provided"}`,
    `Mobile: ${fields.mobile || "Not provided"}`,
    `Country: ${fields.country || "Not provided"}`,
    `Service: ${fields.service || "Not selected"}`,
    `Budget: ${fields.budget || "Not provided"}`,
    `Message: ${fields.message || "Not provided"}`,
  ].join("\n");
}

export default function ContactPage() {
  const prefill = useMemo(() => {
    if (typeof window === "undefined") {
      return { service: "", message: "" };
    }
    const params = new URLSearchParams(window.location.search);
    const product = params.get("product")?.trim() ?? "";
    const plan = params.get("plan")?.trim() ?? "";
    const service = params.get("service")?.trim() ?? (product ? "Software Services & Products" : "");
    const message = product
      ? `Interested in ${product}${plan ? ` (${plan})` : ""}. Please share setup/download and licensing details.`
      : "";
    return { service, message };
  }, []);

  const formRef = useRef<HTMLFormElement>(null);
  const [submitState, setSubmitState] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [submitError, setSubmitError] = useState("");
  const [savedInquiryId, setSavedInquiryId] = useState<number | null>(null);
  const [recoveryUrl, setRecoveryUrl] = useState(WHATSAPP_LINK);

  const buildWhatsAppFromForm = (form: HTMLFormElement | null) => {
    if (!form) return WHATSAPP_LINK;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const company = String(formData.get("company") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const mobile = String(formData.get("mobile") ?? "").trim();
    const country = String(formData.get("country") ?? "").trim();
    const service = String(formData.get("service") ?? "").trim();
    const budget = String(formData.get("budget") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (!name && !email && !message) {
      return WHATSAPP_LINK;
    }

    return getWhatsAppUrl(
      formatInquiryWhatsAppMessage({
        name,
        company,
        email,
        mobile,
        country,
        service,
        budget,
        message,
      }),
    );
  };

  const handleOpenWhatsAppWithForm = () => {
    const url = buildWhatsAppFromForm(formRef.current);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleInquirySubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      company: String(formData.get("company") ?? "").trim() || undefined,
      email: String(formData.get("email") ?? "").trim(),
      mobile: String(formData.get("mobile") ?? "").trim() || undefined,
      country: String(formData.get("country") ?? "").trim() || undefined,
      service: String(formData.get("service") ?? "").trim() || undefined,
      budget: String(formData.get("budget") ?? "").trim() || undefined,
      message: String(formData.get("message") ?? "").trim(),
    };
    const whatsappUrl = getWhatsAppUrl(formatInquiryWhatsAppMessage(payload));
    setRecoveryUrl(whatsappUrl);
    setSubmitState("submitting");
    setSubmitError("");
    setSavedInquiryId(null);

    try {
      const created = await saveInquiry(payload);
      setSavedInquiryId(created.inquiryId);
      setSubmitState("success");
      form.reset();
    } catch (error) {
      setSubmitState("error");
      setSubmitError(
        error instanceof Error
          ? error.message
          : "We could not save your inquiry right now.",
      );
    }
  };

  return (
    <Layout>
      {/* Page Hero */}
      <section className="pt-40 pb-16 bg-background relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-25 pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[130px] pointer-events-none" />
        <div className="container mx-auto px-4 md:px-8 relative z-10 max-w-3xl text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="flex items-center justify-center gap-3 mb-5">
              <span className="w-2 h-2 rounded-full bg-primary agent-active" />
              <span className="mono-label text-xs text-primary uppercase tracking-widest">contact.us — response within 24hrs</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
              Let's build the{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                future together.
              </span>
            </h1>
            <p className="text-xl text-foreground/55 leading-relaxed">
              Whether you're in India, USA, UK, or UAE — reach out and our team will respond within one business day with a tailored consultation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Contact Area */}
      <section className="py-16 pb-24 bg-background relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="grid lg:grid-cols-5 gap-8 max-w-6xl mx-auto">

            {/* Left — Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2 space-y-5"
            >
              {/* Contact details */}
              <div className="bg-card border border-border rounded-2xl p-5 sm:p-7 relative overflow-hidden">
                <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
                <h3 className="text-lg font-bold text-foreground mb-6 relative z-10">Direct Contact</h3>
                <div className="space-y-5 relative z-10">
                  <a href="tel:9990868394" className="flex items-start gap-3 group" data-testid="contact-phone">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                      <Phone className="w-4 h-4 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <div className="mono-label text-[10px] text-primary/60 uppercase tracking-widest mb-0.5">Phone</div>
                      <div className="text-foreground font-semibold">+91 9990868394</div>
                    </div>
                  </a>

                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-start gap-3 group"
                    data-testid="contact-whatsapp"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                      <MessageCircle className="w-4 h-4 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <div className="mono-label text-[10px] text-primary/60 uppercase tracking-widest mb-0.5">WhatsApp Chat</div>
                      <div className="text-foreground font-semibold">{WHATSAPP_DISPLAY}</div>
                      <div className="text-xs text-foreground/55">Message directly from your WhatsApp</div>
                    </div>
                  </a>

                  <a href="mailto:contact@rksglobal.co.in" className="flex items-start gap-3 group" data-testid="contact-email">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                      <Mail className="w-4 h-4 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <div className="mono-label text-[10px] text-primary/60 uppercase tracking-widest mb-0.5">Email</div>
                      <div className="text-foreground font-semibold break-all sm:break-normal">contact@rksglobal.co.in</div>
                    </div>
                  </a>

                  <div className="flex items-start gap-3" data-testid="contact-address">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <div className="mono-label text-[10px] text-primary/60 uppercase tracking-widest mb-0.5">Registered Office</div>
                      <div className="text-foreground/65 text-sm leading-relaxed">
                        Office No. 124, 5th Floor,<br />
                        Gaur World Smart Street,<br />
                        Near Gaur Murti Chowk,<br />
                        Greater Noida West,<br />
                        Uttar Pradesh – 201009, India
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-border relative z-10">
                  <div className="mono-label text-[10px] text-foreground/40 uppercase tracking-widest mb-1">CIN</div>
                  <div className="mono-label text-xs text-foreground/60 break-all">U62013UP2025PTC233974</div>
                </div>
              </div>

              {/* Global offices */}
              <div className="bg-card border border-border rounded-2xl p-5 sm:p-7 relative overflow-hidden">
                <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
                <h3 className="text-lg font-bold text-foreground mb-5 relative z-10">Global Presence</h3>
                <div className="space-y-4 relative z-10">
                  {GLOBAL_OFFICES.map(({ flag, country, tz, hours, primary }) => (
                    <div key={country} className={`flex items-start gap-3 pb-4 border-b border-border last:border-0 last:pb-0 ${primary ? "opacity-100" : "opacity-80"}`}>
                      <div className={`w-9 h-9 rounded-lg ${primary ? "bg-primary/15 border-primary/30 text-primary" : "bg-secondary border-border text-foreground/70"} border flex items-center justify-center shrink-0 mono-label text-sm`}>
                        {flag}
                      </div>
                      <div className="min-w-0">
                        <div className="text-foreground text-sm font-semibold">{country}</div>
                        <div className="mono-label text-[10px] text-primary/70 mb-0.5">{tz}</div>
                        <div className="text-foreground/55 text-xs">{hours}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right — Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-3"
            >
              <div id="inquiry" className="scroll-mt-24 bg-card border border-border rounded-2xl p-5 sm:p-8 md:p-10 relative overflow-hidden">
                <div className="absolute inset-0 grid-bg opacity-15 pointer-events-none" />
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-7">
                    <span className="w-2 h-2 rounded-full bg-primary agent-active" />
                    <span className="mono-label text-xs text-primary uppercase tracking-widest">inquiry.form</span>
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-7">Send us a message</h3>

                  <form ref={formRef} className="space-y-5" onSubmit={handleInquirySubmit}>
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="inquiry-name" className="mono-label text-[11px] text-primary/70 uppercase tracking-widest block mb-2">Full Name *</label>
                        <input
                          type="text"
                          name="name"
                          id="inquiry-name"
                          maxLength={120}
                          autoComplete="name"
                          required
                          className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary transition-colors font-sans"
                          placeholder="Your name"
                          data-testid="input-name"
                        />
                      </div>
                      <div>
                        <label htmlFor="inquiry-company" className="mono-label text-[11px] text-primary/70 uppercase tracking-widest block mb-2">Company Name</label>
                        <input
                          type="text"
                          name="company"
                          id="inquiry-company"
                          maxLength={160}
                          autoComplete="organization"
                          className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary transition-colors font-sans"
                          placeholder="Your company"
                          data-testid="input-company"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="inquiry-email" className="mono-label text-[11px] text-primary/70 uppercase tracking-widest block mb-2">Email Address *</label>
                        <input
                          type="email"
                          name="email"
                          id="inquiry-email"
                          maxLength={254}
                          autoComplete="email"
                          required
                          className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary transition-colors font-sans"
                          placeholder="you@company.com"
                          data-testid="input-email"
                        />
                      </div>
                      <div>
                        <label htmlFor="inquiry-mobile" className="mono-label text-[11px] text-primary/70 uppercase tracking-widest block mb-2">Mobile Number <span className="text-foreground/40 normal-case">(Optional)</span></label>
                        <input
                          type="tel"
                          name="mobile"
                          id="inquiry-mobile"
                          maxLength={40}
                          autoComplete="tel"
                          className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary transition-colors font-sans"
                          placeholder="+91 98765 43210"
                          data-testid="input-mobile"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="inquiry-country" className="mono-label text-[11px] text-primary/70 uppercase tracking-widest block mb-2">Country</label>
                        <div className="relative">
                          <select
                            name="country"
                            id="inquiry-country"
                            className="w-full bg-secondary border border-border rounded-xl px-4 py-3 pr-10 text-foreground focus:outline-none focus:border-primary transition-colors font-sans appearance-none"
                            data-testid="select-country"
                          >
                            <option value="" className="bg-background">Select country…</option>
                            <option className="bg-background">India</option>
                            <option className="bg-background">United States</option>
                            <option className="bg-background">United Kingdom</option>
                            <option className="bg-background">UAE</option>
                            <option className="bg-background">Saudi Arabia</option>
                            <option className="bg-background">Other</option>
                          </select>
                          <ChevronDown className="w-4 h-4 text-foreground/50 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="inquiry-service" className="mono-label text-[11px] text-primary/70 uppercase tracking-widest block mb-2">Service Interest</label>
                        <div className="relative">
                          <select
                            name="service"
                            id="inquiry-service"
                            defaultValue={prefill.service}
                            className="w-full bg-secondary border border-border rounded-xl px-4 py-3 pr-10 text-foreground focus:outline-none focus:border-primary transition-colors font-sans appearance-none"
                            data-testid="select-service"
                          >
                            <option value="" className="bg-background">Select a service…</option>
                            <option className="bg-background">Artificial Intelligence</option>
                            <option className="bg-background">Agentic AI</option>
                            <option className="bg-background">Data Migration</option>
                            <option className="bg-background">Data Engineering</option>
                            <option className="bg-background">Data Analytics</option>
                            <option className="bg-background">Reporting &amp; BI</option>
                            <option className="bg-background">Software Services &amp; Products</option>
                            <option className="bg-background">Training &amp; Development</option>
                            <option className="bg-background">IT Consulting &amp; Advisory</option>
                            <option className="bg-background">Not sure — need guidance</option>
                          </select>
                          <ChevronDown className="w-4 h-4 text-foreground/50 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="inquiry-budget" className="mono-label text-[11px] text-primary/70 uppercase tracking-widest block mb-2">Project Budget (Optional)</label>
                      <div className="relative">
                        <select
                          name="budget"
                          id="inquiry-budget"
                          className="w-full bg-secondary border border-border rounded-xl px-4 py-3 pr-10 text-foreground focus:outline-none focus:border-primary transition-colors font-sans appearance-none"
                          data-testid="select-budget"
                        >
                          <option value="" className="bg-background">Select a range…</option>
                          <option className="bg-background">Under $5,000 / ₹4L</option>
                          <option className="bg-background">$5,000–$25,000 / ₹4L–₹20L</option>
                          <option className="bg-background">$25,000–$100,000 / ₹20L–₹80L</option>
                          <option className="bg-background">$100,000+ / ₹80L+</option>
                          <option className="bg-background">Ongoing retainer</option>
                        </select>
                        <ChevronDown className="w-4 h-4 text-foreground/50 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="inquiry-message" className="mono-label text-[11px] text-primary/70 uppercase tracking-widest block mb-2">Message *</label>
                      <textarea
                        name="message"
                        id="inquiry-message"
                        maxLength={5000}
                        defaultValue={prefill.message}
                        required
                        className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary transition-colors h-32 resize-none font-sans"
                        placeholder="Tell us about your project, challenge, or requirement…"
                        data-testid="input-message"
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={submitState === "submitting"}
                      className="w-full h-auto min-h-14 py-4 px-5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-sm sm:text-base font-bold cyan-glow flex items-center justify-center gap-2 text-center whitespace-normal"
                      data-testid="button-submit"
                    >
                      <Send className="w-4 h-4 shrink-0" />
                      <span>
                        {submitState === "submitting"
                          ? "Saving your inquiry…"
                          : "Send Message — We'll Respond in 24 Hours"}
                      </span>
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleOpenWhatsAppWithForm}
                      className="w-full h-auto min-h-12 py-3 px-5 rounded-xl border-border bg-secondary/60 hover:border-primary/40 hover:bg-primary/5 text-foreground text-sm font-semibold flex items-center justify-center gap-2 text-center whitespace-normal"
                      data-testid="button-whatsapp-form"
                    >
                      <MessageCircle className="w-4 h-4 text-primary shrink-0" />
                      <span>Message Directly on WhatsApp ({WHATSAPP_DISPLAY})</span>
                    </Button>
                    {submitState === "success" && (
                      <div
                        role="status"
                        className="rounded-xl border border-primary/30 bg-primary/10 p-4 text-sm text-foreground flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                        data-testid="inquiry-success"
                      >
                        <div className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span>
                            Thank you! Your inquiry{savedInquiryId ? ` (#${savedInquiryId})` : ""} has been saved. Our team will respond within 24 hours.
                          </span>
                        </div>
                        <a
                          href={recoveryUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 font-semibold text-primary hover:text-accent underline underline-offset-4 shrink-0"
                        >
                          Continue on WhatsApp
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    )}
                    {submitState === "error" && (
                      <p
                        role="alert"
                        className="rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive"
                        data-testid="inquiry-error"
                      >
                        {submitError}{" "}
                        <a
                          href={recoveryUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="font-semibold underline underline-offset-4"
                        >
                          Continue on WhatsApp
                        </a>
                      </p>
                    )}
                  </form>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-secondary relative overflow-hidden border-t border-border">
        <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
        <div className="container mx-auto px-4 md:px-8 relative z-10 max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="flex items-center gap-3 mb-10">
              <span className="w-2 h-2 rounded-full bg-accent agent-active" />
              <span className="mono-label text-xs text-accent uppercase tracking-widest">faq.common_questions</span>
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-10">Frequently Asked Questions</h2>
            <div className="grid sm:grid-cols-2 gap-5">
              {FAQ.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="bg-card border border-border rounded-xl p-6 hover:border-accent/35 transition-colors duration-300"
                >
                  <div className="mono-label text-[10px] text-accent/60 uppercase tracking-widest mb-2">Q_{String(i + 1).padStart(2, "0")}</div>
                  <h4 className="font-bold text-foreground mb-2">{item.q}</h4>
                  <p className="text-foreground/55 text-sm leading-relaxed">{item.a}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
