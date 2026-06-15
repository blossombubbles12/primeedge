import { Metadata } from "next";
import GalleryContent from "./GalleryContent";

export const metadata: Metadata = {
    title: "Gallery | Prime Edge Interiors & Construction",
    description: "Explore our curated gallery of construction, interior design, and renovation projects by Prime Edge Interiors & Construction.",
};

export default function GalleryPage() {
    return <GalleryContent />;
}
