import { Metadata } from "next";
import PrivacyContent from "./PrivacyContent";

export const metadata: Metadata = {
    title: "Privacy Policy | Prime Edge Interiors & Construction",
    description: "Learn how Prime Edge Interiors & Construction handles and protects your personal information and project data.",
};

export default function PrivacyPolicyPage() {
    return <PrivacyContent />;
}
