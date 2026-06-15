"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useRef, useState, useEffect } from "react";
import { SLIDER_IMAGES } from "@/lib/local-sliders";

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y       = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const slides = SLIDER_IMAGES;
  const [current, setCurrent] = useState(0);

  // Auto-advance
  useEffect(() => {
    if (slides.length <= 1) return;
    const t = setInterval(() => setCurrent(p => (p + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [slides.length]);

  const prev = () => setCurrent(p => (p - 1 + slides.length) % slides.length);
  const next = () => setCurrent(p => (p + 1) % slides.length);

  const slide = slides[current];
  const imageUrl = slide?.src;

  return (
    <section ref={ref} className="relative w-full overflow-hidden flex items-center justify-center" style={{ height: "calc(100vh - 4rem)" }}>
      {/* Slide background */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/50 to-primary z-10" />
        <AnimatePresence mode="sync">
          <motion.div
            key={current}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 bg-cover bg-center scale-105"
            style={{ backgroundImage: `url(${imageUrl})` }}
            role="img"
            aria-label={slide?.alt}
          />
        </AnimatePresence>
      </motion.div>

      {/* Content */}
      <motion.div style={{ opacity }} className="relative z-20 w-full">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: [0.25, 0.1, 0.25, 1] }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-[1px] bg-secondary" />
              <span className="text-secondary text-xs font-medium tracking-[0.3em] uppercase">Premium Construction &amp; Interior Design</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-white leading-[1.05] mb-8">
              Building Spaces.<br />
              <span className="text-secondary">Creating</span> Experiences.
            </h1>
            <p className="text-white/70 text-lg md:text-xl leading-relaxed mb-12 max-w-xl">
              Premium construction and interior design solutions for homes, offices, and commercial developments.
            </p>
            <div className="flex flex-col sm:flex-row items-start gap-5">
              <Link href="/projects" className="group inline-flex items-center gap-3 bg-secondary text-primary px-8 py-4 font-heading font-semibold text-sm tracking-wide hover:bg-white transition-all duration-300">
                View Our Projects <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/contact-us" className="inline-flex items-center gap-3 text-white/80 hover:text-secondary text-sm font-medium tracking-widest uppercase border-b border-white/20 hover:border-secondary pb-1 transition-all duration-300 mt-1">
                Request Consultation
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Slider controls — only if >1 slide */}
      {slides.length > 1 && (
        <>
          <button onClick={prev} aria-label="Previous slide" className="absolute left-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 bg-black/30 hover:bg-secondary flex items-center justify-center transition-colors">
            <ChevronLeft size={20} className="text-white" />
          </button>
          <button onClick={next} aria-label="Next slide" className="absolute right-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 bg-black/30 hover:bg-secondary flex items-center justify-center transition-colors">
            <ChevronRight size={20} className="text-white" />
          </button>
          <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-30 flex gap-2">
            {slides.map((_, i) => (
              <button key={i} onClick={() => setCurrent(i)} aria-label={`Slide ${i + 1}`}
                className={`transition-all duration-300 rounded-full ${i === current ? "w-8 h-2 bg-secondary" : "w-2 h-2 bg-white/30 hover:bg-white/60"}`}
              />
            ))}
          </div>
        </>
      )}

      {/* Scroll indicator */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
        <span className="text-[10px] tracking-[0.4em] text-white/30 uppercase">Scroll</span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-secondary/60 to-transparent" />
      </motion.div>
    </section>
  );
}
