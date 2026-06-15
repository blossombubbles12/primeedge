export type ProjectCategory = "Residential" | "Commercial" | "Interior Design" | "Renovation";

export interface ProjectData {
  slug: string;
  title: string;
  category: ProjectCategory;
  location: string;
  year: string;
  client: string;
  scope: string;
  coverImage: string;
  summary: string;
  challenge: string;
  solution: string;
  result: string;
  gallery: string[];
  tags: string[];
}

// All images sourced from Unsplash (free CDN — no API key required for display)
const U = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?q=85&w=${w}&auto=format&fit=crop`;

export const PROJECTS: ProjectData[] = [
  {
    slug: "lekki-luxury-residence",
    title: "Lekki Luxury Residence",
    category: "Residential",
    location: "Lekki Phase 1, Lagos",
    year: "2024",
    client: "Private Client",
    scope: "Full Design & Build",
    coverImage: U("1600210492486-724fe5c67fb0", 2400),
    summary:
      "A 5-bedroom luxury detached home featuring open-plan living, a rooftop terrace, and smart-home integration throughout. Designed for a discerning family seeking a blend of modern aesthetics and functional luxury.",
    challenge:
      "The client required a premium residential build on a compact plot without compromising on space or amenities. Site access was limited during construction, requiring careful logistics planning.",
    solution:
      "We maximised vertical space through a four-storey design, incorporated a light well to bring natural light into the central core, and used a phased construction approach to manage site constraints efficiently.",
    result:
      "Delivered two weeks ahead of schedule. The completed home features 6,800 sq ft of refined living space, smart lighting and climate control, and a rooftop pool with panoramic views.",
    gallery: [
      U("1600210492486-724fe5c67fb0"),
      U("1616047006789-b7af5afb8c20"),
      U("1583847268964-b28dc8f51f92"),
      U("1618221469555-7f3ad97540d6"),
    ],
    tags: ["Residential", "Luxury", "Smart Home", "New Build"],
  },
  {
    slug: "lagos-corporate-hub",
    title: "Lagos Corporate Hub",
    category: "Commercial",
    location: "Victoria Island, Lagos",
    year: "2023",
    client: "Apex Capital Group",
    scope: "Commercial Construction & Fit-Out",
    coverImage: U("1497366216548-37526070297c", 2400),
    summary:
      "A 12-storey grade-A office tower designed to accommodate 800+ workstations across flexible floor plates, complete with ground-floor retail, a sky lounge, and a dedicated conference centre.",
    challenge:
      "The project required delivery within an 18-month window to meet a pre-agreed tenant occupation date. Complex MEP coordination across 12 floors posed significant sequencing challenges.",
    solution:
      "Prime Edge deployed concurrent working across multiple floors using a modular MEP installation strategy, reducing install time by 30%. Weekly progress dashboards kept all stakeholders aligned.",
    result:
      "Achieved practical completion on programme. The building achieved a 4-star EDGE sustainability rating and was 85% pre-let prior to handover.",
    gallery: [
      U("1497366216548-37526070297c"),
      U("1497366754035-f200968a6e72"),
      U("1560179707-f14e90ef3623"),
      U("1486406146926-c627a92ad1ab"),
    ],
    tags: ["Commercial", "Office", "Grade-A", "Sustainability"],
  },
  {
    slug: "abuja-villa-renovation",
    title: "Abuja Villa Renovation",
    category: "Renovation",
    location: "Maitama, Abuja",
    year: "2024",
    client: "Private Client",
    scope: "Full Property Renovation",
    coverImage: U("1581858726788-75bc0f6a952d", 2400),
    summary:
      "A full gut renovation of a dated 1990s villa transforming it into a contemporary luxury residence. The project involved structural alterations, new MEP systems, and a complete interior redesign.",
    challenge:
      "The existing structure had significant undisclosed structural defects discovered during strip-out, requiring emergency remediation while keeping the project on programme.",
    solution:
      "Our in-house structural team mobilised within 48 hours, resolved all defects, and absorbed the additional scope within the contingency budget without impact to the agreed completion date.",
    result:
      "The transformation was dramatic — a tired villa became an award-shortlisted contemporary home. Property valuation increased by 65% following completion.",
    gallery: [
      U("1581858726788-75bc0f6a952d"),
      U("1556909114-f6e7ad7d3136"),
      U("1600607687644-aac4c3eac7f4"),
      U("1600566752355-35792bedcfea"),
    ],
    tags: ["Renovation", "Residential", "Structural", "Luxury"],
  },
  {
    slug: "gra-office-complex",
    title: "GRA Office Complex",
    category: "Commercial",
    location: "GRA Phase 2, Port Harcourt",
    year: "2023",
    client: "Meridian Properties Ltd",
    scope: "Commercial Construction",
    coverImage: U("1552353617-3bfd679b3bdd", 2400),
    summary:
      "A three-building office campus providing 45,000 sq ft of premium office accommodation, shared amenities, landscaped courtyards, and basement parking for 200 vehicles.",
    challenge:
      "Coordinating three simultaneous building structures on a single site with shared infrastructure required intensive programme management.",
    solution:
      "A dedicated project director managed all three packages from a single command structure, with integrated BIM coordination ensuring zero clashes between buildings.",
    result:
      "All three buildings were handed over within the same month, fully certified and occupied within 6 weeks of completion.",
    gallery: [
      U("1552353617-3bfd679b3bdd"),
      U("1497215728101-856f4ea42174"),
      U("1606744837616-56c9a5c6a6eb"),
      U("1534349762230-e0cadf78f5da"),
    ],
    tags: ["Commercial", "Campus", "Multi-building", "BIM"],
  },
  {
    slug: "victoria-island-penthouse",
    title: "Victoria Island Penthouse",
    category: "Interior Design",
    location: "Victoria Island, Lagos",
    year: "2024",
    client: "Private Client",
    scope: "Interior Design & Fit-Out",
    coverImage: U("1618221195710-dd6b41faaea6", 2400),
    summary:
      "A full interior design commission for a 4,200 sq ft duplex penthouse. The brief called for a sophisticated, gallery-like atmosphere — restrained, refined, and deeply personal.",
    challenge:
      "The client had strong opinions on aesthetics but limited time for consultations. Decisions needed to be rapid and confident, with minimal revision cycles.",
    solution:
      "We developed an immersive 3D walkthrough of the entire apartment within the first two weeks, enabling the client to approve the design in a single session.",
    result:
      "The penthouse was completed and styled in 14 weeks. It has since been featured in two architectural publications and shortlisted for a regional interior design award.",
    gallery: [
      U("1618221195710-dd6b41faaea6"),
      U("1616594039964-ae9021a400a0"),
      U("1586023492125-27b2c045efd3"),
      U("1631679706909-1844bbd07221"),
    ],
    tags: ["Interior Design", "Penthouse", "Luxury", "Award-shortlisted"],
  },
  {
    slug: "ikeja-retail-fitout",
    title: "Ikeja Retail Fit-Out",
    category: "Interior Design",
    location: "Ikeja City Mall, Lagos",
    year: "2023",
    client: "Zenith Retail Brand",
    scope: "Retail Interior Design & Fit-Out",
    coverImage: U("1497215728101-856f4ea42174", 2400),
    summary:
      "A flagship retail store fit-out for a premium fashion brand across 3,500 sq ft of ground-floor retail space in one of Lagos's premier shopping destinations.",
    challenge:
      "The mall landlord imposed strict construction hours (night works only) and required zero impact on neighbouring tenants during the 8-week fit-out programme.",
    solution:
      "We pre-fabricated all joinery and display fixtures off-site, reducing on-site installation time to 3 weeks. Night-shift teams worked under full acoustic enclosure.",
    result:
      "The store opened on its planned launch date to strong press coverage. First-month sales exceeded the client's forecast by 28%.",
    gallery: [
      U("1497215728101-856f4ea42174"),
      U("1441986300917-64674bd600d8"),
      U("1555529669-e69e7aa0ba9a"),
      U("1507003211169-0a1dd7228f2d"),
    ],
    tags: ["Interior Design", "Retail", "Fit-Out", "Commercial"],
  },
];

export const getProject = (slug: string) => PROJECTS.find(p => p.slug === slug);
export const CATEGORIES: ProjectCategory[] = ["Residential", "Commercial", "Interior Design", "Renovation"];
