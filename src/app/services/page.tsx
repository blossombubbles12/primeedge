import { Metadata } from "next";
import ServicesContent from "./ServicesContent";

export const metadata: Metadata = {
    title: "Services | Prime Edge Interiors & Construction",
    description: "Explore Prime Edge Interiors & Construction's full range of services: interior design, residential and commercial construction, renovation, space planning, and project management.",
    keywords: ["interior design services", "residential construction", "commercial construction", "renovation", "space planning", "project management"],
};

export default function ServicesPage() {
    return <ServicesContent />;
}
