"use client";

import { motion } from "framer-motion";
import { MessageSquare, FileText, CheckSquare, HardHat, Key, PenTool, Home, Building2, Hammer, Layout, ClipboardList, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import PageHero from "@/components/PageHero";

const servicesList = [
    {
        id: "interior-design",
        title: "Interior Design",
        desc: "We create beautiful, functional interiors that reflect your personality and lifestyle. From concept to installation, our designers bring your vision to life with precision and flair.",
        features: ["Residential Interiors", "Commercial Spaces", "3D Visualisation", "Furniture & Fit-Out"],
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=85&w=1200",
        icon: PenTool,
    },
    {
        id: "residential-construction",
        title: "Residential Construction",
        desc: "We build quality custom homes and residential developments, combining structural excellence with thoughtful design to deliver homes that stand the test of time.",
        features: ["Custom Homes", "Luxury Apartments", "Estate Developments", "Smart Home Integration"],
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=85&w=1200",
        icon: Home,
    },
    {
        id: "commercial-construction",
        title: "Commercial Construction",
        desc: "From office buildings to retail spaces and hospitality developments, we deliver commercial projects on schedule and within budget without compromising on quality.",
        features: ["Office Buildings", "Retail Spaces", "Hospitality & Hotels", "Industrial Facilities"],
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=85&w=1200",
        icon: Building2,
    },
    {
        id: "renovation-remodeling",
        title: "Renovation & Remodeling",
        desc: "Transform your existing space with our expert renovation services. We breathe new life into properties of all sizes.",
        features: ["Full Property Renovation", "Kitchen & Bathrooms", "Structural Upgrades", "Property Restoration"],
        image: "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?q=85&w=1200",
        icon: Hammer,
    },
    {
        id: "space-planning",
        title: "Space Planning",
        desc: "Maximise the functionality and flow of your space with expert planning services that optimise layouts for efficiency, comfort, and aesthetic appeal.",
        features: ["Layout Optimisation", "Traffic Flow Analysis", "Zoning & Partitioning", "Ergonomic Planning"],
        image: "https://images.unsplash.com/photo-1552353617-3bfd679b3bdd?q=85&w=1200",
        icon: Layout,
    },
    {
        id: "project-management",
        title: "Project Management",
        desc: "End-to-end construction oversight ensuring quality, timelines, and budgets are consistently met. We coordinate all trades so you don't have to.",
        features: ["Timeline Management", "Budget Oversight", "Contractor Coordination", "Quality Control"],
        image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=85&w=1200",
        icon: ClipboardList,
    },
];

const processSteps = [
    { number: "01", icon: MessageSquare, title: "Consultation", desc: "We start by understanding your vision, goals, and budget to craft a project brief." },
    { number: "02", icon: FileText, title: "Design & Planning", desc: "Detailed concepts, 3D renders, and material selections so you visualise the result first." },
    { number: "03", icon: CheckSquare, title: "Approval", desc: "Formal sign-off before execution begins — no surprises, complete alignment." },
    { number: "04", icon: HardHat, title: "Execution", desc: "Our team coordinates all trades and maintains quality standards throughout." },
    { number: "05", icon: Key, title: "Handover", desc: "Thorough final inspection and walkthrough before we hand you the keys." },
];

export default function ServicesContent() {
    return (
        <main className="min-h-screen bg-background overflow-x-hidden">
            <PageHero
                title="Our Services"
                subtitle="From concept to completion — premium construction and interior design tailored to your needs."
                page="services"
            />

            {/* Services list */}
            <section className="py-24">
                <div className="container mx-auto px-6">
                    <div className="space-y-24">
                        {servicesList.map((service, index) => (
                            <div
                                key={service.id}
                                className={`flex flex-col lg:flex-row items-center gap-14 ${index % 2 !== 0 ? "lg:flex-row-reverse" : ""}`}
                            >
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    className="w-full lg:w-1/2 group relative aspect-[4/3] overflow-hidden"
                                >
                                    <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: `url(${service.image})` }} />
                                    <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-500" />
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, x: index % 2 === 0 ? 24 : -24 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    className="w-full lg:w-1/2 space-y-6"
                                >
                                    <div className="flex items-center gap-3">
                                        <service.icon size={18} className="text-secondary" strokeWidth={1.5} />
                                        <span className="text-secondary text-xs uppercase tracking-[0.2em] font-medium">Service</span>
                                    </div>
                                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary leading-tight">{service.title}</h2>
                                    <div className="w-10 h-[2px] bg-secondary" />
                                    <p className="text-text/65 leading-relaxed">{service.desc}</p>
                                    <div className="grid grid-cols-2 gap-3">
                                        {service.features.map(f => (
                                            <div key={f} className="flex items-center gap-2 text-sm text-text/70">
                                                <CheckCircle2 size={14} className="text-secondary shrink-0" />
                                                {f}
                                            </div>
                                        ))}
                                    </div>
                                    <Link href={`/services/${service.id}`} className="inline-flex items-center gap-3 text-secondary border-b border-secondary/30 pb-1 hover:border-secondary text-sm font-medium uppercase tracking-widest transition-all hover:translate-x-1">
                                        Learn More <ArrowRight size={14} />
                                    </Link>
                                </motion.div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process */}
            <section className="py-24 bg-accent">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <p className="text-secondary text-xs uppercase tracking-[0.25em] font-medium mb-3">How We Work</p>
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary">Our Process</h2>
                    </div>
                    <div className="relative grid grid-cols-1 md:grid-cols-5 gap-8">
                        <div className="hidden md:block absolute top-7 left-[10%] right-[10%] h-[1px] bg-secondary/20" />
                        {processSteps.map((step, i) => (
                            <motion.div
                                key={step.number}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="relative z-10 flex flex-col items-center text-center group"
                            >
                                <div className="w-14 h-14 bg-white border border-secondary/20 flex items-center justify-center mb-5 group-hover:bg-secondary group-hover:border-secondary transition-all duration-300">
                                    <step.icon size={18} className="text-secondary group-hover:text-primary transition-colors" strokeWidth={1.5} />
                                </div>
                                <span className="text-secondary text-[10px] font-bold uppercase tracking-[0.2em] mb-2">Phase {step.number}</span>
                                <h3 className="text-sm font-heading font-semibold text-primary mb-2">{step.title}</h3>
                                <p className="text-text/50 text-xs leading-relaxed">{step.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 text-center">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-4">Ready to start your project?</h2>
                    <p className="text-text/55 mb-10 max-w-lg mx-auto">Book a consultation and let&apos;s discuss how we can bring your vision to life.</p>
                    <Link href="/contact" className="inline-block bg-secondary text-primary px-10 py-4 font-heading font-semibold text-sm tracking-wide hover:bg-primary hover:text-accent transition-all">
                        Book a Free Consultation
                    </Link>
                </div>
            </section>
        </main>
    );
}

