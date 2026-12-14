import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { AboutSection } from "@/components/AboutSection";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";
import { IndustriesSection } from "@/components/IndustriesSection";
import { RepresentativeSection } from "@/components/RepresentativeSection";
import { EnquiryFormSection } from "@/components/EnquiryFormSection";

export const metadata: Metadata = {
  title: "About Us | Facility Management Company in Whitefield, Bangalore",
  description:
    "Learn about Aastik Facility Management Services in Whitefield, Bengaluru—offering residential and commercial housekeeping, security, gardening, apartment maintenance, property management, pest control, carpet shampooing and deep cleaning.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow="About Aastik Facility Management Services"
        title="Your Partner in Professional Facility Management"
        subtitle="A Whitefield, Bengaluru-based facility management business dedicated to clean, safe, organised and functional residential and commercial spaces."
        breadcrumbs={[{ label: "About Us" }]}
      />
      <AboutSection />
      <WhyChooseUsSection />
      <IndustriesSection />
      <RepresentativeSection />
      <EnquiryFormSection />
    </>
  );
}
