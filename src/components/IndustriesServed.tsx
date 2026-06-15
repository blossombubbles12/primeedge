"use client";

import { motion } from "framer-motion";
import { Home, Building2, ShoppingBag, GraduationCap, Heart, Hotel } from "lucide-react";

const industries = [
    { icon: Home, title: "Residential", description: "Custom homes, apartments, and luxury villas tailored to individual lifestyles." },
    { icon: Building2, title: "Commercial", description: "Productive, brand-elevating workspaces that inspire performance." },
    { icon: Hotel, title: "Hospitality", description: "Compelling hotel and hospitality environments that drive guest loyalty." },
    { icon: Heart, title: "Healthcare", description: "Functional, calming healthcare facilities that support well-being." },
    { icon: GraduationCap, title: "Education", description: "Safe, stimulating learning spaces designed for focus and creativity." },
    { icon: ShoppingBag, title: "Retail", description: "Dynamic retail environments that convert browsers into buyers." },
];

export default function IndustriesServed() {
    return (
        <section className="py-32 bg-accent">
            <div className="container mx-auto">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
                    <div>
                        <div className="flex items-center gap-4 mb-5">
                            <div className="w-8 h-[2px] bg-secondary" />
                            <span className="text-secondary text-xs font-medium tracking-[0.3em] uppercase">Sectors We Cover</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary leading-tight">Industries We Serve</h2>
                    </div>
                    <p className="text-text/50 text-sm leading-relaxed max-w-sm md:text-right">
                        Prime Edge brings premium design and build expertise across a wide range of sectors.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {industries.map(({ icon: Icon, title, description }, index) => (
                        <motion.div
                            key={title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.08 }}
                            className="bg-white p-8 border border-secondary/10 hover:border-secondary/30 hover:shadow-md transition-all duration-300 group"
                        >
                            <div className="flex items-center gap-4 mb-5">
                                <div className="w-10 h-10 bg-secondary/10 flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
                                    <Icon size={20} className="text-secondary" strokeWidth={1.5} />
                                </div>
                                <h3 className="text-sm font-heading font-semibold text-primary uppercase tracking-widest">{title}</h3>
                            </div>
                            <p className="text-text/60 text-sm leading-relaxed">{description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
