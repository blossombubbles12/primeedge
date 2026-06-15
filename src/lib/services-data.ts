import { LucideIcon, PenTool, Home, Building2, Hammer, Layout, ClipboardList } from "lucide-react";

export interface ServiceData {
  slug: string;
  title: string;
  tagline: string;
  icon: LucideIcon;
  image: string;
  overview: string;
  features: string[];
  benefits: { title: string; desc: string }[];
  process: { step: string; title: string; desc: string }[];
  gallery: string[];
  faqs: { q: string; a: string }[];
  related: string[]; // slugs
}

export const SERVICES: ServiceData[] = [
  {
    slug: "interior-design",
    title: "Interior Design",
    tagline: "Spaces that reflect your vision and elevate everyday living.",
    icon: PenTool,
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=85&w=2400&auto=format&fit=crop",
    overview:
      "Our interior design service transforms empty shells into living, breathing environments. From residential sanctuaries to high-traffic commercial floors, we fuse aesthetics with function — delivering spaces that feel intentional, premium, and uniquely yours.",
    features: [
      "Full concept development & mood boards",
      "3D visualisation & renderings",
      "Material & finish specification",
      "Furniture selection & procurement",
      "Lighting design",
      "Art & accessory curation",
    ],
    benefits: [
      { title: "Increased Property Value", desc: "Professionally designed interiors command higher valuations and faster sales." },
      { title: "Tailored to You", desc: "Every decision is driven by your lifestyle, preferences, and brand identity." },
      { title: "Time & Cost Savings", desc: "Expert procurement avoids costly mistakes and supplier mark-ups." },
      { title: "Cohesive Aesthetic", desc: "Every element — from flooring to fixtures — works as a unified whole." },
    ],
    process: [
      { step: "01", title: "Discovery", desc: "We listen. Deep-dive into your style, needs, and aspirations." },
      { step: "02", title: "Concept", desc: "Mood boards, colour palettes, and 3D renders for your approval." },
      { step: "03", title: "Specification", desc: "Detailed material schedules and supplier sourcing." },
      { step: "04", title: "Installation", desc: "Supervised fit-out and styling to the last detail." },
      { step: "05", title: "Handover", desc: "Final walkthrough — your perfect space, delivered." },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=85&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=85&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?q=85&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1599809275372-b40c7e9293ca?q=85&w=1200&auto=format&fit=crop",
    ],
    faqs: [
      { q: "How long does an interior design project take?", a: "Typical residential projects take 6–12 weeks from concept to handover. Commercial projects vary by scale." },
      { q: "Do you work with an existing space or new builds?", a: "Both. We work with existing properties, renovations, and new builds at any stage." },
      { q: "Can I supply my own furniture?", a: "Yes. We can work with existing pieces or help you source new ones — whatever suits your budget." },
    ],
    related: ["renovation-remodeling", "space-planning"],
  },
  {
    slug: "residential-construction",
    title: "Residential Construction",
    tagline: "Custom homes built with precision, care, and lasting quality.",
    icon: Home,
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=85&w=2400&auto=format&fit=crop",
    overview:
      "We build homes that last generations. From site preparation through to final finishes, our residential construction team manages every phase with transparency, quality control, and clear communication — ensuring your dream home becomes a reality.",
    features: [
      "Custom home design & build",
      "Luxury apartment developments",
      "Duplex & terrace construction",
      "Smart home integration",
      "Landscaping & external works",
      "Structural & civil engineering coordination",
    ],
    benefits: [
      { title: "Turnkey Delivery", desc: "One point of contact from foundation to final key handover." },
      { title: "Quality Materials", desc: "We use only certified, premium materials vetted by our procurement team." },
      { title: "On-Time Completion", desc: "Detailed project schedules with milestone tracking keep us on time." },
      { title: "Transparent Pricing", desc: "Detailed BOQ and regular cost reports — no surprise invoices." },
    ],
    process: [
      { step: "01", title: "Site Assessment", desc: "Soil tests, surveys, and planning approvals." },
      { step: "02", title: "Design & Planning", desc: "Architectural drawings and structural engineering." },
      { step: "03", title: "Foundation & Structure", desc: "Substructure, columns, beams, and slabs." },
      { step: "04", title: "Finishes & MEP", desc: "Mechanical, electrical, plumbing, tiling, and joinery." },
      { step: "05", title: "Handover", desc: "Snagging, defects resolution, and final handover." },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=85&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?q=85&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1552353617-3bfd679b3bdd?q=85&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=85&w=1200&auto=format&fit=crop",
    ],
    faqs: [
      { q: "Do you handle planning permissions?", a: "Yes. We liaise with relevant authorities and manage all approvals on your behalf." },
      { q: "What is the typical build time for a house?", a: "A standard 4-bedroom detached house typically takes 12–18 months depending on size and finishes." },
      { q: "Can I make changes during construction?", a: "Minor changes are accommodated. Major scope changes are assessed and priced separately." },
    ],
    related: ["renovation-remodeling", "project-management"],
  },
  {
    slug: "commercial-construction",
    title: "Commercial Construction",
    tagline: "Delivering commercial spaces that perform as well as they look.",
    icon: Building2,
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=85&w=2400&auto=format&fit=crop",
    overview:
      "From corporate offices to retail centres and hospitality venues, our commercial construction arm brings projects to life on time, within budget, and to the highest quality standards. We understand the business cost of delays — and we plan accordingly.",
    features: [
      "Office buildings & corporate HQs",
      "Retail & shopping centres",
      "Hotels & hospitality facilities",
      "Warehouses & industrial builds",
      "Healthcare & education facilities",
      "Mixed-use developments",
    ],
    benefits: [
      { title: "Business Continuity Focus", desc: "Phased works and off-hours scheduling minimise disruption to operations." },
      { title: "Compliance Ready", desc: "Full adherence to building codes, fire regulations, and accessibility standards." },
      { title: "Scalable Teams", desc: "We scale our workforce to match project demands and tight deadlines." },
      { title: "Post-Completion Support", desc: "Defects liability period and maintenance support included." },
    ],
    process: [
      { step: "01", title: "Feasibility", desc: "Site analysis, cost planning, and programme review." },
      { step: "02", title: "Design Development", desc: "Working drawings, MEP design, and specialist coordination." },
      { step: "03", title: "Procurement", desc: "Tender management and contractor selection." },
      { step: "04", title: "Construction", desc: "Managed on-site delivery with weekly progress reports." },
      { step: "05", title: "Commissioning", desc: "Systems testing, certification, and building handover." },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=85&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=85&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=85&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?q=85&w=1200&auto=format&fit=crop",
    ],
    faqs: [
      { q: "What types of commercial projects do you take on?", a: "Offices, retail, hospitality, healthcare, education, industrial, and mixed-use developments." },
      { q: "Do you work internationally?", a: "Yes. We operate across the USA and Europe and can discuss international projects on request." },
      { q: "Can you work within an occupied building?", a: "Yes. We have extensive experience delivering phased works in live environments." },
    ],
    related: ["project-management", "interior-design"],
  },
  {
    slug: "renovation-remodeling",
    title: "Renovation & Remodeling",
    tagline: "Transform your existing space into something extraordinary.",
    icon: Hammer,
    image: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?q=85&w=2400&auto=format&fit=crop",
    overview:
      "Not every great space starts from scratch. Our renovation and remodeling service breathes new life into existing properties — whether a tired apartment, an ageing office block, or a heritage building needing careful restoration.",
    features: [
      "Full property gut refurbishment",
      "Kitchen & bathroom upgrades",
      "Structural alterations & extensions",
      "Heritage & conservation works",
      "Energy efficiency improvements",
      "External facade & landscaping upgrades",
    ],
    benefits: [
      { title: "Maximum ROI", desc: "Strategic renovations deliver the highest return on every dollar invested." },
      { title: "Minimal Disruption", desc: "Phased work plans reduce the impact on residents or occupants." },
      { title: "Like-New Quality", desc: "Premium finishes and materials make renovated spaces indistinguishable from new builds." },
      { title: "Structural Expertise", desc: "Our engineers assess and resolve hidden structural issues before they become problems." },
    ],
    process: [
      { step: "01", title: "Survey & Assessment", desc: "Condition survey, structural review, and scope definition." },
      { step: "02", title: "Design & Planning", desc: "Renovation concept, drawings, and required consents." },
      { step: "03", title: "Strip Out", desc: "Careful removal of existing fabric and protection of retained elements." },
      { step: "04", title: "Build & Fit Out", desc: "Structural works, new services, and premium finishes installed." },
      { step: "05", title: "Snagging & Handover", desc: "Detailed quality review before the property is returned." },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=85&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1599809275372-b40c7e9293ca?q=85&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=85&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1540932296235-d84c01570fdd?q=85&w=1200&auto=format&fit=crop",
    ],
    faqs: [
      { q: "Do you handle planning permission for extensions?", a: "Yes. We manage all necessary consents and approvals as part of the service." },
      { q: "Can we live in the property during renovation?", a: "Depends on the scope. We can phase works to allow this where feasible." },
      { q: "How do you handle unexpected structural issues?", a: "We document and price any unforeseen works transparently before proceeding." },
    ],
    related: ["interior-design", "residential-construction"],
  },
  {
    slug: "space-planning",
    title: "Space Planning",
    tagline: "Optimised layouts that make every square metre count.",
    icon: Layout,
    image: "https://images.unsplash.com/photo-1616047006789-b7af5afb8c20?q=85&w=2400&auto=format&fit=crop",
    overview:
      "Great spaces begin with great plans. Our space planning service analyses how people move through, work in, and experience an environment — then designs layouts that maximise usability, flow, and visual appeal.",
    features: [
      "Floor plan analysis & optimisation",
      "Traffic flow & zoning studies",
      "Furniture layout planning",
      "Natural light & ventilation strategies",
      "Acoustic planning",
      "Compliance & accessibility review",
    ],
    benefits: [
      { title: "Higher Productivity", desc: "Well-planned commercial spaces reduce friction and improve team efficiency." },
      { title: "Space Efficiency", desc: "We often unlock significant unused area without structural changes." },
      { title: "Better Wellbeing", desc: "Thoughtful layouts improve natural light, airflow, and comfort." },
      { title: "Future-Proof Design", desc: "Flexible zoning allows spaces to adapt as your needs change." },
    ],
    process: [
      { step: "01", title: "Briefing", desc: "Understanding how you use the space and what needs to change." },
      { step: "02", title: "Survey", desc: "Measured survey and as-built drawings of existing conditions." },
      { step: "03", title: "Options", desc: "Multiple layout options developed and presented for review." },
      { step: "04", title: "Refinement", desc: "Preferred option developed in detail with all specifications." },
      { step: "05", title: "Implementation Support", desc: "Coordination with contractors during fit-out if required." },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=85&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?q=85&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=85&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=85&w=1200&auto=format&fit=crop",
    ],
    faqs: [
      { q: "Is space planning only for offices?", a: "No — we plan residential, retail, hospitality, and healthcare spaces too." },
      { q: "What do I receive at the end?", a: "CAD floor plans, 3D layouts, furniture schedules, and a written report." },
      { q: "Can space planning be done without structural changes?", a: "Yes. Many space planning improvements are achievable through furniture arrangement and partition adjustments alone." },
    ],
    related: ["interior-design", "commercial-construction"],
  },
  {
    slug: "project-management",
    title: "Project Management",
    tagline: "Expert oversight so your project is delivered right, every time.",
    icon: ClipboardList,
    image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=85&w=2400&auto=format&fit=crop",
    overview:
      "Construction projects are complex. Ours aren't complicated for you. Our project management team acts as your eyes on site — coordinating contractors, monitoring quality, tracking budgets, and resolving issues before they become problems.",
    features: [
      "Full programme planning & scheduling",
      "Contractor procurement & management",
      "Cost management & reporting",
      "Quality control & snagging",
      "Health, safety & compliance oversight",
      "Client communication & reporting",
    ],
    benefits: [
      { title: "Single Point of Accountability", desc: "One experienced PM takes ownership of delivery from start to finish." },
      { title: "Cost Control", desc: "Proactive budget management prevents overspend." },
      { title: "Time Certainty", desc: "Detailed programmes and critical path analysis keep projects on schedule." },
      { title: "Risk Mitigation", desc: "Early identification and management of project risks saves time and money." },
    ],
    process: [
      { step: "01", title: "Project Setup", desc: "Programme, risk register, and communication plan established." },
      { step: "02", title: "Procurement", desc: "Tender documents, contractor evaluation, and award." },
      { step: "03", title: "Construction Phase", desc: "Daily site presence, progress meetings, and issue management." },
      { step: "04", title: "Quality Assurance", desc: "Inspection hold points, snagging, and defect resolution." },
      { step: "05", title: "Close-Out", desc: "Final account, O&M manuals, and client handover." },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1534349762230-e0cadf78f5da?q=85&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1606744837616-56c9a5c6a6eb?q=85&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=85&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=85&w=1200&auto=format&fit=crop",
    ],
    faqs: [
      { q: "Can you manage projects we have already started?", a: "Yes. We can take over management of an existing project at any stage." },
      { q: "Do you provide monthly reports?", a: "Yes. We provide weekly progress summaries and monthly cost reports as standard." },
      { q: "What if there are disputes with contractors?", a: "We have experienced contract administrators who manage disputes and protect your interests." },
    ],
    related: ["residential-construction", "commercial-construction"],
  },
];

export const getService = (slug: string) => SERVICES.find(s => s.slug === slug);
export const getRelated = (slugs: string[]) => SERVICES.filter(s => slugs.includes(s.slug));

