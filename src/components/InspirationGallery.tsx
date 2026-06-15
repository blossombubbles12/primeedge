"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import { useState } from "react";

const galleryImages = [
    "https://images.unsplash.com/photo-1540932296235-d84c01570fdd?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1599809275372-b40c7e9293ca?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1534349762230-e0cadf78f5da?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1606744837616-56c9a5c6a6eb?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=800&auto=format&fit=crop",
];

export default function InspirationGallery() {
    const [selected, setSelected] = useState<string | null>(null);

    return (
        <section className="py-32 bg-background">
            <div className="container mx-auto">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
                    <div>
                        <div className="flex items-center gap-4 mb-5">
                            <div className="w-8 h-[2px] bg-secondary" />
                            <span className="text-secondary text-xs font-medium tracking-[0.3em] uppercase">Project Gallery</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary leading-tight">Our Work in Focus</h2>
                    </div>
                </div>

                {/* Masonry grid */}
                <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
                    {galleryImages.map((src, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.06 }}
                            className="relative group cursor-zoom-in break-inside-avoid overflow-hidden"
                            onClick={() => setSelected(src)}
                        >
                            <img
                                src={src}
                                alt={`Prime Edge interior and construction project ${i + 1}`}
                                className="w-full h-auto transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/30 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                                <div className="w-10 h-10 bg-secondary flex items-center justify-center">
                                    <ZoomIn className="text-primary" size={18} />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Lightbox */}
            <AnimatePresence>
                {selected && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[70] bg-primary/95 backdrop-blur-sm flex items-center justify-center p-6"
                        onClick={() => setSelected(null)}
                    >
                        <button className="absolute top-6 right-6 w-10 h-10 bg-secondary/20 flex items-center justify-center text-accent hover:bg-secondary hover:text-primary transition-all">
                            <X size={20} />
                        </button>
                        <motion.img
                            initial={{ scale: 0.92, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.3 }}
                            src={selected}
                            alt="Fullscreen project view"
                            className="max-w-full max-h-[88vh] object-contain shadow-2xl"
                            onClick={e => e.stopPropagation()}
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
