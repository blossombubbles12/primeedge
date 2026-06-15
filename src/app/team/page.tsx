import { Metadata } from "next";
import TeamContent from "./TeamContent";

export const metadata: Metadata = {
    title: "Our Team | Prime Edge Interiors & Construction",
    description: "Meet the board members and management team behind Prime Edge Interiors & Construction — industry leaders committed to delivering premium construction and design solutions.",
};

export default function TeamPage() {
    return <TeamContent />;
}
