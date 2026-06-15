import { Metadata } from "next";
import ContactUsContent from "./ContactUsContent";

export const metadata: Metadata = {
    title: "Contact Us | Prime Edge Interiors & Construction",
    description: "Get in touch with Prime Edge Interiors & Construction. We're ready to discuss your next project.",
};

export default function ContactUsPage() {
    return <ContactUsContent />;
}
