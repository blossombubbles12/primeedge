import { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES, getService, getRelated } from "@/lib/services-data";
import ServiceDetailContent from "./ServiceDetailContent";

export async function generateStaticParams() {
    return SERVICES.map(s => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const svc = getService(slug);
    if (!svc) return { title: "Service Not Found" };
    return {
        title: `${svc.title} | Prime Edge Interiors & Construction`,
        description: svc.overview.substring(0, 160),
    };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const svc = getService(slug);
    if (!svc) notFound();
    const related = getRelated(svc.related);

    // Strip non-serialisable icon fields before passing to Client Component
    const { icon: _icon, ...serviceData } = svc;
    const relatedData = related.map(({ icon: _i, ...r }) => r);

    return <ServiceDetailContent service={serviceData} related={relatedData} slug={slug} />;
}
