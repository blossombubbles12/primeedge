"use client";

import { motion } from "framer-motion";
import { Target, Eye, ShieldCheck, Lightbulb, Users, Star, ArrowRight } from "lucide-react";
import Link from "next/link";
import PageHero from "@/components/PageHero";

const coreValues = [
    {
        icon: ShieldCheck,
        title: "Quality",
        description: "We never compromise on materials, craftsmanship, or execution. Every project reflects our commitment to excellence.",
    },
    {
        icon: ShieldCheck,
        title: "Integrity",
        description: "We operate with complete transparency, honesty, and professionalism in every client relationship.",
    },
    {
        icon: Lightbulb,
        title: "Innovation",
        description: "We embrace modern design thinking and construction methods to deliver forward-looking solutions.",
    },
    {
        icon: Star,
        title: "Client Satisfaction",
        description: "Your vision is our mission. We work tirelessly until every detail meets and exceeds your expectations.",
    },
];

const teamMembers = [
    { name: "Emmanuel Adeyemi", role: "Lead Architect" },
    { name: "Chisom Okafor", role: "Senior Interior Designer" },
    { name: "David Nwosu", role: "Project Manager" },
    { name: "Amaka Eze", role: "Site Supervisor" },
];

export default function AboutContent() {
    return (
        <main className="min-h-screen bg-background text-text pb-24 overflow-x-hidden">

            <PageHero
                title="About Us"
                subtitle="Premium construction and interior design — built on quality, driven by innovation."
                page="about"
            />

            {/* Company overview */}
            <section className="container mx-auto px-6 py-20 mb-4">
                <div className="max-w-3xl">
                    <p className="text-lg text-text/70 leading-relaxed mb-5">
                        Prime Edge Interiors &amp; Construction is a modern, premium construction and interior design company committed to transforming ideas into remarkable spaces. We specialise in residential construction, commercial development, interior design, renovation, space planning, and project management.
                    </p>
                    <p className="text-lg text-text/70 leading-relaxed">
                        Founded on the principles of quality, integrity, and innovation, we serve clients across residential, commercial, hospitality, healthcare, and retail sectors — delivering projects that are beautiful, functional, and built to last.
                    </p>
                </div>
            </section>

            {/* Stats */}
            <section className="bg-primary py-16 mb-24">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {[
                            { value: "150+", label: "Projects Completed" },
                            { value: "200+", label: "Happy Clients" },
                            { value: "10+", label: "Years Experience" },
                            { value: "50+", label: "Team Members" },
                        ].map((stat, idx) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                            >
                                <p className="text-4xl font-heading font-bold text-secondary mb-2">{stat.value}</p>
                                <p className="text-accent/70 text-sm uppercase tracking-widest">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="container mx-auto px-6 mb-24">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-accent p-10 rounded-sm border-l-4 border-secondary"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <Target className="text-secondary" size={28} />
                            <h2 className="text-2xl font-heading font-bold text-primary">Our Mission</h2>
                        </div>
                        <p className="text-text/70 leading-relaxed">
                            To deliver premium interior and construction solutions that exceed client expectations through quality, innovation, and integrity — creating spaces that are both beautiful and enduringly functional.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-accent p-10 rounded-sm border-l-4 border-secondary"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <Eye className="text-secondary" size={28} />
                            <h2 className="text-2xl font-heading font-bold text-primary">Our Vision</h2>
                        </div>
                        <p className="text-text/70 leading-relaxed">
                            To become a leading construction and interior design company recognised for excellence, innovation, and integrity across every project we deliver — setting the benchmark for premium spaces in Nigeria and beyond.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Core Values */}
            <section className="bg-accent py-24 mb-24">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-secondary tracking-[0.2em] uppercase text-sm font-bold mb-4"
                        >
                            What Drives Us
                        </motion.p>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-4xl md:text-5xl font-heading font-bold text-primary"
                        >
                            Our Core Values
                        </motion.h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {coreValues.map((value, idx) => (
                            <motion.div
                                key={value.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-white p-8 rounded-sm shadow-sm group hover:shadow-md transition-shadow"
                            >
                                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-secondary/20 transition-colors">
                                    <value.icon className="text-secondary" size={22} />
                                </div>
                                <h3 className="text-xl font-heading font-semibold text-primary mb-3">{value.title}</h3>
                                <p className="text-text/60 text-sm leading-relaxed">{value.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Meet The Team */}
            <section className="container mx-auto px-6 mb-24">
                <div className="text-center mb-16">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-secondary tracking-[0.2em] uppercase text-sm font-bold mb-4"
                    >
                        Our People
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-heading font-bold text-primary"
                    >
                        Meet The Team
                    </motion.h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {teamMembers.map((member, idx) => (
                        <motion.div
                            key={member.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="text-center group"
                        >
                            <div className="w-full aspect-square bg-accent rounded-sm mb-4 flex items-center justify-center border-2 border-secondary/10 group-hover:border-secondary/40 transition-colors">
                                <Users className="text-secondary/40" size={48} />
                            </div>
                            <h3 className="font-heading font-semibold text-primary text-lg">{member.name}</h3>
                            <p className="text-secondary text-sm uppercase tracking-widest mt-1">{member.role}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="container mx-auto px-6 text-center pb-8">
                <h2 className="text-3xl md:text-5xl font-heading font-bold text-primary mb-6">Ready to Start Your Project?</h2>
                <p className="text-text/60 mb-10 max-w-xl mx-auto">
                    Let&apos;s build something exceptional together. Get in touch with our team today.
                </p>
                <Link
                    href="/contact"
                    className="inline-flex items-center gap-3 bg-secondary text-primary px-10 py-4 font-bold uppercase tracking-widest text-sm hover:bg-primary hover:text-accent transition-all duration-300"
                >
                    Get In Touch <ArrowRight size={18} />
                </Link>
            </section>
        </main>
    );
}
