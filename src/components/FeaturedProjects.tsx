"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getProjects } from "@/app/actions";
import { useEffect, useState } from "react";

const mockProjects = [
    { id: "manhattan-sky-residence",   title: "Manhattan Sky Residence",     category: "Residential", location: "New York, USA",      media: [{ url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1400&auto=format&fit=crop" }] },
    { id: "silicon-valley-tech-hub",   title: "Silicon Valley Tech Hub",     category: "Commercial",  location: "San Jose, USA",      media: [{ url: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1400&auto=format&fit=crop" }] },
    { id: "london-georgian-townhouse", title: "London Georgian Townhouse",   category: "Renovation",  location: "London, UK",         media: [{ url: "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?q=80&w=1400&auto=format&fit=crop" }] },
    { id: "barcelona-beachfront-villa",title: "Barcelona Beachfront Villa",  category: "Residential", location: "Barcelona, Spain",   media: [{ url: "https://images.unsplash.com/photo-1552353617-3bfd679b3bdd?q=80&w=1400&auto=format&fit=crop" }] },
];

export default function FeaturedProjects() {
    const [projects, setProjects] = useState<any[]>([]);

    useEffect(() => {
        getProjects().then(data => setProjects(data));
    }, []);

    const display = projects.length > 0 ? projects.slice(0, 4) : mockProjects;

    return (
        <section className="py-32 bg-primary">
            <div className="container mx-auto">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
                    <div>
                        <div className="flex items-center gap-4 mb-5">
                            <div className="w-8 h-[2px] bg-secondary" />
                            <span className="text-secondary text-xs font-medium tracking-[0.3em] uppercase">Portfolio</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-heading font-bold text-white leading-tight">Featured Work</h2>
                    </div>
                    <Link
                        href="/projects"
                        className="group inline-flex items-center gap-2 text-white/40 hover:text-secondary text-sm uppercase tracking-widest transition-colors pb-1 border-b border-transparent hover:border-secondary"
                    >
                        View All Projects
                        <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </Link>
                </div>

                {/* Asymmetric grid — tall card + 3 normal */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                    {display.map((project, index) => {
                        const imageUrl = Array.isArray(project.media) ? project.media[0]?.url : project.media;
                        const isFeature = index === 0;
                        const colClass = isFeature ? "md:col-span-7" : "md:col-span-5";
                        const heightClass = isFeature ? "h-[500px] md:h-[580px]" : "h-[260px] md:h-[280px]";

                        if (index > 1 && !isFeature) {
                            // Row 2 — split 5/7
                            if (index === 2) return (
                                <Link href={`/projects/${project.id}`} key={project.id} className="md:col-span-5">
                                    <ProjectCard project={project} imageUrl={imageUrl} height="h-[260px] md:h-[280px]" />
                                </Link>
                            );
                            if (index === 3) return (
                                <Link href={`/projects/${project.id}`} key={project.id} className="md:col-span-7">
                                    <ProjectCard project={project} imageUrl={imageUrl} height="h-[260px] md:h-[280px]" />
                                </Link>
                            );
                        }

                        return (
                            <Link href={`/projects/${project.id}`} key={project.id} className={colClass}>
                                <ProjectCard project={project} imageUrl={imageUrl} height={heightClass} />
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

function ProjectCard({ project, imageUrl, height }: { project: any; imageUrl: string; height: string }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`group relative ${height} overflow-hidden bg-primary/50 cursor-pointer w-full`}
        >
            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: `url(${imageUrl})` }} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-secondary text-[10px] uppercase tracking-[0.3em] mb-1 font-medium">{project.category}</p>
                <h3 className="text-white font-heading font-semibold text-lg leading-snug">{project.title}</h3>
                {project.location && <p className="text-white/40 text-xs mt-1">{project.location}</p>}
            </div>
            <div className="absolute top-5 right-5 w-9 h-9 bg-secondary flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                <ArrowUpRight size={16} className="text-primary" />
            </div>
        </motion.div>
    );
}
