import { Metadata } from "next";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
    title: "About | Prime Edge Interiors & Construction",
    description: "Learn about Prime Edge Interiors & Construction — our mission, vision, core values, and the team behind our premium construction and interior design services.",
    keywords: ["Prime Edge Interiors", "construction company", "interior design", "about us", "building contractors"],
};

export default function AboutPage() {
    return <AboutContent />;
}
