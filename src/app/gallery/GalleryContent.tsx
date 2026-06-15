"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import { GALLERY_IMAGES } from "@/lib/local-gallery";
import PageHero from "@/components/PageHero";

interface GalleryItem {
    src: string;
    alt: string;
}

export default function GalleryContent() {
    const images: GalleryItem[] = GALLERY_IMAGES.map(img => ({
        src: img.src,
        alt: img.alt
    }));
    
    const [activeTag, setActiveTag] = useState("All");
    const [lightbox, setLightbox] = useState<GalleryItem | null>(null);
    const loading = false;

    // All images, no tag filtering for local gallery
    const filtered = images;

    const lightboxUrl = lightbox ? lightbox.src : "";

    return (
        <main className="min-h-screen bg-background pb-24">
            <PageHero
                title="Gallery"
                subtitle="A curated showcase of our construction, interior design, and renovation work."
                page="gallery"
                image="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=85&w=2400&auto=format&fit=crop"
                breadcrumbs={[{ label: "Home", href: "/" }, { label: "Gallery" }]}
            />

            <div className="container mx-auto px-6 pt-16">

                {/* Masonry grid */}
                {filtered.length > 0 ? (
                    <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
                        {filtered.map((img, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.04 }}
                                className="relative group cursor-zoom-in break-inside-avoid overflow-hidden"
                                onClick={() => setLightbox(img)}
                            >
                                <img
                                    src={img.src}
                                    alt={img.alt}
                                    loading="lazy"
                                    className="w-full h-auto block transition-transform duration-700 group-hover:scale-105"
                                />

                                {/* Hover overlay */}
                                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/40 transition-colors duration-300 flex items-end">
                                    <div className="w-full p-4 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                                        <p className="text-accent text-xs leading-snug truncate mb-1">{img.alt}</p>
                                    </div>
                                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-secondary flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <ZoomIn size={18} className="text-primary" />
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-24">
                        <p className="text-text/40 text-xl font-heading mb-4">No images to display. Add images to /public/gallery</p>
                    </div>
                )}
            </div>

            {/* Lightbox */}
            <AnimatePresence>
                {lightbox && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[70] bg-black/95 flex items-center justify-center p-4"
                        onClick={() => setLightbox(null)}
                    >
                        {/* Controls */}
                        <div className="absolute top-5 right-5 flex gap-3 z-10">
                            <button
                                onClick={() => setLightbox(null)}
                                className="w-10 h-10 bg-white/10 hover:bg-secondary flex items-center justify-center transition-colors"
                                aria-label="Close"
                            >
                                <X size={16} className="text-white" />
                            </button>
                        </div>

                        {/* Image */}
                        <motion.div
                            initial={{ scale: 0.92, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.3 }}
                            className="max-w-5xl w-full"
                            onClick={e => e.stopPropagation()}
                        >
                            <img
                                src={lightboxUrl}
                                alt={lightbox.alt}
                                className="w-full max-h-[85vh] object-contain shadow-2xl"
                            />
                            <p className="text-white/50 text-sm text-center mt-4">
                                {lightbox.alt}
                            </p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </main>
    );
}
