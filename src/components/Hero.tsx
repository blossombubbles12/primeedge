"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const SLIDES = [
    {
        image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2400&auto=format&fit=crop",
        eyebrow: "Premium Construction & Interior Design",
        heading: <>Building Spaces.<br /><span className="text-secondary">Creating</span> Experiences.</>,
        sub: "Premium construction and interior design solutions for homes, offices, and commercial developments across the USA and Europe.",
        cta: { label: "View Our Projects", href: "/projects" },
    },
    {
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2400&auto=format&fit=crop",
        eyebrow: "Residential Excellence",
        heading: <>Crafted Homes.<br /><span className="text-secondary">Timeless</span> Luxury.</>,
        sub: "From concept to completion, we transform residential spaces into stunning, functional masterpieces tailored to your lifestyle.",
        cta: { label: "Explore Residential", href: "/services/residential-construction" },
    },
    {
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2400&auto=format&fit=crop",
        eyebrow: "Commercial Construction",
        heading: <>Spaces That<br /><span className="text-secondary">Inspire</span> Business.</>,
        sub: "Delivering world-class commercial spaces designed to elevate your brand and maximise productivity across the USA and Europe.",
        cta: { label: "See Commercial Projects", href: "/services/commercial-construction" },
    },
];

export default function Hero() {
    const [active, setActive] = useState(0);
    const [dir, setDir] = useState(1);

    const go = (next: number, d = 1) => { setDir(d); setActive(next); };
    const prev = () => go((active - 1 + SLIDES.length) % SLIDES.length, -1);
    const next = () => go((active + 1) % SLIDES.length, 1);

    useEffect(() => {
        const t = setInterval(() => go((active + 1) % SLIDES.length, 1), 6000);
        return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [active]);

    const variants = {
        enter: (d: number) => ({ opacity: 0, x: d > 0 ? 60 : -60 }),
        center: { opacity: 1, x: 0 },
        exit: (d: number) => ({ opacity: 0, x: d > 0 ? -60 : 60 }),
    };

    const slide = SLIDES[active];

    return (
        <section className="relative w-full overflow-hidden flex items-center justify-center" style={{ height: "calc(100vh - 4rem)" }}>

            {/* Backgrounds */}
            <AnimatePresence initial={false}>
                <motion.div
                    key={active}
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1.02 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.1, ease: "easeInOut" }}
                    className="absolute inset-0 z-0"
                >
                    <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/55 to-primary z-10" />
                    <div
                        className="w-full h-full bg-cover bg-center"
                        style={{ backgroundImage: `url(${slide.image})` }}
                    />
                </motion.div>
            </AnimatePresence>

            {/* Content */}
            <div className="relative z-20 w-full">
                <div className="container mx-auto">
                    <AnimatePresence mode="wait" custom={dir}>
                        <motion.div
                            key={active}
                            custom={dir}
                            variants={variants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{ duration: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
                            className="max-w-3xl"
                        >
                            {/* Eyebrow */}
                            <div className="flex items-center gap-3 mb-5 sm:mb-8">
                                <div className="w-8 sm:w-12 h-[1px] bg-secondary" />
                                <span className="text-secondary text-[10px] sm:text-xs font-medium tracking-[0.2em] sm:tracking-[0.3em] uppercase">
                                    {slide.eyebrow}
                                </span>
                            </div>

                            {/* Headline */}
                            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-white leading-[1.05] mb-5 sm:mb-8">
                                {slide.heading}
                            </h1>

                            {/* Sub */}
                            <p className="text-white/70 text-base sm:text-lg md:text-xl leading-relaxed mb-8 sm:mb-12 max-w-xl">
                                {slide.sub}
                            </p>

                            {/* CTAs */}
                            <div className="flex flex-col sm:flex-row items-start gap-4">
                                <Link
                                    href={slide.cta.href}
                                    className="group inline-flex items-center gap-3 bg-secondary text-primary px-6 sm:px-8 py-3 sm:py-4 font-heading font-semibold text-sm tracking-wide transition-all duration-300 hover:bg-white"
                                >
                                    {slide.cta.label}
                                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                </Link>
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center text-white/80 hover:text-secondary text-sm font-medium tracking-widest uppercase border-b border-white/20 hover:border-secondary pb-1 transition-all duration-300 sm:mt-1"
                                >
                                    Request Consultation
                                </Link>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>

            {/* Prev / Next arrows */}
            <button onClick={prev} aria-label="Previous slide"
                className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 flex items-center justify-center border border-white/20 text-white/60 hover:bg-secondary hover:border-secondary hover:text-primary transition-all duration-200">
                <ChevronLeft size={18} />
            </button>
            <button onClick={next} aria-label="Next slide"
                className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 flex items-center justify-center border border-white/20 text-white/60 hover:bg-secondary hover:border-secondary hover:text-primary transition-all duration-200">
                <ChevronRight size={18} />
            </button>

            {/* Dot indicators */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3">
                {SLIDES.map((_, i) => (
                    <button key={i} onClick={() => go(i, i > active ? 1 : -1)} aria-label={`Slide ${i + 1}`}
                        className={`transition-all duration-300 rounded-full ${i === active ? "w-8 h-[3px] bg-secondary" : "w-2 h-[3px] bg-white/30 hover:bg-white/60"}`}
                    />
                ))}
            </div>
        </section>
    );
}
