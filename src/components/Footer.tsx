import Link from "next/link";
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from "lucide-react";
import { PROJECTS } from "@/lib/projects-data";

const companyLinks = [
    { label: "About Us",  href: "/about" },
    { label: "Our Team",  href: "/team" },
    { label: "Services",  href: "/services" },
    { label: "Gallery",   href: "/gallery" },
    { label: "Blog",      href: "/blog" },
    { label: "Contact",   href: "/contact-us" },
];

const legalLinks = [
    { label: "Privacy Policy",   href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
];

export default function Footer() {
    return (
        <footer className="bg-primary">
            <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-secondary to-transparent opacity-30" />

            <div className="container mx-auto py-12 sm:py-16 lg:py-20">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 mb-12 lg:mb-16">

                    {/* Brand */}
                    <div className="sm:col-span-2 lg:col-span-4">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="w-1 h-7 bg-secondary" />
                            <span className="text-xl font-heading font-bold text-accent tracking-wide">Prime Edge</span>
                        </div>
                        <p className="text-white/50 text-sm leading-relaxed max-w-xs mb-8">
                            Building Spaces. Creating Experiences. Premium construction and interior design solutions across residential, commercial, and renovation sectors.
                        </p>
                        <div className="flex gap-3">
                            {[Instagram, Facebook, Twitter].map((Icon, i) => (
                                <a key={i} href="#" className="w-9 h-9 border border-white/10 flex items-center justify-center text-white/40 hover:bg-secondary hover:border-secondary hover:text-primary transition-all duration-200">
                                    <Icon size={15} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Company */}
                    <div className="lg:col-span-2">
                        <h4 className="text-[10px] font-semibold tracking-[0.25em] text-white/30 uppercase mb-6">Company</h4>
                        <ul className="space-y-3">
                            {companyLinks.map(link => (
                                <li key={link.label}>
                                    <Link href={link.href} className="text-sm text-white/50 hover:text-secondary transition-colors duration-200">{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Projects */}
                    <div className="lg:col-span-3">
                        <h4 className="text-[10px] font-semibold tracking-[0.25em] text-white/30 uppercase mb-6">Projects</h4>
                        <ul className="space-y-3">
                            <li>
                                <Link href="/projects" className="text-sm text-secondary/80 hover:text-secondary font-medium transition-colors duration-200">All Projects</Link>
                            </li>
                            {PROJECTS.slice(0, 4).map(p => (
                                <li key={p.slug}>
                                    <Link href={`/projects/${p.slug}`} className="text-sm text-white/50 hover:text-secondary transition-colors duration-200 leading-snug block">{p.title}</Link>
                                </li>
                            ))}
                            <li>
                                <Link href="/projects" className="text-xs text-secondary/50 hover:text-secondary transition-colors duration-200 uppercase tracking-widest">View All →</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="sm:col-span-2 lg:col-span-3">
                        <h4 className="text-[10px] font-semibold tracking-[0.25em] text-white/30 uppercase mb-6">Get In Touch</h4>
                        <ul className="space-y-4">
                            <li>
                                <a href="mailto:info@primeedgeinteriors.com" className="flex items-center gap-3 text-sm text-white/50 hover:text-secondary transition-colors group">
                                    <Mail size={14} className="text-secondary/60 group-hover:text-secondary shrink-0" />
                                    info@primeedgeinteriors.com
                                </a>
                            </li>
                            <li>
                                <a href="tel:+15107532900" className="flex items-center gap-3 text-sm text-white/50 hover:text-secondary transition-colors group">
                                    <Phone size={14} className="text-secondary/60 group-hover:text-secondary shrink-0" />
                                    +1 (510) 753-2900
                                </a>
                            </li>
                            <li className="flex items-start gap-3 text-sm text-white/40">
                                <MapPin size={14} className="text-secondary/50 shrink-0 mt-0.5" />
                                <span>1420 Harbor Bay Pkwy, Suite 300<br />Alameda, CA 94502</span>
                            </li>
                        </ul>

                        {/* Legal */}
                        <div className="mt-8">
                            <ul className="space-y-2">
                                {legalLinks.map(link => (
                                    <li key={link.label}>
                                        <Link href={link.href} className="text-xs text-white/30 hover:text-secondary transition-colors duration-200">{link.label}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="pt-8 border-t border-white/5 flex flex-col items-center gap-3 md:flex-row md:justify-between">
                    <p className="text-xs text-white/25 text-center md:text-left">
                        &copy; {new Date().getFullYear()} Prime Edge Interiors &amp; Construction. All rights reserved.
                    </p>
                    <p className="text-xs text-white/20 tracking-widest uppercase text-center">Building Spaces. Creating Experiences.</p>
                </div>
            </div>
        </footer>
    );
}
