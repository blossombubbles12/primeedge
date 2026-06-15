"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
    { id: "faq-1", question: "How long does a typical construction project take?", answer: "Project timelines vary depending on scope and complexity. A residential build typically takes 6–12 months, while commercial projects can range from 3 months to over a year. We provide a detailed timeline during the consultation phase and keep you updated throughout." },
    { id: "faq-2", question: "What areas do you serve?", answer: "Prime Edge Interiors & Construction currently serves clients across major cities and their surrounding regions. Contact us to confirm availability in your area and we'll be happy to discuss your project." },
    { id: "faq-3", question: "Do you handle both design and construction?", answer: "Yes. We offer full-service solutions covering interior design, residential and commercial construction, renovation, space planning, and project management — all under one roof for a seamless experience." },
    { id: "faq-4", question: "How do I get started with a consultation?", answer: "Simply visit our Contact page, fill in a few details about your project, and our team will reach out within 24 hours to schedule a meeting at no cost to you." },
    { id: "faq-5", question: "Can you work within a fixed budget?", answer: "Absolutely. We work transparently within agreed budgets and provide detailed cost breakdowns before any work begins. Our team helps you prioritise to get the best value from your investment." },
];

export default function FAQ() {
    const [openId, setOpenId] = useState<string | null>(null);
    const toggle = (id: string) => setOpenId(p => p === id ? null : id);

    return (
        <section className="py-32 bg-background">
            <div className="container mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
                    {/* Left — sticky header */}
                    <div className="lg:col-span-4">
                        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-8 h-[2px] bg-secondary" />
                                <span className="text-secondary text-xs font-medium tracking-[0.3em] uppercase">Got Questions?</span>
                            </div>
                            <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary leading-tight mb-6">
                                Frequently Asked Questions
                            </h2>
                            <p className="text-text/55 text-sm leading-relaxed">
                                Everything you need to know about working with Prime Edge. Can&apos;t find an answer?{" "}
                                <a href="/contact" className="text-secondary hover:underline">Get in touch.</a>
                            </p>
                        </motion.div>
                    </div>

                    {/* Right — accordion */}
                    <div className="lg:col-span-8 space-y-0 divide-y divide-primary/8">
                        {faqs.map((faq, index) => (
                            <motion.div
                                key={faq.id}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.06 }}
                            >
                                <button
                                    id={`trigger-${faq.id}`}
                                    aria-expanded={openId === faq.id}
                                    aria-controls={faq.id}
                                    onClick={() => toggle(faq.id)}
                                    className="w-full flex items-center justify-between py-6 text-left group"
                                >
                                    <span className="font-heading font-medium text-primary text-base pr-8 group-hover:text-secondary transition-colors duration-200 leading-snug">
                                        {faq.question}
                                    </span>
                                    <ChevronDown
                                        size={18}
                                        className={`text-secondary flex-shrink-0 transition-transform duration-300 ${openId === faq.id ? "rotate-180" : ""}`}
                                    />
                                </button>

                                <AnimatePresence initial={false}>
                                    {openId === faq.id && (
                                        <motion.div
                                            id={faq.id}
                                            role="region"
                                            aria-labelledby={`trigger-${faq.id}`}
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3, ease: "easeInOut" }}
                                            className="overflow-hidden"
                                        >
                                            <p className="pb-6 text-text/65 text-sm leading-relaxed max-w-2xl">
                                                {faq.answer}
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
