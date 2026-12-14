import type { Metadata } from "next";
import { HeroSection } from "@/components/HeroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { AboutSection } from "@/components/AboutSection";
import { IndustriesSection } from "@/components/IndustriesSection";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { GallerySection } from "@/components/GallerySection";
import { RepresentativeSection } from "@/components/RepresentativeSection";
import { EnquiryFormSection } from "@/components/EnquiryFormSection";
import { FaqSection } from "@/components/FaqSection";
import { ContactSection } from "@/components/ContactSection";
import { OurLocationsSection } from "@/components/OurLocationsSection";

export const metadata: Metadata = {
  title: "Aastik Facility Management Services | Whitefield, Bangalore",
  description:
    "Aastik Facility Management Services offers housekeeping, security, gardening, apartment maintenance, property management and deep cleaning services in Whitefield, Bangalore. Contact us for a quotation.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <IndustriesSection />
      <WhyChooseUsSection />
      <HowItWorksSection />
      <GallerySection compact />
      <RepresentativeSection />
      <EnquiryFormSection />
      <FaqSection />
      <ContactSection />
      <OurLocationsSection />
    </>
  );
}
