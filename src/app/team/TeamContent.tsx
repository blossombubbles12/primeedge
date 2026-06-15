"use client";

import { motion } from "framer-motion";
import { Linkedin, Mail } from "lucide-react";
import PageHero from "@/components/PageHero";

/* ── Data ─────────────────────────────────────────────────── */

const board = [
    {
        name: "Robert J. Harrington",
        role: "Chairman of the Board",
        bio: "A 30-year veteran of the US construction industry, Robert has overseen over $2 billion in commercial and residential developments across the Eastern Seaboard. He brings strategic oversight and investor confidence to every Prime Edge initiative.",
        initials: "RH",
    },
    {
        name: "Margaret L. Thornton",
        role: "Non-Executive Director",
        bio: "Former VP of Real Estate at a Fortune 500 firm, Margaret provides governance expertise and market intelligence that shapes Prime Edge's growth strategy across key metropolitan markets.",
        initials: "MT",
    },
    {
        name: "David A. Castellano",
        role: "Non-Executive Director",
        bio: "A licensed architect and urban planner, David has advised on major mixed-use developments in New York, Chicago, and Atlanta. His design philosophy underpins Prime Edge's commitment to spatial excellence.",
        initials: "DC",
    },
    {
        name: "Priya S. Nair",
        role: "Independent Director",
        bio: "With a background in sustainable construction and green building certification, Priya champions Prime Edge's environmental responsibility programme and ESG reporting framework.",
        initials: "PN",
    },
];

const leadership = [
    {
        name: "Randolph Wayne Flowers",
        role: "Founder & Chief Executive Officer",
        bio: "Randolph Wayne Flowers is the visionary founder and CEO of Prime Edge Interiors & Construction. With over 20 years of experience in construction and interior design, he leads the company's overall strategy and operations. His commitment to excellence and innovation drives Prime Edge's mission to deliver premium spaces.",
        initials: "RWF",
    },
    {
        name: "James O. Whitfield",
        role: "Chief Operating Officer",
        bio: "James leads Prime Edge's operations with a track record of scaling construction firms from regional players to national leaders. He holds an MBA from Wharton and a BSc in Civil Engineering.",
        initials: "JW",
    },
    {
        name: "Sandra K. Ellis",
        role: "Chief Operating Officer",
        bio: "Sandra oversees day-to-day project delivery across all divisions. Her operations background spans large-scale government contracts and luxury residential builds in Texas, Florida, and New York.",
        initials: "SE",
    },
    {
        name: "Marcus T. Greene",
        role: "Chief Financial Officer",
        bio: "Marcus manages financial planning, risk, and capital allocation for Prime Edge. Previously CFO at a mid-size EPC contractor, he brings rigorous financial discipline to a fast-growing firm.",
        initials: "MG",
    },
    {
        name: "Alicia R. Fontaine",
        role: "Director of Interior Design",
        bio: "Alicia heads Prime Edge's interior design division with 18 years of experience across hospitality, residential, and commercial projects. Her award-winning work has been featured in Architectural Digest and Interior Design Magazine.",
        initials: "AF",
    },
    {
        name: "Kevin D. Murphy",
        role: "Director of Construction",
        bio: "Kevin leads all construction operations, managing a portfolio of active sites across five states. A licensed General Contractor, he is known for his rigorous quality control and safety culture.",
        initials: "KM",
    },
    {
        name: "Tonya L. Brooks",
        role: "Head of Project Management",
        bio: "Tonya drives programme delivery across Prime Edge's complex, multi-stakeholder projects. A certified PMP and LEED AP, she ensures every project crosses the finish line on time and within budget.",
        initials: "TB",
    },
    {
        name: "Nathan R. Pierce",
        role: "Head of Business Development",
        bio: "Nathan builds and maintains Prime Edge's pipeline of new clients and strategic partnerships. His network spans major developers, REITs, and government procurement offices across the US.",
        initials: "NP",
    },
    {
        name: "Camille J. Okafor",
        role: "Head of Client Experience",
        bio: "Camille ensures every client receives a world-class experience from first consultation to project handover. She leads Prime Edge's quality assurance, feedback, and post-completion support programmes.",
        initials: "CO",
    },
];

/* ── Component ────────────────────────────────────────────── */

export default function TeamContent() {
    return (
        <main className="min-h-screen bg-background pb-24">
            <PageHero
                title="Our Team"
                subtitle="The people who make Prime Edge exceptional — from the boardroom to the build site."
                page="about"
                breadcrumbs={[
                    { label: "Home", href: "/" },
                    { label: "About", href: "/about" },
                    { label: "Our Team" },
                ]}
            />

            {/* ── Board of Directors ── */}
            <section className="py-20">
                <div className="container mx-auto px-6">
                    <SectionHeader eyebrow="Governance" title="Board of Directors" />
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {board.map((member, i) => (
                            <MemberCard key={member.name} member={member} index={i} accent />
                        ))}
                    </div>
                </div>
            </section>

            {/* Divider */}
            <div className="h-px bg-primary/8 mx-auto" style={{ maxWidth: 1200 }} />

            {/* ── Management Team ── */}
            <section className="py-20">
                <div className="container mx-auto px-6">
                    <SectionHeader eyebrow="Leadership" title="Management Team" />
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {leadership.map((member, i) => (
                            <MemberCard key={member.name} member={member} index={i} />
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Office info ── */}
            <section className="py-16 bg-primary">
                <div className="container mx-auto px-6 text-center">
                    <p className="text-secondary text-xs uppercase tracking-[0.2em] font-medium mb-4">Our Office</p>
                    <p className="text-white font-heading font-semibold text-lg mb-1">1420 Harbor Bay Parkway, Suite 300</p>
                    <p className="text-white/50 text-sm mb-4">Alameda, CA 94502</p>
                    <a href="tel:+15107532900" className="text-secondary hover:text-white transition-colors text-sm font-medium">
                        +1 (510) 753-2900
                    </a>
                </div>
            </section>
        </main>
    );
}

/* ── Sub-components ──────────────────────────────────────── */

function SectionHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
    return (
        <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
                <div className="w-7 h-[2px] bg-secondary" />
                <span className="text-secondary text-xs font-medium tracking-[0.2em] uppercase">{eyebrow}</span>
            </div>
            <h2 className="text-3xl font-heading font-bold text-primary">{title}</h2>
        </div>
    );
}

function MemberCard({ member, index, accent }: {
    member: { name: string; role: string; bio: string; initials: string };
    index: number;
    accent?: boolean;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.07 }}
            className="group bg-accent border border-secondary/10 hover:border-secondary/35 hover:shadow-md transition-all duration-300 p-6 flex flex-col"
        >
            {/* Avatar */}
            <div className={`w-14 h-14 flex items-center justify-center mb-5 text-sm font-heading font-bold tracking-wide shrink-0 ${accent ? "bg-secondary text-primary" : "bg-primary/10 text-primary"}`}>
                {member.initials}
            </div>

            <h3 className="font-heading font-semibold text-primary text-base leading-snug mb-1">{member.name}</h3>
            <p className="text-secondary text-xs uppercase tracking-widest mb-4">{member.role}</p>
            <p className="text-text/55 text-xs leading-relaxed flex-1">{member.bio}</p>
        </motion.div>
    );
}
