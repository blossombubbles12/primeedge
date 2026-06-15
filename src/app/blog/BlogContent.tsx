"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import PageHero from "@/components/PageHero";

const categories = [
    "All",
    "Construction Tips",
    "Interior Design Trends",
    "Home Improvement",
    "Building Materials",
    "Smart Homes",
    "Sustainable Construction",
];

const placeholderPosts = [
    {
        id: "1",
        title: "5 Key Factors to Consider Before Starting a Residential Construction Project",
        category: "Construction Tips",
        excerpt: "Planning a home build can be overwhelming. We break down the five most important factors — from budget planning to contractor selection — that will set your project up for success.",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800&auto=format&fit=crop",
        readTime: "5 min read",
    },
    {
        id: "2",
        title: "Top Interior Design Trends Shaping Modern Homes in 2025",
        category: "Interior Design Trends",
        excerpt: "From biophilic design to warm minimalism, discover the interior design trends that are defining how we live and work in modern spaces this year.",
        image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800&auto=format&fit=crop",
        readTime: "4 min read",
    },
    {
        id: "3",
        title: "How to Choose the Right Building Materials for Your Commercial Project",
        category: "Building Materials",
        excerpt: "Selecting the right materials affects durability, cost, and aesthetics. Our construction experts guide you through the key decisions for commercial builds.",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop",
        readTime: "6 min read",
    },
];

export default function BlogContent() {
    const [activeCategory, setActiveCategory] = useState("All");

    const filtered = activeCategory === "All"
        ? placeholderPosts
        : placeholderPosts.filter(p => p.category === activeCategory);

    return (
        <main className="min-h-screen bg-background text-text pb-24">
            <PageHero
                title="Insights & Inspiration"
                subtitle="Construction tips, design trends, and industry knowledge from the Prime Edge team."
                page="blog"
            />
            <div className="container mx-auto px-6 pt-16">

                {/* Category Filters */}
                <div className="flex flex-wrap gap-3 mb-16">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-5 py-2 rounded-full border text-sm uppercase tracking-widest transition-all duration-300 ${
                                activeCategory === cat
                                    ? "bg-secondary border-secondary text-primary font-bold"
                                    : "border-primary/20 text-text/50 hover:border-secondary/50 hover:text-secondary"
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Posts Grid */}
                {filtered.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filtered.map((post, index) => (
                            <motion.article
                                key={post.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="group bg-accent rounded-sm overflow-hidden border border-primary/10 hover:border-secondary/30 hover:shadow-md transition-all duration-300"
                            >
                                <div className="relative h-52 overflow-hidden">
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <span className="absolute top-4 left-4 bg-secondary text-primary text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                                        {post.category}
                                    </span>
                                </div>
                                <div className="p-6">
                                    <div className="flex items-center gap-2 text-text/40 text-xs mb-3">
                                        <Clock size={12} />
                                        <span>{post.readTime}</span>
                                    </div>
                                    <h2 className="text-lg font-heading font-bold text-primary mb-3 leading-snug group-hover:text-secondary transition-colors">
                                        {post.title}
                                    </h2>
                                    <p className="text-text/60 text-sm leading-relaxed mb-6 line-clamp-3">{post.excerpt}</p>
                                    <Link
                                        href="#"
                                        className="inline-flex items-center gap-2 text-secondary text-sm font-semibold uppercase tracking-widest hover:gap-3 transition-all"
                                    >
                                        Read More <ArrowRight size={14} />
                                    </Link>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-24">
                        <p className="text-3xl font-heading font-bold text-primary mb-4">Coming Soon</p>
                        <p className="text-text/50 text-lg">Building Spaces. Creating Experiences.</p>
                    </div>
                )}
            </div>
        </main>
    );
}
