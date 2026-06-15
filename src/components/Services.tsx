"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/lib/services-data";

export default function Services() {
    return (
        <section className="py-16 sm:py-24 lg:py-32 bg-background">
            <div className="container mx-auto">
                {/* Header row */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
                    <div>
                        <div className="flex items-center gap-4 mb-5">
                            <div className="w-8 h-[2px] bg-secondary" />
                            <span className="text-secondary text-xs font-medium tracking-[0.3em] uppercase">What We Do</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary leading-tight">Our Services</h2>
                    </div>
                    <Link href="/services" className="group inline-flex items-center gap-2 text-sm font-medium text-text/50 hover:text-secondary transition-colors uppercase tracking-widest shrink-0 pb-1 border-b border-transparent hover:border-secondary">
                        View All Services
                        <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </Link>
                </div>

                {/* Grid — each card links to its detail page */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-primary/8">
                    {SERVICES.map((service, index) => (
                        <motion.div
                            key={service.slug}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.07 }}
                            viewport={{ once: true }}
                        >
                            <Link
                                href={`/services/${service.slug}`}
                                className="group flex flex-col h-full bg-background p-6 sm:p-10 hover:bg-accent transition-colors duration-300"
                            >
                                <div className="w-10 h-10 flex items-center justify-center text-secondary mb-7 group-hover:scale-110 transition-transform duration-300">
                                    <service.icon size={22} strokeWidth={1.5} />
                                </div>
                                <h3 className="text-base font-heading font-semibold text-primary mb-2 group-hover:text-secondary transition-colors">{service.title}</h3>
                                <p className="text-text/55 text-sm leading-relaxed flex-1">{service.tagline}</p>
                                <div className="flex items-center gap-2 mt-5 text-secondary text-xs font-medium uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                                    Learn More <ArrowUpRight size={12} />
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
