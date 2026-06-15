"use client";

import { motion } from "framer-motion";
import { MessageSquare, FileText, CheckSquare, HardHat, Key } from "lucide-react";

const steps = [
    { number: "01", icon: MessageSquare, title: "Consultation", description: "We start by understanding your vision, goals, and budget — crafting a project brief that forms the foundation of everything we build together." },
    { number: "02", icon: FileText, title: "Design & Planning", description: "Our designers develop detailed concepts, 3D renders, and material selections so you can visualise the finished space before a single wall is touched." },
    { number: "03", icon: CheckSquare, title: "Approval", description: "We present the finalised design for your formal sign-off. No surprises, no surprises — just complete alignment before execution begins." },
    { number: "04", icon: HardHat, title: "Construction & Execution", description: "Our skilled team coordinates all trades and executes with precision, maintaining quality standards and keeping you informed at every milestone." },
    { number: "05", icon: Key, title: "Project Delivery", description: "A thorough final walkthrough ensures everything meets our quality standards before we hand over the keys to your completed space." },
];

export default function ProcessSection() {
    return (
        <section className="py-32 bg-background">
            <div className="container mx-auto">
                {/* Header */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-20">
                    <div className="lg:col-span-5">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-8 h-[2px] bg-secondary" />
                            <span className="text-secondary text-xs font-medium tracking-[0.3em] uppercase">How We Work</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary leading-tight">
                            Our Process
                        </h2>
                    </div>
                    <div className="lg:col-span-7 flex items-end">
                        <p className="text-text/55 leading-relaxed">
                            From first conversation to final finish, every Prime Edge project follows a proven five-step process designed to deliver exceptional results — on time and within budget.
                        </p>
                    </div>
                </div>

                {/* Steps */}
                <div className="grid grid-cols-1 md:grid-cols-5 gap-0 relative">
                    {/* Connector line — desktop only */}
                    <div className="hidden md:block absolute top-7 left-[10%] right-[10%] h-[1px] bg-secondary/15 z-0" />

                    {steps.map((step, i) => (
                        <motion.div
                            key={step.number}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.12 }}
                            className="relative z-10 flex flex-col items-center text-center px-4 group"
                        >
                            {/* Icon circle */}
                            <div className="w-14 h-14 bg-white border border-secondary/20 flex items-center justify-center mb-6 group-hover:bg-secondary group-hover:border-secondary transition-all duration-300 shadow-sm">
                                <step.icon size={20} className="text-secondary group-hover:text-primary transition-colors" strokeWidth={1.5} />
                            </div>
                            <span className="text-secondary text-[10px] font-bold uppercase tracking-[0.25em] mb-2">Phase {step.number}</span>
                            <h3 className="text-sm font-heading font-semibold text-primary mb-3 leading-snug">{step.title}</h3>
                            <p className="text-text/50 text-xs leading-relaxed">{step.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
