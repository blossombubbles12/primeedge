"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Lightbulb, Users, Clock } from "lucide-react";

const differentiators = [
    {
        icon: ShieldCheck,
        title: "Quality Construction",
        description: "We deliver durable, high-quality projects using premium materials and proven construction methods.",
    },
    {
        icon: Lightbulb,
        title: "Innovative Design",
        description: "Creative spaces tailored to your unique vision, blending functionality with modern aesthetics.",
    },
    {
        icon: Users,
        title: "Experienced Team",
        description: "Our professionals bring years of industry expertise to every residential and commercial project.",
    },
    {
        icon: Clock,
        title: "On-Time Delivery",
        description: "We respect your time. Projects are completed efficiently, on schedule, and within agreed budgets.",
    },
];

export default function WhyChooseUs() {
    return (
        <section className="py-32 bg-accent">
            <div className="container mx-auto">
                {/* Section header */}
                <div className="max-w-2xl mb-20">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-4 mb-6"
                    >
                        <div className="w-8 h-[2px] bg-secondary" />
                        <span className="text-secondary text-xs font-medium tracking-[0.3em] uppercase">Why Choose Us</span>
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-heading font-bold text-primary leading-tight"
                    >
                        Built on Quality.{" "}
                        <span className="text-secondary">Driven by Innovation.</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-text/60 mt-5 text-base leading-relaxed"
                    >
                        Four principles that define every project we take on — from concept to completion.
                    </motion.p>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {differentiators.map((item, index) => (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.12, duration: 0.6 }}
                            className="bg-white p-8 border border-secondary/10 hover:border-secondary/30 hover:shadow-lg transition-all duration-400 group"
                        >
                            <div className="w-12 h-12 bg-secondary/10 flex items-center justify-center mb-7 group-hover:bg-secondary/20 transition-colors duration-300">
                                <item.icon size={22} className="text-secondary" strokeWidth={1.5} />
                            </div>
                            <div className="w-6 h-[2px] bg-secondary/40 mb-5" />
                            <h3 className="text-base font-heading font-semibold text-primary mb-3 leading-snug">{item.title}</h3>
                            <p className="text-text/60 text-sm leading-relaxed">{item.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
