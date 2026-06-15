import { Metadata } from "next";
import BlogContent from "./BlogContent";

export const metadata: Metadata = {
    title: "Blog | Prime Edge Interiors & Construction",
    description: "Insights, tips, and trends from Prime Edge Interiors & Construction — covering construction best practices, interior design ideas, home improvement, and sustainable building.",
};

export default function BlogPage() {
    return <BlogContent />;
}
