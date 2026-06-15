"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { SERVICES } from "@/lib/services-data";
import { PROJECTS, CATEGORIES } from "@/lib/projects-data";

const ABOUT_LINKS = [
    { label: "About Us", href: "/about" },
    { label: "Our Team", href: "/team" },
];

export default function NavBar() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [servicesOpen, setServicesOpen] = useState(false);
    const [aboutOpen, setAboutOpen] = useState(false);
    const [projectsOpen, setProjectsOpen] = useState(false);
    const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
    const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
    const [mobileProjectsOpen, setMobileProjectsOpen] = useState(false);

    const servicesRef = useRef<HTMLDivElement>(null);
    const aboutRef    = useRef<HTMLDivElement>(null);
    const projectsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) setServicesOpen(false);
            if (aboutRef.current    && !aboutRef.current.contains(e.target as Node))    setAboutOpen(false);
            if (projectsRef.current && !projectsRef.current.contains(e.target as Node)) setProjectsOpen(false);
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    return (
        <>
            <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-primary/8 shadow-sm">
                <div className="container mx-auto flex items-center justify-between h-16">

                    {/* Logo */}
                    <Link href="/" aria-label="Prime Edge Home">
                        <Image src="/primedgelogo.png" alt="Prime Edge Interiors & Construction"
                            width={140} height={40} className="h-10 w-auto object-contain" priority />
                    </Link>

                    {/* Desktop nav */}
                    <nav className="hidden md:flex items-center gap-6 lg:gap-9">

                        {/* About dropdown */}
                        <div ref={aboutRef} className="relative">
                            <button onClick={() => setAboutOpen(p => !p)} className="nav-link flex items-center gap-1" aria-expanded={aboutOpen}>
                                About <ChevronDown size={13} className={`transition-transform duration-200 ${aboutOpen ? "rotate-180" : ""}`} />
                            </button>
                            <AnimatePresence>
                                {aboutOpen && (
                                    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} transition={{ duration: 0.15 }}
                                        className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-44 bg-white border border-primary/8 shadow-xl py-2 z-50">
                                        {ABOUT_LINKS.map(l => (
                                            <Link key={l.href} href={l.href} onClick={() => setAboutOpen(false)}
                                                className="block px-5 py-3 text-sm text-primary/80 hover:text-secondary hover:bg-accent transition-colors">
                                                {l.label}
                                            </Link>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Services dropdown */}
                        <div ref={servicesRef} className="relative">
                            <button onClick={() => setServicesOpen(p => !p)} className="nav-link flex items-center gap-1" aria-expanded={servicesOpen}>
                                Services <ChevronDown size={13} className={`transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`} />
                            </button>
                            <AnimatePresence>
                                {servicesOpen && (
                                    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} transition={{ duration: 0.18 }}
                                        className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-72 bg-white border border-primary/8 shadow-xl py-2 z-50">
                                        <Link href="/services" onClick={() => setServicesOpen(false)}
                                            className="flex items-center gap-3 px-5 py-3 text-xs font-heading font-semibold text-secondary uppercase tracking-widest border-b border-primary/6 hover:bg-accent transition-colors">
                                            All Services →
                                        </Link>
                                        {SERVICES.map(s => (
                                            <Link key={s.slug} href={`/services/${s.slug}`} onClick={() => setServicesOpen(false)}
                                                className="flex items-center gap-3 px-5 py-3 hover:bg-accent transition-colors group">
                                                <div className="w-7 h-7 bg-secondary/10 flex items-center justify-center shrink-0 group-hover:bg-secondary/20 transition-colors">
                                                    <s.icon size={13} className="text-secondary" strokeWidth={1.5} />
                                                </div>
                                                <span className="text-sm text-primary/80 group-hover:text-secondary transition-colors">{s.title}</span>
                                            </Link>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Projects dropdown */}
                        <div ref={projectsRef} className="relative">
                            <button onClick={() => setProjectsOpen(p => !p)} className="nav-link flex items-center gap-1" aria-expanded={projectsOpen}>
                                Projects <ChevronDown size={13} className={`transition-transform duration-200 ${projectsOpen ? "rotate-180" : ""}`} />
                            </button>
                            <AnimatePresence>
                                {projectsOpen && (
                                    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} transition={{ duration: 0.15 }}
                                        className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-72 bg-white border border-primary/8 shadow-xl py-2 z-50">
                                        <Link href="/projects" onClick={() => setProjectsOpen(false)}
                                            className="flex items-center gap-3 px-5 py-3 text-xs font-heading font-semibold text-secondary uppercase tracking-widest border-b border-primary/6 hover:bg-accent transition-colors">
                                            All Projects →
                                        </Link>
                                        {CATEGORIES.map(cat => (
                                            <Link key={cat} href={`/projects?category=${encodeURIComponent(cat)}`} onClick={() => setProjectsOpen(false)}
                                                className="block px-5 py-3 text-sm text-primary/80 hover:text-secondary hover:bg-accent transition-colors">
                                                {cat}
                                            </Link>
                                        ))}
                                        <div className="border-t border-primary/6 mt-1 pt-1">
                                            {PROJECTS.slice(0, 3).map(p => (
                                                <Link key={p.slug} href={`/projects/${p.slug}`} onClick={() => setProjectsOpen(false)}
                                                    className="flex items-center gap-3 px-5 py-2.5 hover:bg-accent transition-colors group">
                                                    <div className="w-8 h-8 bg-cover bg-center shrink-0 overflow-hidden"
                                                        style={{ backgroundImage: `url(${p.coverImage})` }} />
                                                    <div className="min-w-0">
                                                        <p className="text-xs font-medium text-primary/80 group-hover:text-secondary transition-colors truncate">{p.title}</p>
                                                        <p className="text-[10px] text-text/40 truncate">{p.location}</p>
                                                    </div>
                                                </Link>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

        <Link href="/gallery"   className="nav-link">Gallery</Link>
                        <Link href="/blog"       className="nav-link">Blog</Link>
                        <Link href="/contact-us" className="nav-link">Contact</Link>                    </nav>

                    {/* CTA + hamburger */}
                    <div className="flex items-center gap-4">
                        <Link href="/contact" className="hidden md:inline-block bg-secondary text-primary text-xs font-heading font-semibold px-5 py-2 tracking-wide hover:bg-primary hover:text-accent transition-colors">
                            Book Consultation
                        </Link>
                        <button onClick={() => setMobileOpen(true)} className="md:hidden text-primary hover:text-secondary transition-colors" aria-label="Open menu">
                            <Menu size={22} />
                        </button>
                    </div>
                </div>
            </header>

            {/* ── Mobile menu ── */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div initial={{ opacity: 0, x: "100%" }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: "100%" }}
                        transition={{ type: "tween", duration: 0.3 }}
                        className="fixed inset-0 z-[60] bg-white flex flex-col overflow-y-auto">

                        <div className="container mx-auto flex items-center justify-between h-16 border-b border-primary/8 shrink-0">
                            <Image src="/primedgelogo.png" alt="Prime Edge" width={120} height={36} className="h-9 w-auto object-contain" />
                            <button onClick={() => setMobileOpen(false)} className="text-primary hover:text-secondary" aria-label="Close"><X size={22} /></button>
                        </div>

                        <div className="container mx-auto flex-1 py-4">
                            <Link href="/" onClick={() => setMobileOpen(false)} className="mobile-link">Home</Link>

                            {/* About accordion */}
                            <div>
                                <button onClick={() => setMobileAboutOpen(p => !p)} className="mobile-link">
                                    About <ChevronDown size={16} className={`transition-transform ${mobileAboutOpen ? "rotate-180" : ""}`} />
                                </button>
                                <AnimatePresence>
                                    {mobileAboutOpen && (
                                        <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                                            <div className="pl-4 ml-4 border-l-2 border-secondary/20 py-2 mb-2">
                                            {ABOUT_LINKS.map(l => (
                                                <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)} className="mobile-link-sm">{l.label}</Link>
                                            ))}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            {/* Services accordion */}
                            <div>
                                <button onClick={() => setMobileServicesOpen(p => !p)} className="mobile-link">
                                    Services <ChevronDown size={16} className={`transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`} />
                                </button>
                                <AnimatePresence>
                                    {mobileServicesOpen && (
                                        <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                                            <div className="pl-3 ml-2 border-l-2 border-secondary/25 py-1 mb-1">
                                            <Link href="/services" onClick={() => setMobileOpen(false)} className="mobile-link-sm text-secondary font-semibold">All Services</Link>
                                            {SERVICES.map(s => (
                                                <Link key={s.slug} href={`/services/${s.slug}`} onClick={() => setMobileOpen(false)} className="mobile-link-sm">{s.title}</Link>
                                            ))}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            {/* Projects accordion */}
                            <div>
                                <button onClick={() => setMobileProjectsOpen(p => !p)} className="mobile-link">
                                    Projects <ChevronDown size={16} className={`transition-transform ${mobileProjectsOpen ? "rotate-180" : ""}`} />
                                </button>
                                <AnimatePresence>
                                    {mobileProjectsOpen && (
                                        <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                                            <div className="pl-3 ml-2 border-l-2 border-secondary/25 py-1 mb-1">
                                            <Link href="/projects" onClick={() => setMobileOpen(false)} className="mobile-link-sm text-secondary font-semibold">All Projects</Link>
                                            {CATEGORIES.map(cat => (
                                                <Link key={cat} href={`/projects?category=${encodeURIComponent(cat)}`} onClick={() => setMobileOpen(false)} className="mobile-link-sm">{cat}</Link>
                                            ))}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            <Link href="/gallery"    onClick={() => setMobileOpen(false)} className="mobile-link">Gallery</Link>
                            <Link href="/blog"       onClick={() => setMobileOpen(false)} className="mobile-link">Blog</Link>
                            <Link href="/contact-us" onClick={() => setMobileOpen(false)} className="mobile-link">Contact</Link>
                        </div>

                        <div className="container mx-auto pb-10 shrink-0">
                            <Link href="/contact" onClick={() => setMobileOpen(false)}
                                className="block w-full text-center bg-secondary text-primary py-3 font-heading font-semibold text-sm tracking-wide hover:bg-primary hover:text-accent transition-colors">
                                Book Consultation
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <style jsx global>{`
                .nav-link{font-size:.72rem;font-weight:600;text-transform:uppercase;letter-spacing:.18em;color:#1F2937;transition:color .2s}
                .nav-link:hover{color:#C9A227}
                .mobile-link{display:flex;align-items:center;justify-content:space-between;padding:.85rem 0;font-size:1rem;font-weight:600;color:#1F2937;border-bottom:1px solid rgba(31,41,55,.07);transition:color .2s;width:100%;text-align:left;background:none;border-left:none;border-right:none;border-top:none;cursor:pointer}
                .mobile-link:hover{color:#C9A227}
                .mobile-link-sm{display:block;padding:.55rem 0;font-size:.82rem;color:rgba(31,41,55,.6);transition:color .2s;line-height:1.4}
                .mobile-link-sm:hover{color:#C9A227}
            `}</style>
        </>
    );
}
