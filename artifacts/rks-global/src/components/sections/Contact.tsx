import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getWhatsAppUrl, WHATSAPP_LINK } from "@/lib/contact";
import { saveInquiry } from "@/lib/inquiries";

export function Contact() {
  const [submitState, setSubmitState] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [submitError, setSubmitError] = useState("");
  const [recoveryUrl, setRecoveryUrl] = useState(WHATSAPP_LINK);

  const handleContactSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;

    const formData = new FormData(event.currentTarget);
    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      service: String(formData.get("service") ?? "").trim() || undefined,
      message: String(formData.get("message") ?? "").trim(),
    };
    const details = [
      "Hello RKS Global, I would like to discuss a project.",
      `Name: ${payload.name}`,
      `Email: ${payload.email}`,
      `Service: ${payload.service || "Not selected"}`,
      `Message: ${payload.message}`,
    ].join("\n");

    const whatsappUrl = getWhatsAppUrl(details);
    setRecoveryUrl(whatsappUrl);
    setSubmitState("submitting");
    setSubmitError("");

    try {
      await saveInquiry(payload);
      setSubmitState("success");
      window.setTimeout(() => {
        window.location.href = whatsappUrl;
      }, 350);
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
    <section id="contact" className="py-32 bg-background relative overflow-hidden" data-testid="section-contact">
      <div className="absolute inset-0 grid-bg opacity-25 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-[400px] bg-primary/4 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="w-2 h-2 rounded-full bg-primary agent-active" />
            <span className="mono-label text-xs text-primary uppercase tracking-widest">contact.us</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-5 leading-tight">
            Let's build the{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              future together.
            </span>
          </h2>
          <p className="text-foreground/55 text-lg">
            Ready to transform your business with intelligent technology? Reach out — our team responds within one business day.
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto bg-card border border-border rounded-2xl overflow-hidden">
          <div className="grid md:grid-cols-2">

            {/* Contact info panel */}
            <div className="bg-secondary p-6 md:p-10 border-b md:border-b-0 md:border-r border-border relative overflow-hidden">
              <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-foreground mb-8">Get in Touch</h3>

                <div className="space-y-7">
                  <a
                    href="tel:9990868394"
                    className="flex items-start gap-4 group"
                    data-testid="contact-phone"
                  >
                    <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="mono-label text-[10px] text-primary/60 uppercase tracking-widest mb-1">Phone</div>
                      <div className="text-foreground font-semibold text-lg">+91 9990868394</div>
                    </div>
                  </a>

                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-start gap-4 group"
                    data-testid="contact-whatsapp"
                  >
                    <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                      <MessageCircle className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="mono-label text-[10px] text-primary/60 uppercase tracking-widest mb-1">WhatsApp Chat</div>
                      <div className="text-foreground font-semibold text-lg">Chat with us instantly</div>
                    </div>
                  </a>

                  <a
                    href="mailto:contact@rksglobal.co.in"
                    className="flex items-start gap-4 group"
                    data-testid="contact-email"
                  >
                    <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="mono-label text-[10px] text-primary/60 uppercase tracking-widest mb-1">Email</div>
                      <div className="text-foreground font-semibold">contact@rksglobal.co.in</div>
                    </div>
                  </a>

                  <div className="flex items-start gap-4" data-testid="contact-address">
                    <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="mono-label text-[10px] text-primary/60 uppercase tracking-widest mb-1">Registered Office</div>
                      <div className="text-foreground/70 leading-relaxed">
                        Office No. 124, 5th Floor,<br />
                        Gaur World Smart Street,<br />
                        Near Gaur Murti Chowk,<br />
                        Greater Noida West,<br />
                        Uttar Pradesh – 201009, India
                      </div>
                    </div>
                  </div>
                </div>

                {/* CIN */}
                <div className="mt-10 pt-8 border-t border-border">
                  <div className="mono-label text-[10px] text-foreground/30 uppercase tracking-widest mb-1">CIN</div>
                  <div className="mono-label text-xs text-foreground/40">U62013UP2025PTC233974</div>
                </div>
              </div>
            </div>

            {/* Form panel */}
            <div className="p-6 md:p-10">
              <h3 className="text-xl font-bold text-foreground mb-8">Send a Message</h3>
              <form className="space-y-5" onSubmit={handleContactSubmit}>
                <div>
                  <label className="mono-label text-[11px] text-primary/70 uppercase tracking-widest block mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground placeholder-white/30 focus:outline-none focus:border-primary transition-colors font-sans"
                    placeholder="Full name"
                    data-testid="input-name"
                  />
                </div>
                <div>
                  <label className="mono-label text-[11px] text-primary/70 uppercase tracking-widest block mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground placeholder-white/30 focus:outline-none focus:border-primary transition-colors font-sans"
                    placeholder="you@company.com"
                    data-testid="input-email"
                  />
                </div>
                <div>
                  <label className="mono-label text-[11px] text-primary/70 uppercase tracking-widest block mb-2">
                    Service Interest
                  </label>
                  <select
                    name="service"
                    className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors font-sans appearance-none"
                    data-testid="select-service"
                  >
                    <option value="" className="bg-background">Select a service…</option>
                    <option value="ai" className="bg-background">Artificial Intelligence</option>
                    <option value="agentic" className="bg-background">Agentic AI</option>
                    <option value="migration" className="bg-background">Data Migration</option>
                    <option value="engineering" className="bg-background">Data Engineering</option>
                    <option value="analytics" className="bg-background">Data Analytics</option>
                    <option value="reporting" className="bg-background">Reporting & BI</option>
                    <option value="software" className="bg-background">Software Services & Products</option>
                    <option value="training" className="bg-background">Training & Development</option>
                    <option value="consulting" className="bg-background">IT Consulting & Advisory</option>
                  </select>
                </div>
                <div>
                  <label className="mono-label text-[11px] text-primary/70 uppercase tracking-widest block mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    required
                    className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground placeholder-white/30 focus:outline-none focus:border-primary transition-colors h-28 resize-none font-sans"
                    placeholder="Tell us about your project or requirement…"
                    data-testid="input-message"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={submitState === "submitting"}
                  className="w-full py-6 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-base font-bold cyan-glow flex items-center justify-center gap-2"
                  data-testid="button-submit"
                >
                  <Send className="w-4 h-4" />
                  {submitState === "submitting"
                    ? "Saving your inquiry…"
                    : "Send Message"}
                </Button>
                {submitState === "success" && (
                  <p
                    role="status"
                    className="text-sm text-primary"
                    data-testid="inquiry-success"
                  >
                    Inquiry saved. Opening WhatsApp…
                  </p>
                )}
                {submitState === "error" && (
                  <p
                    role="alert"
                    className="text-sm text-red-400"
                    data-testid="inquiry-error"
                  >
                    {submitError}{" "}
                    <a
                      href={recoveryUrl}
                      className="font-semibold underline underline-offset-4"
                    >
                      Continue on WhatsApp
                    </a>
                  </p>
                )}
              </form>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
