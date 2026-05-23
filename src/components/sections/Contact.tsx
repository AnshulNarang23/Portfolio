import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MessageSquare, Send, User } from "lucide-react";

function WhatsAppIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export function Contact() {
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", message: "" });
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 px-4 md:px-8 relative max-w-4xl mx-auto overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-primary-glow blur-3xl pointer-events-none -z-10" />

      {/* Section Header */}
      <div className="text-center mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4"
        >
          Let's{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
            Connect
          </span>
        </motion.h2>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="h-1 w-20 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full origin-left"
        />
      </div>

      <div className="grid md:grid-cols-12 gap-10 items-stretch">
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 100, damping: 15 }}
          className="md:col-span-5 p-8 rounded-3xl border border-white/5 bg-white/2 hover:bg-white/4 glass flex flex-col justify-between transition-all duration-300 relative group interactive"
        >
          {/* Card Border Glow */}
          <div className="absolute inset-0 rounded-3xl border border-transparent group-hover:border-purple-500/20 group-hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] pointer-events-none transition-all duration-500" />
          
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">Start a conversation</h3>
            <p className="text-muted leading-relaxed font-light mb-8">
              Whether you have a project in mind, want to inquire about my services, or just want to say hi, feel free to drop a message!
            </p>

            <div className="space-y-6">
              <a
                href="mailto:anshulnarang49@gmail.com"
                className="flex items-center gap-4 group/item interactive"
              >
                <div className="w-12 h-12 rounded-2xl bg-white/5 group-hover/item:bg-cyan-500/10 border border-white/10 group-hover/item:border-cyan-500/30 flex items-center justify-center text-muted group-hover/item:text-cyan-400 transition-all duration-300">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono text-muted block">EMAIL ME</span>
                  <span className="text-sm font-semibold text-white group-hover/item:text-cyan-400 transition-colors">
                    anshulnarang49@gmail.com
                  </span>
                </div>
              </a>
              <a
                href="https://wa.me/91XXXXXXXXXX"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 group/item interactive"
              >
                <div className="w-12 h-12 rounded-2xl bg-white/5 group-hover/item:bg-green-500/10 border border-white/10 group-hover/item:border-green-500/30 flex items-center justify-center text-muted group-hover/item:text-green-500 transition-all duration-300">
                  <WhatsAppIcon className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono text-muted block">WHATSAPP ME</span>
                  <span className="text-sm font-semibold text-white group-hover/item:text-green-500 transition-colors">
                    +91 XXXXX XXXXX
                  </span>
                </div>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.1 }}
          className="md:col-span-7"
        >
          <form
            onSubmit={handleSubmit}
            className="p-8 rounded-3xl border border-white/5 bg-white/2 glass flex flex-col gap-6 relative"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 flex flex-col items-center justify-center text-center"
              >
                <div className="w-16 h-16 rounded-full bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-6 animate-pulse">
                  <Send className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Message Sent Successfully!</h3>
                <p className="text-muted font-light max-w-sm">
                  Thank you for reaching out, Anshul. I will get back to you as soon as possible.
                </p>
              </motion.div>
            ) : (
              <>
                {/* Name field */}
                <div className="relative">
                  <div className={`absolute left-4 top-1/2 -translate-y-1/2 text-muted transition-colors ${
                    focusedField === "name" || formData.name ? "text-primary" : ""
                  }`}>
                    <User className="w-5 h-5" />
                  </div>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    onFocus={() => setFocusedField("name")}
                    onBlur={() => setFocusedField(null)}
                    placeholder=" "
                    className={`w-full py-4 pl-12 pr-4 bg-card border rounded-2xl text-[#0F172A] outline-hidden font-light transition-all duration-300 ${
                      focusedField === "name"
                        ? "border-primary/40 shadow-[0_0_15px_rgba(37,99,235,0.08)]"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  />
                  <label
                    className={`absolute left-12 top-1/2 -translate-y-1/2 text-sm text-muted font-light transition-all duration-300 pointer-events-none ${
                      focusedField === "name" || formData.name
                        ? "-translate-y-9 scale-90 left-4 text-primary bg-card px-2.5 rounded-md"
                        : ""
                    }`}
                  >
                    Your Name
                  </label>
                </div>

                {/* Email field */}
                <div className="relative">
                  <div className={`absolute left-4 top-1/2 -translate-y-1/2 text-muted transition-colors ${
                    focusedField === "email" || formData.email ? "text-primary" : ""
                  }`}>
                    <Mail className="w-5 h-5" />
                  </div>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    onFocus={() => setFocusedField("email")}
                    onBlur={() => setFocusedField(null)}
                    placeholder=" "
                    className={`w-full py-4 pl-12 pr-4 bg-card border rounded-2xl text-[#0F172A] outline-hidden font-light transition-all duration-300 ${
                      focusedField === "email"
                        ? "border-primary/40 shadow-[0_0_15px_rgba(37,99,235,0.08)]"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  />
                  <label
                    className={`absolute left-12 top-1/2 -translate-y-1/2 text-sm text-muted font-light transition-all duration-300 pointer-events-none ${
                      focusedField === "email" || formData.email
                        ? "-translate-y-9 scale-90 left-4 text-primary bg-card px-2.5 rounded-md"
                        : ""
                    }`}
                  >
                    Your Email
                  </label>
                </div>

                {/* Message field */}
                <div className="relative">
                  <div className={`absolute left-4 top-6 text-muted transition-colors ${
                    focusedField === "message" || formData.message ? "text-primary" : ""
                  }`}>
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    onFocus={() => setFocusedField("message")}
                    onBlur={() => setFocusedField(null)}
                    placeholder=" "
                    className={`w-full py-4 pl-12 pr-4 bg-card border rounded-2xl text-[#0F172A] outline-hidden font-light transition-all duration-300 resize-none ${
                      focusedField === "message"
                        ? "border-primary/40 shadow-[0_0_15px_rgba(37,99,235,0.08)]"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  />
                  <label
                    className={`absolute left-12 top-6 text-sm text-muted font-light transition-all duration-300 pointer-events-none ${
                      focusedField === "message" || formData.message
                        ? "-translate-y-[34px] scale-90 left-4 text-primary bg-card px-2.5 rounded-md"
                        : ""
                    }`}
                  >
                    Your Message
                  </label>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="group py-4 px-6 rounded-2xl bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-[#1D4ED8] hover:to-[#6D28D9] text-[#ffffff] font-semibold flex items-center justify-center gap-2 hover:shadow-[0_0_25px_rgba(37,99,235,0.25)] transition-all duration-300 interactive cursor-pointer"
                >
                  Send Message
                  <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
                </button>
              </>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}
