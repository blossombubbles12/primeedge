export type ProjectCategory = "Residential" | "Commercial" | "Interior Design" | "Renovation";
export type ProjectLocation = "USA" | "UK" | "Spain" | "France" | "Switzerland" | "Italy";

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

const U = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?q=85&w=${w}&auto=format&fit=crop`;

export const PROJECTS: ProjectData[] = [
  {
    slug: "manhattan-sky-residence",
    title: "Manhattan Sky Residence",
    category: "Residential",
    location: "Upper East Side, New York, USA",
    year: "2025",
    client: "Private Client",
    scope: "Full Design & Build",
    coverImage: U("1600210492486-724fe5c67fb0", 2400),
    summary:
      "A stunning 4,500 sq ft penthouse overlooking Central Park, blending contemporary minimalism with timeless Art Deco influences. The residence features floor-to-ceiling windows, a private rooftop garden, and curated interiors by globally renowned artisans.",
    challenge:
      "The building was a pre-war co-op with strict alteration agreements, no freight elevator access during daytime hours, and a requirement to preserve all original exterior sightlines. Coordinating international furniture deliveries within a 6-week installation window added further complexity.",
    solution:
      "We partnered with a heritage architect to navigate co-board approvals, conducted all material hoisting during overnight shifts, and maintained a fully digital twin of the space to resolve spatial conflicts before they reached site. A dedicated logistics coordinator managed the 14-country procurement chain.",
    result:
      "The residence was completed on schedule despite the constraints. It received an AIA New York Chapter Design Award and was featured in Architectural Digest's October 2025 issue. The property achieved a 40% valuation uplift within three months of completion.",
    gallery: [
      U("1600210492486-724fe5c67fb0"),
      U("1616047006789-b7af5afb8c20"),
      U("1583847268964-b28dc8f51f92"),
      U("1618221469555-7f3ad97540d6"),
    ],
    tags: ["Residential", "Penthouse", "Heritage Building", "Award-Winning"],
  },
  {
    slug: "silicon-valley-tech-hub",
    title: "Silicon Valley Tech Hub",
    category: "Commercial",
    location: "San Jose, California, USA",
    year: "2024",
    client: "NovaTech Solutions Inc.",
    scope: "Commercial Construction & Fit-Out",
    coverImage: U("1497366216548-37526070297c", 2400),
    summary:
      "A 150,000 sq ft innovation campus designed for a high-growth SaaS company, featuring open collaboration zones, soundproof focus pods, a rooftop wellness deck, and a 300-seat auditorium. The building targets LEED Platinum certification.",
    challenge:
      "The client's headcount grew by 60% during the 14-month construction period, requiring three major scope revisions to accommodate an expanding workforce while maintaining the original delivery date.",
    solution:
      "We implemented an agile construction methodology with modular interior partitions that could be reconfigured without structural changes. Weekly design sprints with the client allowed real-time adjustments, and we pre-ordered long-lead materials against the most aggressive headcount forecast.",
    result:
      "Handed over on the original contracted date despite the scope changes. The campus achieved LEED Platinum and was named 2024 Silicon Valley Project of the Year by the California Building Association. Employee satisfaction scores increased by 35% post-occupancy.",
    gallery: [
      U("1497366216548-37526070297c"),
      U("1497366754035-f200968a6e72"),
      U("1560179707-f14e90ef3623"),
      U("1486406146926-c627a92ad1ab"),
    ],
    tags: ["Commercial", "Tech Campus", "LEED Platinum", "Agile Construction"],
  },
  {
    slug: "london-georgian-townhouse",
    title: "London Georgian Townhouse",
    category: "Renovation",
    location: "Belgravia, London, UK",
    year: "2024",
    client: "Private Client",
    scope: "Full Property Renovation",
    coverImage: U("1581858726788-75bc0f6a952d", 2400),
    summary:
      "A meticulous restoration of a Grade II listed Georgian townhouse in Belgravia, combining period-sensitive conservation with discreet modern engineering. The six-storey property now features a basement cinema, wine cellar, lift, and a stunning light-filled rear extension.",
    challenge:
      "Listed building consent required that every original cornice, fireplace, and joinery detail be preserved or faithfully replicated. The rear extension had to be invisible from the street, and all services had to be threaded through existing fabric without compromising heritage features.",
    solution:
      "Our conservation team laser-scanned the entire building to create a 3D BIM model, mapping every heritage element before works began. Modern services were concealed within new joinery and floor cavities. The rear extension used a frameless glass design that recedes visually from the historic facade.",
    result:
      "The project received a Georgian Group Award for Best Restoration of a Townhouse in 2024. The property's value increased by 80% post-restoration, and it was featured in The World of Interiors. The client's family moved in on schedule for Christmas.",
    gallery: [
      U("1581858726788-75bc0f6a952d"),
      U("1556909114-f6e7ad7d3136"),
      U("1600607687644-aac4c3eac7f4"),
      U("1600566752355-35792bedcfea"),
    ],
    tags: ["Renovation", "Heritage", "Listed Building", "Award-Winning"],
  },
  {
    slug: "barcelona-beachfront-villa",
    title: "Barcelona Beachfront Villa",
    category: "Residential",
    location: "Barceloneta, Barcelona, Spain",
    year: "2025",
    client: "Private Client",
    scope: "Full Design & Build",
    coverImage: U("1552353617-3bfd679b3bdd", 2400),
    summary:
      "A contemporary Mediterranean villa steps from the Mediterranean Sea, designed around indoor-outdoor living with a central courtyard, infinity pool, and expansive terraces that capture the coastal breeze. The 7,200 sq ft home balances minimalist architecture with warm, natural materials.",
    challenge:
      "The narrow urban plot and strict coastal building regulations limited the building envelope significantly. The client also required the house to achieve near-zero energy consumption while maintaining floor-to-ceiling glazing for sea views.",
    solution:
      "We designed a split-level layout that maximised floor area within the height restrictions, oriented the living spaces around a central breezeway for passive cooling, and specified triple-glazed, solar-controlled glazing that reduced HVAC load by 55% compared to a standard build.",
    result:
      "The villa achieved an A+ energy rating and was shortlisted for the European Prize for Contemporary Architecture. The client's family moved in June 2025, and the property has become a favoured location for editorial photoshoots and private events.",
    gallery: [
      U("1552353617-3bfd679b3bdd"),
      U("1497215728101-856f4ea42174"),
      U("1606744837616-56c9a5c6a6eb"),
      U("1534349762230-e0cadf78f5da"),
    ],
    tags: ["Residential", "Mediterranean", "Sustainable", "New Build"],
  },
  {
    slug: "parisian-luxury-apartment",
    title: "Parisian Luxury Apartment",
    category: "Interior Design",
    location: "Le Marais, Paris, France",
    year: "2024",
    client: "Private Client",
    scope: "Interior Design & Fit-Out",
    coverImage: U("1618221195710-dd6b41faaea6", 2400),
    summary:
      "A refined interior transformation of a 3,200 sq ft Haussmann-era apartment in the heart of Le Marais. The design marries classic Parisian bones — herringbone floors, mouldings, marble fireplaces — with bold contemporary art, custom furniture, and a layered neutral palette.",
    challenge:
      "The apartment's historic fabric meant that no wall or ceiling could be chased for new services. The client's contemporary art collection required specific lighting, humidity, and security conditions that had to be integrated without visible technology.",
    solution:
      "We designed a concealed services spine behind new joinery in the hallway, allowing all rooms to be served without invasive chasing. Lighting was recessed into bespoke cornices, and a discreet HVAC system was housed within a reconfigured service cupboard. Art lighting used museum-grade trackless systems painted to match ceilings.",
    result:
      "The apartment was completed in 16 weeks and featured in Vogue Living France. The client's art collection was installed with full environmental certification. The property's rental value increased by 70% for luxury short-term lets.",
    gallery: [
      U("1618221195710-dd6b41faaea6"),
      U("1616594039964-ae9021a400a0"),
      U("1586023492125-27b2c045efd3"),
      U("1631679706909-1844bbd07221"),
    ],
    tags: ["Interior Design", "Haussmann", "Art Collection", "Luxury"],
  },
  {
    slug: "zurich-corporate-hq",
    title: "Zurich Corporate Headquarters",
    category: "Commercial",
    location: "Zurich, Switzerland",
    year: "2024",
    client: "Pinnacle Global Finance",
    scope: "Commercial Construction & Fit-Out",
    coverImage: U("1497215728101-856f4ea42174", 2400),
    summary:
      "A 22-storey headquarters tower in Zurich's financial district, delivering 280,000 sq ft of premium office space with a double-height lobby, executive dining, a 120-person trading floor, and Switzerland's first BREEAM Outstanding-rated commercial interior.",
    challenge:
      "The client's trading floor required zero downtime during the move from their old premises across the street. The fit-out had to accommodate Swiss Minergie sustainability standards while supporting 2,000+ hot-desk employees with cutting-edge AV and cybersecurity infrastructure.",
    solution:
      "We executed a phased migration over four weekends, with fully commissioned trading pods moved overnight. The building management system integrates lighting, shading, and HVAC into a single AI-driven platform that reduces energy consumption by 40%. All materials were sourced within 300 km to meet Minergie criteria.",
    result:
      "The project won the 2024 Swiss Property Award for Best Commercial Interior. Employee productivity increased by 22% in post-occupancy surveys, and the building achieved 98% occupancy within six months of opening. The client reported a 15% reduction in staff turnover attributed to the improved workspace.",
    gallery: [
      U("1497215728101-856f4ea42174"),
      U("1441986300917-64674bd600d8"),
      U("1555529669-e69e7aa0ba9a"),
      U("1507003211169-0a1dd7228f2d"),
    ],
    tags: ["Commercial", "High-Rise", "BREEAM Outstanding", "Smart Building"],
  },
];

export const getProject = (slug: string) => PROJECTS.find(p => p.slug === slug);
export const CATEGORIES: ProjectCategory[] = ["Residential", "Commercial", "Interior Design", "Renovation"];
