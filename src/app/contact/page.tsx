import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { ContactSection } from "@/components/ContactSection";
import { EnquiryFormSection } from "@/components/EnquiryFormSection";
import { FaqSection } from "@/components/FaqSection";

export const metadata: Metadata = {
  title: "Contact Us | Aastik Facility Management Services, Whitefield",
  description:
    "Contact L. Ramesh Achari at Aastik Facility Management Services in Whitefield, Bangalore by phone (+91 72046 51881), WhatsApp or email for residential and commercial facility management enquiries.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <PageBanner
        eyebrow="Contact & Enquiries"
        title="Let's Discuss Your Facility Management Requirements"
        subtitle="Connect with our Whitefield, Bengaluru team via phone, WhatsApp or email to request a quotation for your residential or commercial property."
        breadcrumbs={[{ label: "Contact Us" }]}
      />
      <ContactSection />
      <EnquiryFormSection />
      <FaqSection />
    </>
  );
}
