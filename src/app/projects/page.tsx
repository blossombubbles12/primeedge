import { Metadata } from "next";
import PortfolioContent from "./PortfolioContent";

export const metadata: Metadata = {
    title: "Projects | Prime Edge Interiors & Construction",
    description: "Browse Prime Edge Interiors & Construction's portfolio of residential, commercial, interior design, and renovation projects across the US and beyond.",
};

export default function ProjectsPage() {
    return <PortfolioContent />;
}
