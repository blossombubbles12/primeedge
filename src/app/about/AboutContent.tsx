"use client";

import { motion } from "framer-motion";
import { Target, Eye, ArrowRight } from "lucide-react";
import Link from "next/link";
import PageHero from "@/components/PageHero";

const coreValues = [
    {
        image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=800&auto=format&fit=crop",
        title: "Quality",
        description: "We never compromise on materials, craftsmanship, or execution. Every project reflects our commitment to excellence.",
    },
    {
        image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=800&auto=format&fit=crop",
        title: "Integrity",
        description: "We operate with complete transparency, honesty, and professionalism in every client relationship.",
    },
    {
        image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=800&auto=format&fit=crop",
        title: "Innovation",
        description: "We embrace modern design thinking and construction methods to deliver forward-looking solutions.",
    },
    {
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=800&auto=format&fit=crop",
        title: "Client Satisfaction",
        description: "Your vision is our mission. We work tirelessly until every detail meets and exceeds your expectations.",
    },
];

const ceo = {
    name: "Randolph Wayne Flowers",
    role: "Founder & Chief Executive Officer",
    bio: "Randolph Wayne Flowers is the visionary founder and CEO of Prime Edge Interiors & Construction. With over 20 years of experience in the construction and interior design industry, Randolph has led the company from its inception to become a trusted name in premium construction and design. His commitment to excellence, integrity, and innovative solutions drives Prime Edge's mission to transform spaces and exceed client expectations. Randolph's leadership philosophy centers on building lasting relationships, maintaining the highest quality standards, and fostering a culture of continuous improvement.",
    image: "/public/ceo-about-us.jpg",
};

const teamMembers = [
    {
        name: "James Mitchell", role: "Lead Architect",
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop",
    },
    {
        name: "Sofia Laurent", role: "Senior Interior Designer",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
    },
    {
        name: "Marcus Webb", role: "Project Manager",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop",
    },
    {
        name: "Hannah Bauer", role: "Site Supervisor",
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop",
    },
];

// Gallery images for the new visual section
const galleryImages = [
    "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1587582423116-ec07293f0395?q=80&w=1200&auto=format&fit=crop",
];

export default function AboutContent() {
    return (
        <main className="min-h-screen bg-background text-text pb-24 overflow-x-hidden">

            <PageHero
                title="About Us"
                subtitle="Premium construction and interior design — built on quality, driven by innovation."
                page="about"
            />

            {/* Company overview + side image */}
            <section className="container mx-auto py-20 mb-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-8 h-[2px] bg-secondary" />
                            <span className="text-secondary text-xs font-medium tracking-[0.3em] uppercase">Who We Are</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-6 leading-tight">
                            Building Excellence <span className="text-secondary">Since Day One.</span>
                        </h2>
                        <p className="text-text/70 leading-relaxed mb-5">
                            Prime Edge Interiors &amp; Construction is a modern, premium construction and interior design company committed to transforming ideas into remarkable spaces. We specialise in residential construction, commercial development, interior design, renovation, space planning, and project management.
                        </p>
                        <p className="text-text/70 leading-relaxed">
                            Founded on the principles of quality, integrity, and innovation, we serve clients across residential, commercial, hospitality, healthcare, and retail sectors — delivering projects that are beautiful, functional, and built to last.
                        </p>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
                        <div className="relative h-[420px] overflow-hidden">
                            <div className="absolute inset-0 bg-cover bg-center"
                                style={{ backgroundImage: `url(${galleryImages[0]})` }} />
                            <div className="absolute inset-0 bg-primary/10" />
                        </div>
                        {/* Floating accent image */}
                        <div className="absolute -bottom-8 -left-8 w-48 h-36 overflow-hidden border-4 border-white shadow-xl hidden md:block">
                            <div className="w-full h-full bg-cover bg-center"
                                style={{ backgroundImage: `url(${galleryImages[1]})` }} />
                        </div>
                        <div className="absolute top-6 -right-0 w-6 h-full bg-secondary/20" />
                    </motion.div>
                </div>
            </section>

            {/* Stats */}
            <section className="bg-primary py-16 mb-24">
                <div className="container mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {[
                            { value: "150+", label: "Projects Completed" },
                            { value: "200+", label: "Happy Clients" },
                            { value: "10+", label: "Years Experience" },
                            { value: "50+", label: "Team Members" },
                        ].map((stat, idx) => (
                            <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }} transition={{ delay: idx * 0.1 }}>
                                <p className="text-4xl font-heading font-bold text-secondary mb-2">{stat.value}</p>
                                <p className="text-accent/70 text-sm uppercase tracking-widest">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Construction image gallery strip */}
            <section className="mb-24 overflow-hidden">
                <div className="container mx-auto mb-10">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-[2px] bg-secondary" />
                        <span className="text-secondary text-xs font-medium tracking-[0.3em] uppercase">Our Work</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary">Projects That Define Us</h2>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-1">
                    {galleryImages.slice(0, 6).map((img, i) => (
                        <motion.div key={i} initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                            className="relative overflow-hidden group" style={{ height: i === 0 || i === 5 ? "340px" : "240px" }}>
                            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                                style={{ backgroundImage: `url(${img})` }} />
                            <div className="absolute inset-0 bg-primary/30 group-hover:bg-primary/10 transition-colors duration-300" />
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="container mx-auto mb-24">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {[
                        {
                            icon: Target,
                            title: "Our Mission",
                            text: "To deliver premium interior and construction solutions that exceed client expectations through quality, innovation, and integrity — creating spaces that are both beautiful and enduringly functional.",
                            img: galleryImages[2],
                        },
                        {
                            icon: Eye,
                            title: "Our Vision",
                            text: "To become a leading construction and interior design company recognised for excellence, innovation, and integrity across every project we deliver — setting the benchmark for premium spaces across the globe.",
                            img: galleryImages[3],
                        },
                    ].map(({ icon: Icon, title, text, img }, i) => (
                        <motion.div key={title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }} transition={{ delay: i * 0.15 }}
                            className="relative overflow-hidden group">
                            <div className="h-52 relative">
                                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                                    style={{ backgroundImage: `url(${img})` }} />
                                <div className="absolute inset-0 bg-primary/60" />
                                <div className="absolute inset-0 flex items-center px-8">
                                    <div className="flex items-center gap-3">
                                        <Icon className="text-secondary shrink-0" size={28} />
                                        <h2 className="text-2xl font-heading font-bold text-white">{title}</h2>
                                    </div>
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-secondary" />
                            </div>
                            <div className="bg-accent p-8 border-l-4 border-secondary">
                                <p className="text-text/70 leading-relaxed">{text}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* CEO Section */}
            <section className="container mx-auto py-20 mb-24">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-8 h-[2px] bg-secondary" />
                            <span className="text-secondary text-xs font-medium tracking-[0.3em] uppercase">Our Leader</span>
                        </div>
                        <h3 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-3">{ceo.name}</h3>
                        <p className="text-secondary font-semibold mb-5">{ceo.role}</p>
                        <p className="text-text/70 leading-relaxed">{ceo.bio}</p>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                        <div className="relative h-[450px] overflow-hidden rounded-lg shadow-xl">
                            <img src={ceo.image} alt={ceo.name} className="w-full h-full object-cover" />
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Core Values */}
            <section className="bg-accent py-24 mb-24">
                <div className="container mx-auto">
                    <div className="text-center mb-16">
                        <p className="text-secondary tracking-[0.2em] uppercase text-sm font-bold mb-4">What Drives Us</p>
                        <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary">Our Core Values</h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {coreValues.map((value, idx) => (
                            <motion.div key={value.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }} transition={{ delay: idx * 0.1 }}
                                className="bg-white overflow-hidden group hover:shadow-lg transition-shadow duration-300">
                                <div className="h-44 relative overflow-hidden">
                                    <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                                        style={{ backgroundImage: `url(${value.image})` }} />
                                    <div className="absolute inset-0 bg-primary/40 group-hover:bg-primary/25 transition-colors duration-300" />
                                    <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-secondary" />
                                </div>
                                <div className="p-6">
                                    <h3 className="text-lg font-heading font-semibold text-primary mb-2">{value.title}</h3>
                                    <p className="text-text/60 text-sm leading-relaxed">{value.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Meet The Team */}
            <section className="container mx-auto mb-24">
                <div className="text-center mb-16">
                    <p className="text-secondary tracking-[0.2em] uppercase text-sm font-bold mb-4">Our People</p>
                    <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary">Meet The Team</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {teamMembers.map((member, idx) => (
                        <motion.div key={member.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }} transition={{ delay: idx * 0.1 }}
                            className="group overflow-hidden bg-accent hover:shadow-lg transition-shadow duration-300">
                            <div className="relative h-72 overflow-hidden">
                                <div className="absolute inset-0 bg-cover bg-center bg-top transition-transform duration-500 group-hover:scale-105"
                                    style={{ backgroundImage: `url(${member.image})` }} />
                                <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent" />
                            </div>
                            <div className="p-5 border-l-4 border-secondary bg-white">
                                <h3 className="font-heading font-semibold text-primary text-base">{member.name}</h3>
                                <p className="text-secondary text-xs uppercase tracking-widest mt-1">{member.role}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="container mx-auto text-center pb-8">
                <h2 className="text-3xl md:text-5xl font-heading font-bold text-primary mb-6">Ready to Start Your Project?</h2>
                <p className="text-text/60 mb-10 max-w-xl mx-auto">
                    Let&apos;s build something exceptional together. Get in touch with our team today.
                </p>
                <Link href="/contact"
                    className="inline-flex items-center gap-3 bg-secondary text-primary px-10 py-4 font-bold uppercase tracking-widest text-sm hover:bg-primary hover:text-accent transition-all duration-300">
                    Get In Touch <ArrowRight size={18} />
                </Link>
            </section>
        </main>
    );
}
