"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import { useState } from "react";
import { GALLERY_IMAGES } from "@/lib/local-gallery";

interface GalleryImage {
  src: string;
  alt: string;
}

export default function InspirationGallery() {
  const images: GalleryImage[] = GALLERY_IMAGES.map(img => ({
    src: img.src,
    alt: img.alt
  }));
  
  const [selected, setSelected] = useState<string | null>(null);
  const [selectedAlt, setSelectedAlt] = useState("");
  const loading = false;

  return (
    <section className="py-32 bg-background">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <div className="flex items-center gap-4 mb-5">
              <div className="w-8 h-[2px] bg-secondary" />
              <span className="text-secondary text-xs font-medium tracking-[0.3em] uppercase">Project Gallery</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary leading-tight">Our Work in Focus</h2>
          </div>
        </div>

        {images.length > 0 ? (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {images.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="relative group cursor-zoom-in break-inside-avoid overflow-hidden"
                onClick={() => { setSelected(img.src); setSelectedAlt(img.alt); }}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-auto transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <div className="w-10 h-10 bg-secondary flex items-center justify-center">
                    <ZoomIn className="text-primary" size={18} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-text/40">No images available</p>
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-primary/95 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={() => setSelected(null)}
          >
            <button className="absolute top-6 right-6 w-10 h-10 bg-secondary/20 flex items-center justify-center text-accent hover:bg-secondary hover:text-primary transition-all" aria-label="Close">
              <X size={20} />
            </button>
            <motion.img
              initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.3 }}
              src={selected} alt={selectedAlt}
              className="max-w-full max-h-[88vh] object-contain shadow-2xl"
              onClick={e => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
