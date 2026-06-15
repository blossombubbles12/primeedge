import { Metadata } from "next";
import TermsContent from "./TermsContent";

export const metadata: Metadata = {
    title: "Terms of Service | Prime Edge Interiors & Construction",
    description: "Read the terms and conditions for engaging with Prime Edge Interiors & Construction's services.",
};

export default function TermsPage() {
    return <TermsContent />;
}
