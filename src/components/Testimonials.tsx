"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";

const testimonials = [
    { quote: "Prime Edge transformed our office space beyond expectations. Professional, on time, and outstanding quality.", author: "Michael A.", role: "CEO, Apex Ventures" },
    { quote: "From consultation to handover, the team was exceptional. Our new home is everything we dreamed of.", author: "Jennifer O.", role: "Homeowner" },
    { quote: "Reliable, innovative, and detail-oriented. Prime Edge delivered our commercial fit-out flawlessly.", author: "David K.", role: "Operations Director" },
];

export default function Testimonials() {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const t = setInterval(() => setCurrent(p => (p + 1) % testimonials.length), 6000);
        return () => clearInterval(t);
    }, []);

    return (
        <>
            {/* Testimonials */}
            <section className="py-32 bg-primary">
                <div className="container mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        {/* Left — label + nav */}
                        <div>
                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-8 h-[2px] bg-secondary" />
                                <span className="text-secondary text-xs font-medium tracking-[0.3em] uppercase">Client Stories</span>
                            </div>
                            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white leading-tight mb-12">
                                What Our Clients Say
                            </h2>
                            {/* Dots */}
                            <div className="flex items-center gap-3">
                                {testimonials.map((_, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setCurrent(i)}
                                        aria-label={`Testimonial ${i + 1}`}
                                        className={`transition-all duration-400 rounded-full ${i === current ? "w-8 h-2 bg-secondary" : "w-2 h-2 bg-white/20 hover:bg-white/40"}`}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Right — quote */}
                        <div className="relative min-h-[220px]">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={current}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.6 }}
                                >
                                    <div className="text-secondary/20 text-8xl font-serif leading-none mb-4 select-none">&ldquo;</div>
                                    <p className="text-white/80 text-xl md:text-2xl font-heading leading-relaxed mb-8">
                                        {testimonials[current].quote}
                                    </p>
                                    <div>
                                        <p className="text-secondary font-heading font-semibold text-sm uppercase tracking-widest">{testimonials[current].author}</p>
                                        <p className="text-white/30 text-xs mt-1">{testimonials[current].role}</p>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Banner */}
            <section className="relative py-32 overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-fixed"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop')" }}
                />
                <div className="absolute inset-0 bg-primary/85" />
                <div className="relative z-10 container mx-auto">
                    <div className="max-w-2xl">
                        <div className="flex items-center gap-4 mb-7">
                            <div className="w-8 h-[2px] bg-secondary" />
                            <span className="text-secondary text-xs font-medium tracking-[0.3em] uppercase">Start Today</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-heading font-bold text-white leading-tight mb-6">
                            Let&apos;s Build Something<br /> Exceptional Together
                        </h2>
                        <p className="text-white/60 text-lg mb-10 leading-relaxed max-w-xl">
                            Tell us about your project and let&apos;s create something remarkable. Book your free consultation today.
                        </p>
                        <Link
                            href="/contact"
                            className="group inline-flex items-center gap-3 bg-secondary text-primary px-8 py-4 font-heading font-semibold text-sm tracking-wide hover:bg-white transition-all duration-300"
                        >
                            Book Free Consultation
                            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
