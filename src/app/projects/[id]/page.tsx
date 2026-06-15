import { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECTS, getProject } from "@/lib/projects-data";
import ProjectDetailContent from "./ProjectDetailContent";
import { getProjectById } from "@/app/actions";

export async function generateStaticParams() {
    return PROJECTS.map(p => ({ id: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
    const { id } = await params;
    // Try static data first, fall back to DB
    const staticProject = getProject(id);
    if (staticProject) {
        return {
            title: `${staticProject.title} | Prime Edge Interiors & Construction`,
            description: staticProject.summary.substring(0, 160),
        };
    }
    const dbProject = await getProjectById(id);
    if (dbProject) {
        return {
            title: `${dbProject.title} | Prime Edge Interiors & Construction`,
            description: dbProject.description?.substring(0, 160) ?? "",
        };
    }
    return { title: "Project Not Found" };
}

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const staticProject = getProject(id);
    if (staticProject) {
        return <ProjectDetailContent project={staticProject} />;
    }
    // Fall back to DB project
    const dbProject = await getProjectById(id);
    if (!dbProject) notFound();
    // Map DB project to the shape ProjectDetailContent expects
    const mapped = {
        slug: dbProject.id,
        title: dbProject.title,
        category: (dbProject.category ?? "Commercial") as any,
        location: "Location not specified",
        year: dbProject.completionDate ? new Date(dbProject.completionDate).getFullYear().toString() : "",
        client: "Private Client",
        scope: dbProject.category ?? "Construction",
        coverImage: Array.isArray(dbProject.media) ? dbProject.media[0]?.url ?? "" : "",
        summary: dbProject.description ?? "",
        challenge: "",
        solution: "",
        result: "",
        gallery: Array.isArray(dbProject.media) ? dbProject.media.map((m: any) => m.url) : [],
        tags: [dbProject.category ?? ""],
    };
    return <ProjectDetailContent project={mapped} />;
}
