import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { GallerySection } from "@/components/GallerySection";
import { EnquiryFormSection } from "@/components/EnquiryFormSection";

export const metadata: Metadata = {
  title: "Gallery | Representative Facility Management Showcase",
  description:
    "View representative photographs showcasing housekeeping, commercial office cleaning, residential deep cleaning, security, gardening, apartment maintenance and carpet shampooing.",
  alternates: {
    canonical: "/gallery",
  },
};

export default function GalleryPage() {
  return (
    <>
      <PageBanner
        eyebrow="Gallery"
        title="Facility Management Showcase"
        subtitle="Representative photography illustrating our residential, commercial, security, landscaping and deep cleaning service disciplines."
        breadcrumbs={[{ label: "Gallery" }]}
      />
      <GallerySection />
      <EnquiryFormSection />
    </>
  );
}
