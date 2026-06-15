"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Mail, Phone, MapPin, Clock, ArrowRight, Send, Loader2 } from "lucide-react";
import PageHero from "@/components/PageHero";

const contactDetails = [
    {
        icon: Phone,
        label: "Phone",
        value: "+1 (510) 753-2900",
        href: "tel:+15107532900",
    },
    {
        icon: Mail,
        label: "Email",
        value: "info@primeedgeinteriors.com",
        href: "mailto:info@primeedgeinteriors.com",
    },
    {
        icon: MapPin,
        label: "Office",
        value: "1420 Harbor Bay Pkwy, Suite 300, Alameda, CA 94502",
        href: undefined,
    },
    {
        icon: Clock,
        label: "Business Hours",
        value: "Mon – Fri: 8am – 6pm PST",
        href: undefined,
    },
];

export default function ContactUsContent() {
    const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
    const [sending, setSending] = useState(false);
    const [sent, setSent] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        setForm(p => ({ ...p, [e.target.name]: e.target.value }));

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!form.name || !form.email || !form.message) return;
        setSending(true);

        // WhatsApp fallback — simple enquiry format
        const number = "15107532900";
        const msg = `Hello Prime Edge Interiors & Construction!\n\n*Name:* ${form.name}\n*Email:* ${form.email}${form.phone ? `\n*Phone:* ${form.phone}` : ""}\n\n*Message:*\n${form.message}`;
        window.open(`https://wa.me/${number}?text=${encodeURIComponent(msg)}`, "_blank");

        setSending(false);
        setSent(true);
    };

    const valid = form.name.trim() && form.email.trim() && form.message.trim();

    return (
        <main className="min-h-screen bg-background pb-0">
            <PageHero
                title="Contact Us"
                subtitle="We'd love to hear from you. Send us a message or give us a call."
                page="contact"
            />

            {/* ── Main content ── */}
            <section className="py-20">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

                        {/* ── Left: info + consultation CTA ── */}
                        <div className="lg:col-span-4 space-y-10">
                            <div>
                                <div className="flex items-center gap-3 mb-5">
                                    <div className="w-7 h-[2px] bg-secondary" />
                                    <span className="text-secondary text-xs font-medium tracking-[0.2em] uppercase">Get In Touch</span>
                                </div>
                                <h2 className="text-2xl font-heading font-bold text-primary leading-snug mb-4">
                                    We&apos;re here to help with your project
                                </h2>
                                <p className="text-text/60 text-sm leading-relaxed">
                                    Have a question, need a quote, or want to learn more about our services? Fill in the form and we&apos;ll get back to you within 24 hours.
                                </p>
                            </div>

                            {/* Contact details */}
                            <ul className="space-y-5">
                                {contactDetails.map(({ icon: Icon, label, value, href }) => (
                                    <li key={label} className="flex items-start gap-4">
                                        <div className="w-9 h-9 bg-secondary/10 flex items-center justify-center shrink-0 mt-0.5">
                                            <Icon size={16} className="text-secondary" strokeWidth={1.5} />
                                        </div>
                                        <div>
                                            <p className="text-[10px] uppercase tracking-[0.2em] text-text/40 mb-0.5">{label}</p>
                                            {href ? (
                                                <a href={href} className="text-sm font-medium text-primary hover:text-secondary transition-colors">
                                                    {value}
                                                </a>
                                            ) : (
                                                <p className="text-sm font-medium text-primary">{value}</p>
                                            )}
                                        </div>
                                    </li>
                                ))}
                            </ul>

                            {/* Divider */}
                            <div className="h-px bg-primary/8" />

                            {/* Consultation CTA */}
                            <div className="bg-accent border border-secondary/15 p-6">
                                <p className="text-xs uppercase tracking-[0.2em] text-secondary font-medium mb-3">Ready to start a project?</p>
                                <h3 className="text-base font-heading font-bold text-primary mb-2 leading-snug">
                                    Book a Free Consultation
                                </h3>
                                <p className="text-text/55 text-sm mb-5 leading-relaxed">
                                    Walk us through your vision step by step and we&apos;ll match you with the right solution.
                                </p>
                                <Link
                                    href="/contact"
                                    className="group inline-flex items-center gap-2 bg-secondary text-primary px-5 py-2.5 text-xs font-heading font-semibold tracking-wide hover:bg-primary hover:text-accent transition-all"
                                >
                                    Start Consultation
                                    <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </div>

                        {/* ── Right: form ── */}
                        <div className="lg:col-span-8">
                            {sent ? (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="flex flex-col items-center justify-center h-full py-20 text-center"
                                >
                                    <div className="w-16 h-16 bg-secondary/15 flex items-center justify-center mb-6">
                                        <Send size={28} className="text-secondary" strokeWidth={1.5} />
                                    </div>
                                    <h3 className="text-2xl font-heading font-bold text-primary mb-3">Message Sent!</h3>
                                    <p className="text-text/60 max-w-sm text-sm leading-relaxed mb-8">
                                        Thank you for reaching out. Our team will be in touch within 24 hours.
                                    </p>
                                    <button
                                        onClick={() => { setSent(false); setForm({ name: "", email: "", phone: "", message: "" }); }}
                                        className="text-secondary text-sm font-medium hover:underline"
                                    >
                                        Send another message
                                    </button>
                                </motion.div>
                            ) : (
                                <motion.form
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    onSubmit={handleSubmit}
                                    className="space-y-6"
                                >
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                        <Field label="Full Name *" name="name" type="text" placeholder="Your name" value={form.name} onChange={handleChange} />
                                        <Field label="Email Address *" name="email" type="email" placeholder="you@example.com" value={form.email} onChange={handleChange} />
                                    </div>
                                    <Field label="Phone Number" name="phone" type="tel" placeholder="+234 000 000 0000" value={form.phone} onChange={handleChange} />
                                    <div>
                                        <label className="block text-xs font-medium text-primary/70 uppercase tracking-[0.15em] mb-2">
                                            Message *
                                        </label>
                                        <textarea
                                            name="message"
                                            rows={6}
                                            placeholder="Tell us about your project or enquiry…"
                                            value={form.message}
                                            onChange={handleChange}
                                            required
                                            className="w-full border border-primary/15 bg-background px-4 py-3 text-sm text-primary placeholder:text-text/30 focus:outline-none focus:border-secondary transition-colors resize-none"
                                        />
                                    </div>

                                    <div className="flex items-center gap-6">
                                        <button
                                            type="submit"
                                            disabled={!valid || sending}
                                            className="inline-flex items-center gap-3 bg-secondary text-primary px-8 py-3.5 font-heading font-semibold text-sm tracking-wide hover:bg-primary hover:text-accent transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                                        >
                                            {sending ? (
                                                <><Loader2 size={16} className="animate-spin" /> Sending…</>
                                            ) : (
                                                <><Send size={15} /> Send Message</>
                                            )}
                                        </button>
                                        <p className="text-text/40 text-xs">We reply within 24 hours</p>
                                    </div>
                                </motion.form>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Map placeholder ── */}
            <div className="w-full h-72 bg-accent border-t border-primary/8 flex items-center justify-center">
                <div className="text-center">
                    <MapPin size={32} className="text-secondary/40 mx-auto mb-3" strokeWidth={1} />
                    <p className="text-text/40 text-sm">Map coming soon — Alameda, CA 94502</p>
                </div>
            </div>
        </main>
    );
}

// ── Reusable field ──────────────────────────────────────────
function Field({
    label, name, type, placeholder, value, onChange,
}: {
    label: string; name: string; type: string;
    placeholder: string; value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
    return (
        <div>
            <label htmlFor={name} className="block text-xs font-medium text-primary/70 uppercase tracking-[0.15em] mb-2">
                {label}
            </label>
            <input
                id={name}
                name={name}
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                className="w-full border border-primary/15 bg-background px-4 py-3 text-sm text-primary placeholder:text-text/30 focus:outline-none focus:border-secondary transition-colors"
            />
        </div>
    );
}
