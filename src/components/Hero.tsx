"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";

export default function Hero() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

    return (
        <section ref={ref} className="relative w-full overflow-hidden flex items-center justify-center" style={{ height: "calc(100vh - 4rem)" }}>
            {/* Parallax Background */}
            <motion.div style={{ y }} className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/50 to-primary z-10" />
                <div
                    className="w-full h-full bg-[url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2400&auto=format&fit=crop')] bg-cover bg-center scale-110"
                    role="img"
                    aria-label="Premium construction and interior design project by Prime Edge Interiors & Construction"
                />
            </motion.div>

            {/* Content */}
            <motion.div
                style={{ opacity }}
                className="relative z-20 w-full"
            >
                <div className="container mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 60 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.1, ease: [0.25, 0.1, 0.25, 1] }}
                        className="max-w-3xl"
                    >
                        {/* Eyebrow */}
                        <div className="flex items-center gap-3 mb-5 sm:mb-8">
                            <div className="w-8 sm:w-12 h-[1px] bg-secondary" />
                            <span className="text-secondary text-[10px] sm:text-xs font-medium tracking-[0.2em] sm:tracking-[0.3em] uppercase">
                                Premium Construction &amp; Interior Design
                            </span>
                        </div>

                        {/* Headline */}
                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-white leading-[1.05] mb-5 sm:mb-8">
                            Building Spaces.<br />
                            <span className="text-secondary">Creating</span> Experiences.
                        </h1>

                        {/* Subheadline */}
                        <p className="text-white/70 text-base sm:text-lg md:text-xl leading-relaxed mb-8 sm:mb-12 max-w-xl">
                            Premium construction and interior design solutions for homes, offices, and commercial developments across the USA and Europe.
                        </p>

                        {/* CTAs */}
                        <div className="flex flex-col sm:flex-row items-start gap-4">
                            <Link
                                href="/projects"
                                className="group relative inline-flex items-center gap-3 bg-secondary text-primary px-6 sm:px-8 py-3 sm:py-4 font-heading font-semibold text-sm tracking-wide overflow-hidden transition-all duration-300 hover:bg-white"
                            >
                                View Our Projects
                                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-3 text-white/80 hover:text-secondary text-sm font-medium tracking-widest uppercase border-b border-white/20 hover:border-secondary pb-1 transition-all duration-300 sm:mt-1"
                            >
                                Request Consultation
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
            >
                <span className="text-[10px] tracking-[0.4em] text-white/30 uppercase">Scroll</span>
                <div className="w-[1px] h-10 bg-gradient-to-b from-secondary/60 to-transparent" />
            </motion.div>
        </section>
    );
}
