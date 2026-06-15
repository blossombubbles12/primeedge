import { Metadata } from "next";
import Hero from "@/components/Hero";
import WhyChooseUs from "@/components/WhyChooseUs";
import Services from "@/components/Services";
import StatsCounter from "@/components/StatsCounter";
import FeaturedProjects from "@/components/FeaturedProjects";
import ProcessSection from "@/components/ProcessSection";
import IndustriesServed from "@/components/IndustriesServed";
import InspirationGallery from "@/components/InspirationGallery";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";

export const metadata: Metadata = {
  title: "Home | Premium Construction & Interior Design",
  description: "Prime Edge Interiors & Construction delivers premium interior design, residential and commercial construction, and renovation services. Building spaces that inspire.",
};

export default function Home() {
  return (
    <div className="flex flex-col w-full overflow-x-hidden">
      <Hero />
      <WhyChooseUs />
      <Services />
      <StatsCounter />
      <FeaturedProjects />
      <ProcessSection />
      <IndustriesServed />
      <InspirationGallery />
      <Testimonials />
      <FAQ />
    </div>
  );
}
