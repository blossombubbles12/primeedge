"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { CheckCircle2, ArrowRight, ChevronDown, PenTool, Home, Building2, Hammer, Layout, ClipboardList, LucideIcon } from "lucide-react";
import { useState } from "react";
import { ServiceData } from "@/lib/services-data";
import PageHero from "@/components/PageHero";

// Icon map — looked up client-side so no non-serialisable objects cross the boundary
const ICON_MAP: Record<string, LucideIcon> = {
    "interior-design": PenTool,
    "residential-construction": Home,
    "commercial-construction": Building2,
    "renovation-remodeling": Hammer,
    "space-planning": Layout,
    "project-management": ClipboardList,
};

type SerialService = Omit<ServiceData, "icon">;

export default function ServiceDetailContent({
    service: s,
    related,
    slug,
}: {
    service: SerialService;
    related: SerialService[];
    slug: string;
}) {
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    return (
        <main className="min-h-screen bg-background">
            {/* Hero */}
            <PageHero
                title={s.title}
                subtitle={s.tagline}
                image={s.image}
                breadcrumbs={[
                    { label: "Home", href: "/" },
                    { label: "Services", href: "/services" },
                    { label: s.title },
                ]}
            />

            {/* Overview */}
            <section className="py-20">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
                        <div className="lg:col-span-7">
                            <Label text="Overview" />
                            <h2 className="text-3xl font-heading font-bold text-primary mb-6 leading-snug">
                                What We Deliver
                            </h2>
                            <p className="text-text/65 leading-relaxed text-base mb-10">{s.overview}</p>
                            <Link href="/contact" className="inline-flex items-center gap-2 bg-secondary text-primary px-7 py-3 font-heading font-semibold text-sm tracking-wide hover:bg-primary hover:text-accent transition-all">
                                Request a Consultation <ArrowRight size={14} />
                            </Link>
                        </div>

                        {/* Features */}
                        <div className="lg:col-span-5">
                            <div className="bg-accent p-8 border border-secondary/10">
                                <Label text="Key Features" />
                                <h3 className="text-lg font-heading font-bold text-primary mb-6">What&apos;s Included</h3>
                                <ul className="space-y-3">
                                    {s.features.map(f => (
                                        <li key={f} className="flex items-start gap-3 text-sm text-text/70">
                                            <CheckCircle2 size={15} className="text-secondary shrink-0 mt-0.5" />
                                            {f}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Benefits */}
            <section className="py-20 bg-primary">
                <div className="container mx-auto px-6">
                    <Label text="Benefits" light />
                    <h2 className="text-3xl font-heading font-bold text-white mb-12">Why Choose Us for {s.title}</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {s.benefits.map((b, i) => (
                            <motion.div
                                key={b.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.08 }}
                                className="bg-white/5 border border-white/10 p-6 hover:border-secondary/40 transition-colors"
                            >
                                <div className="w-6 h-[2px] bg-secondary mb-4" />
                                <h3 className="text-sm font-heading font-semibold text-white mb-2">{b.title}</h3>
                                <p className="text-white/50 text-xs leading-relaxed">{b.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process */}
            <section className="py-20 bg-accent">
                <div className="container mx-auto px-6">
                    <Label text="Our Process" />
                    <h2 className="text-3xl font-heading font-bold text-primary mb-14">How We Deliver</h2>
                    <div className="relative grid grid-cols-1 md:grid-cols-5 gap-8">
                        <div className="hidden md:block absolute top-7 left-[10%] right-[10%] h-[1px] bg-secondary/20" />
                        {s.process.map((p, i) => (
                            <motion.div
                                key={p.step}
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="relative z-10 flex flex-col items-center text-center group"
                            >
                                <div className="w-14 h-14 bg-white border border-secondary/20 flex items-center justify-center mb-5 text-secondary font-heading font-bold text-sm group-hover:bg-secondary group-hover:text-primary group-hover:border-secondary transition-all duration-300">
                                    {p.step}
                                </div>
                                <h4 className="text-sm font-heading font-semibold text-primary mb-2">{p.title}</h4>
                                <p className="text-text/50 text-xs leading-relaxed">{p.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Gallery */}
            <section className="py-20 bg-background">
                <div className="container mx-auto px-6">
                    <Label text="Project Gallery" />
                    <h2 className="text-3xl font-heading font-bold text-primary mb-10">Our Work</h2>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                        {s.gallery.map((src, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.07 }}
                                className="relative aspect-[4/3] overflow-hidden group"
                            >
                                <img
                                    src={src}
                                    alt={`${s.title} project ${i + 1}`}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-300" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-20 bg-accent">
                <div className="container mx-auto px-6 max-w-3xl">
                    <Label text="FAQ" />
                    <h2 className="text-3xl font-heading font-bold text-primary mb-10">Common Questions</h2>
                    <div className="divide-y divide-primary/8">
                        {s.faqs.map((faq, i) => (
                            <div key={i}>
                                <button
                                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                    aria-expanded={openFaq === i}
                                    className="w-full flex items-center justify-between py-5 text-left group"
                                >
                                    <span className="font-heading font-medium text-primary text-sm pr-8 group-hover:text-secondary transition-colors">
                                        {faq.q}
                                    </span>
                                    <ChevronDown size={16} className={`text-secondary shrink-0 transition-transform duration-300 ${openFaq === i ? "rotate-180" : ""}`} />
                                </button>
                                <AnimatePresence initial={false}>
                                    {openFaq === i && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.28 }}
                                            className="overflow-hidden"
                                        >
                                            <p className="pb-5 text-text/65 text-sm leading-relaxed">{faq.a}</p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Related services */}
            {related.length > 0 && (
                <section className="py-20 bg-background">
                    <div className="container mx-auto px-6">
                        <Label text="Explore More" />
                        <h2 className="text-3xl font-heading font-bold text-primary mb-10">Related Services</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {related.map(r => {
                            const RelIcon = ICON_MAP[r.slug];
                            return (
                                <Link
                                    key={r.slug}
                                    href={`/services/${r.slug}`}
                                    className="group flex items-center gap-6 bg-accent border border-secondary/10 hover:border-secondary/40 p-6 transition-all"
                                >
                                    <div className="w-10 h-10 bg-secondary/10 flex items-center justify-center shrink-0 group-hover:bg-secondary/20 transition-colors">
                                        {RelIcon && <RelIcon size={18} className="text-secondary" strokeWidth={1.5} />}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="text-sm font-heading font-semibold text-primary group-hover:text-secondary transition-colors">{r.title}</h3>
                                        <p className="text-text/50 text-xs mt-1 truncate">{r.tagline}</p>
                                    </div>
                                    <ArrowRight size={14} className="text-secondary/40 group-hover:text-secondary group-hover:translate-x-1 transition-all shrink-0" />
                                </Link>
                            );
                        })}
                        </div>
                    </div>
                </section>
            )}

            {/* CTA Banner */}
            <section className="py-20 bg-primary">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
                        Ready to get started?
                    </h2>
                    <p className="text-white/60 mb-8 max-w-md mx-auto text-sm leading-relaxed">
                        Book a free consultation and let&apos;s discuss your {s.title.toLowerCase()} project.
                    </p>
                    <Link
                        href="/contact"
                        className="inline-flex items-center gap-3 bg-secondary text-primary px-8 py-4 font-heading font-semibold text-sm tracking-wide hover:bg-white transition-all"
                    >
                        Request a Consultation <ArrowRight size={15} />
                    </Link>
                </div>
            </section>
        </main>
    );
}

function Label({ text, light }: { text: string; light?: boolean }) {
    return (
        <div className="flex items-center gap-3 mb-4">
            <div className="w-6 h-[2px] bg-secondary" />
            <span className={`text-secondary text-xs font-medium tracking-[0.2em] uppercase ${light ? "opacity-80" : ""}`}>{text}</span>
        </div>
    );
}
