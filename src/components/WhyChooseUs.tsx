"use client";

import { motion } from "framer-motion";

const differentiators = [
    {
        image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=800&auto=format&fit=crop",
        title: "Quality Construction",
        description: "We deliver durable, high-quality projects using premium materials and proven construction methods.",
    },
    {
        image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=800&auto=format&fit=crop",
        title: "Innovative Design",
        description: "Creative spaces tailored to your unique vision, blending functionality with modern aesthetics.",
    },
    {
        image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=800&auto=format&fit=crop",
        title: "Experienced Team",
        description: "Our professionals bring years of industry expertise to every residential and commercial project.",
    },
    {
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop",
        title: "On-Time Delivery",
        description: "We respect your time. Projects are completed efficiently, on schedule, and within agreed budgets.",
    },
];

export default function WhyChooseUs() {
    return (
        <section className="py-16 sm:py-24 lg:py-32 bg-accent">
            <div className="container mx-auto">
                {/* Section header */}
                <div className="max-w-2xl mb-14 lg:mb-20">
                    <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="flex items-center gap-4 mb-6">
                        <div className="w-8 h-[2px] bg-secondary" />
                        <span className="text-secondary text-xs font-medium tracking-[0.3em] uppercase">Why Choose Us</span>
                    </motion.div>
                    <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-heading font-bold text-primary leading-tight">
                        Built on Quality.{" "}<span className="text-secondary">Driven by Innovation.</span>
                    </motion.h2>
                    <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
                        className="text-text/60 mt-5 text-base leading-relaxed">
                        Four principles that define every project we take on — from concept to completion.
                    </motion.p>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {differentiators.map((item, index) => (
                        <motion.div key={item.title}
                            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }} transition={{ delay: index * 0.12, duration: 0.6 }}
                            className="bg-white border border-secondary/10 hover:border-secondary/30 hover:shadow-xl transition-all duration-300 group overflow-hidden">
                            {/* Image */}
                            <div className="relative h-48 overflow-hidden">
                                <div
                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                                    style={{ backgroundImage: `url(${item.image})` }}
                                />
                                <div className="absolute inset-0 bg-primary/30 group-hover:bg-primary/20 transition-colors duration-300" />
                                {/* Gold bottom accent */}
                                <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-secondary" />
                            </div>
                            {/* Text */}
                            <div className="p-6">
                                <h3 className="text-base font-heading font-semibold text-primary mb-2 leading-snug">{item.title}</h3>
                                <p className="text-text/60 text-sm leading-relaxed">{item.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
