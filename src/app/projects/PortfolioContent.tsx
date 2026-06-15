"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { PROJECTS, CATEGORIES } from "@/lib/projects-data";
import PageHero from "@/components/PageHero";

export default function PortfolioContent() {
    const [active, setActive] = useState<string>("All");

    const filtered = active === "All" ? PROJECTS : PROJECTS.filter(p => p.category === active);

    return (
        <main className="min-h-screen bg-background pb-24">
            <PageHero
                title="Featured Work"
                subtitle="Explore our portfolio of residential, commercial, interior design, and renovation projects."
                page="projects"
            />

            <div className="container mx-auto px-6 pt-16">
                {/* Filters */}
                <div className="flex flex-wrap items-center gap-3 mb-14">
                    {["All", ...CATEGORIES].map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActive(cat)}
                            className={`px-5 py-2 text-xs uppercase tracking-widest font-medium transition-all duration-200 rounded-full border ${
                                active === cat
                                    ? "bg-secondary border-secondary text-primary"
                                    : "border-primary/15 text-text/50 hover:border-secondary/50 hover:text-secondary"
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <AnimatePresence mode="popLayout">
                        {filtered.map((project, index) => {
                            const isTall = index % 3 === 0;
                            return (
                                <motion.div
                                    key={project.slug}
                                    layout
                                    initial={{ opacity: 0, scale: 0.96 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.96 }}
                                    transition={{ duration: 0.4, delay: index * 0.04 }}
                                    className={`group relative overflow-hidden bg-neutral-200 ${isTall ? "md:row-span-2 h-[500px] md:h-full min-h-[500px]" : "h-[360px]"}`}
                                >
                                    <Link href={`/projects/${project.slug}`} className="absolute inset-0 z-10" />
                                    <div
                                        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                                        style={{ backgroundImage: `url(${project.coverImage})` }}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                                    {/* Hover overlay */}
                                    <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-400" />

                                    {/* Content */}
                                    <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                                        <span className="text-secondary text-[10px] font-bold uppercase tracking-[0.25em] mb-1.5 block">{project.category}</span>
                                        <h3 className="text-white font-heading font-bold text-lg leading-snug mb-1">{project.title}</h3>
                                        <div className="flex items-center gap-1.5 text-white/50 text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                            <MapPin size={10} /> {project.location} · {project.year}
                                        </div>
                                    </div>

                                    {/* Arrow badge */}
                                    <div className="absolute top-4 right-4 w-9 h-9 bg-secondary flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 z-20">
                                        <ArrowUpRight size={16} className="text-primary" />
                                    </div>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </motion.div>

                {filtered.length === 0 && (
                    <div className="text-center py-24">
                        <p className="text-text/40 font-heading text-xl mb-4">No projects in this category yet.</p>
                        <button onClick={() => setActive("All")} className="text-secondary text-xs uppercase tracking-widest hover:underline">
                            View All
                        </button>
                    </div>
                )}
            </div>
        </main>
    );
}
