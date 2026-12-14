import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { ContactSection } from "@/components/ContactSection";
import { OurLocationsSection } from "@/components/OurLocationsSection";
import { EnquiryFormSection } from "@/components/EnquiryFormSection";
import { FaqSection } from "@/components/FaqSection";

export const metadata: Metadata = {
  title: "Contact Us | Aastik Facility Management Services, Whitefield",
  description:
    "Contact L. Ramesh Achari at Aastik Facility Management Services in Whitefield, Bengaluru (#254, Near Shiva Temple, Ambedkar Nagar, 7th Cross, Whitefield, Bangalore – 560066) or our additional Chittoor, Andhra Pradesh location (#5-55, Badugumakulapalli, Kenamakulapalle, Chittoor – 517423) by phone (+91 72046 51881), WhatsApp or email.",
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
        subtitle="Connect with our Bengaluru and Andhra Pradesh locations via phone, WhatsApp or email to request a quotation for your residential or commercial property."
        breadcrumbs={[{ label: "Contact Us" }]}
      />
      <ContactSection />
      <OurLocationsSection />
      <EnquiryFormSection />
      <FaqSection />
    </>
  );
}
