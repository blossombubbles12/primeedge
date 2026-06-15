import Link from "next/link";

const PAGE_IMAGES: Record<string, string> = {
    about:    "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2000&auto=format&fit=crop",
    services: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop",
    projects: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop",
    blog:     "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2000&auto=format&fit=crop",
    contact:  "https://images.unsplash.com/photo-1552353617-3bfd679b3bdd?q=80&w=2000&auto=format&fit=crop",
    privacy:  "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop",
    terms:    "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop",
    default:  "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop",
};

interface Crumb { label: string; href?: string; }

interface PageHeroProps {
    title: string;
    subtitle?: string;
    page?: string;            // key into PAGE_IMAGES
    image?: string;           // override image URL
    breadcrumbs?: Crumb[];    // e.g. [{label:"Home",href:"/"},{label:"About"}]
}

export default function PageHero({ title, subtitle, page = "default", image, breadcrumbs }: PageHeroProps) {
    const bg = image ?? PAGE_IMAGES[page] ?? PAGE_IMAGES.default;

    const crumbs: Crumb[] = breadcrumbs ?? [
        { label: "Home", href: "/" },
        { label: title },
    ];

    return (
        <section
            className="relative flex items-end w-full overflow-hidden"
            style={{ minHeight: "clamp(260px, 36vw, 420px)" }}
        >
            {/* Background */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${bg})` }}
                aria-hidden="true"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30" />

            {/* Gold bottom border accent */}
            <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-secondary to-transparent opacity-60" />

            {/* Content */}
            <div className="relative z-10 container mx-auto pb-12 pt-16 px-4 sm:px-6">
                {/* Breadcrumb */}
                <nav aria-label="Breadcrumb" className="flex items-center gap-2 mb-5 flex-wrap">
                    {crumbs.map((c, i) => (
                        <span key={i} className="flex items-center gap-2">
                            {i > 0 && <span className="text-secondary/50 text-xs shrink-0">›</span>}
                            {c.href ? (
                                <Link
                                    href={c.href}
                                    className="text-accent/60 hover:text-secondary text-[10px] sm:text-xs uppercase tracking-[0.15em] transition-colors whitespace-nowrap"
                                >
                                    {c.label}
                                </Link>
                            ) : (
                                <span className="text-secondary text-[10px] sm:text-xs uppercase tracking-[0.15em] truncate max-w-[160px] sm:max-w-none">{c.label}</span>
                            )}
                        </span>
                    ))}
                </nav>

                {/* Gold rule */}
                <div className="w-10 h-[2px] bg-secondary mb-5" />

                {/* Title */}
                <h1 className="font-heading font-bold text-white leading-tight mb-4 break-words"
                    style={{ fontSize: "clamp(1.6rem, 6vw, 3.5rem)" }}>
                    {title}
                </h1>

                {/* Optional subtitle */}
                {subtitle && (
                    <p className="text-accent/70 leading-relaxed max-w-xl break-words"
                       style={{ fontSize: "clamp(0.8rem, 2.5vw, 1.1rem)" }}>
                        {subtitle}
                    </p>
                )}
            </div>
        </section>
    );
}
