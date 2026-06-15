"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, MapPin, Calendar, User, Layers, Tag } from "lucide-react";
import { ProjectData } from "@/lib/projects-data";
import PageHero from "@/components/PageHero";
import { PROJECTS } from "@/lib/projects-data";

export default function ProjectDetailContent({ project: p }: { project: ProjectData }) {
    const related = PROJECTS.filter(r => r.slug !== p.slug && r.category === p.category).slice(0, 2);

    return (
        <main className="min-h-screen bg-background">
            <PageHero
                title={p.title}
                subtitle={`${p.category} · ${p.location} · ${p.year}`}
                image={p.coverImage}
                breadcrumbs={[
                    { label: "Home", href: "/" },
                    { label: "Projects", href: "/projects" },
                    { label: p.title },
                ]}
            />

            {/* Project meta */}
            <section className="py-16 bg-accent border-b border-primary/8">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        <MetaItem icon={User}     label="Client"   value={p.client} />
                        <MetaItem icon={MapPin}   label="Location" value={p.location} />
                        <MetaItem icon={Calendar} label="Year"     value={p.year} />
                        <MetaItem icon={Layers}   label="Scope"    value={p.scope} />
                    </div>
                </div>
            </section>

            {/* Summary + tags */}
            <section className="py-20">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
                        <div className="lg:col-span-8">
                            <Label text="Project Overview" />
                            <h2 className="text-3xl font-heading font-bold text-primary mb-6">About This Project</h2>
                            <p className="text-text/65 leading-relaxed text-base">{p.summary}</p>
                        </div>
                        <div className="lg:col-span-4">
                            <div className="bg-accent p-8 border border-secondary/10">
                                <Label text="Tags" />
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {p.tags.map(tag => (
                                        <span key={tag} className="inline-flex items-center gap-1.5 bg-secondary/10 text-secondary text-xs font-medium px-3 py-1.5 tracking-wide">
                                            <Tag size={10} /> {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Challenge / Solution / Result */}
            {(p.challenge || p.solution || p.result) && (
                <section className="py-20 bg-primary">
                    <div className="container mx-auto px-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {[
                                { label: "The Challenge", text: p.challenge },
                                { label: "Our Solution",  text: p.solution },
                                { label: "The Result",    text: p.result },
                            ].filter(b => b.text).map((block, i) => (
                                <motion.div
                                    key={block.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="bg-white/5 border border-white/10 p-8 hover:border-secondary/30 transition-colors"
                                >
                                    <div className="w-6 h-[2px] bg-secondary mb-5" />
                                    <h3 className="text-sm font-heading font-semibold text-secondary uppercase tracking-widest mb-4">{block.label}</h3>
                                    <p className="text-white/60 text-sm leading-relaxed">{block.text}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Gallery */}
            {p.gallery.length > 0 && (
                <section className="py-20 bg-background">
                    <div className="container mx-auto px-6">
                        <Label text="Project Gallery" />
                        <h2 className="text-3xl font-heading font-bold text-primary mb-10">Photography</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            {p.gallery.map((src, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.08 }}
                                    className={`relative overflow-hidden group ${i === 0 ? "md:col-span-2 aspect-[16/7]" : "aspect-[4/3]"}`}
                                >
                                    <img
                                        src={src}
                                        alt={`${p.title} — image ${i + 1}`}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-300" />
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Related projects */}
            {related.length > 0 && (
                <section className="py-20 bg-accent">
                    <div className="container mx-auto px-6">
                        <Label text="More Projects" />
                        <h2 className="text-3xl font-heading font-bold text-primary mb-10">Related Work</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {related.map(r => (
                                <Link key={r.slug} href={`/projects/${r.slug}`}
                                    className="group relative h-64 overflow-hidden block">
                                    <img src={r.coverImage} alt={r.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                                    <div className="absolute bottom-0 left-0 right-0 p-6">
                                        <p className="text-secondary text-[10px] uppercase tracking-widest mb-1">{r.category}</p>
                                        <h3 className="text-white font-heading font-semibold">{r.title}</h3>
                                        <p className="text-white/50 text-xs mt-1">{r.location}</p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* CTA */}
            <section className="py-20 bg-primary">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-3xl font-heading font-bold text-white mb-4">Inspired by this project?</h2>
                    <p className="text-white/55 mb-8 max-w-md mx-auto text-sm leading-relaxed">
                        Tell us about your vision and we&apos;ll bring the same level of quality and precision to your project.
                    </p>
                    <Link href="/contact"
                        className="inline-flex items-center gap-3 bg-secondary text-primary px-8 py-4 font-heading font-semibold text-sm tracking-wide hover:bg-white transition-all">
                        Request a Consultation <ArrowRight size={15} />
                    </Link>
                </div>
            </section>
        </main>
    );
}

function MetaItem({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
    return (
        <div>
            <div className="flex items-center gap-2 mb-2">
                <Icon size={14} className="text-secondary" strokeWidth={1.5} />
                <span className="text-[10px] uppercase tracking-[0.2em] text-text/40 font-medium">{label}</span>
            </div>
            <p className="text-sm font-heading font-semibold text-primary">{value}</p>
        </div>
    );
}

function Label({ text }: { text: string }) {
    return (
        <div className="flex items-center gap-3 mb-4">
            <div className="w-6 h-[2px] bg-secondary" />
            <span className="text-secondary text-xs font-medium tracking-[0.2em] uppercase">{text}</span>
        </div>
    );
}
