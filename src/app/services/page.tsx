import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { ServicesSection } from "@/components/ServicesSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { EnquiryFormSection } from "@/components/EnquiryFormSection";

export const metadata: Metadata = {
  title: "Facility Management Services in Bangalore",
  description:
    "Explore our 8 core facility management services in Whitefield and Bangalore: housekeeping, security, gardening, apartment maintenance, property management, pest control, carpet shampooing and deep cleaning.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        eyebrow="Our Services"
        title="Comprehensive Solutions for Every Space"
        subtitle="Discover structured residential and commercial facility management services tailored to properties across Whitefield and Bengaluru."
        breadcrumbs={[{ label: "Services" }]}
      />
      <ServicesSection showHeading={false} />
      <HowItWorksSection />
      <EnquiryFormSection />
    </>
  );
}
