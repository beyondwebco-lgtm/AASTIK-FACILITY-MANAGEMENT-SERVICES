import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Aastik Facility Management Services explaining how contact enquiries via phone, email and WhatsApp are handled.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageBanner
        eyebrow="Legal"
        title="Privacy Policy"
        subtitle={`How ${SITE_CONFIG.businessName} handles enquiry information shared through our website, phone, email and WhatsApp channels.`}
        breadcrumbs={[{ label: "Privacy Policy" }]}
      />
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-4xl space-y-8 px-4 text-sm leading-relaxed text-slate-700 sm:px-6 sm:text-base lg:px-8">
          <div>
            <h2 className="font-heading text-xl font-bold text-[#071D3B]">
              1. Overview
            </h2>
            <p className="mt-3">
              {SITE_CONFIG.businessName} respects the privacy of visitors using
              this website. This website is an informational static business
              website designed to showcase our facility management services and
              help prospective customers initiate direct enquiries.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-[#071D3B]">
              2. Enquiry Form &amp; Data Handling
            </h2>
            <p className="mt-3">
              When you fill out the quotation enquiry form on this website
              (such as your name, mobile number, optional email address,
              selected service, property type, property location and
              requirements), the form validates your inputs locally in your
              browser and formats a message for you to send via WhatsApp to{" "}
              {SITE_CONFIG.phoneDisplay}. This website does not operate a
              database, user accounts or server-side form storage.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-[#071D3B]">
              3. Direct Communication Channels
            </h2>
            <p className="mt-3">
              If you contact us by telephone, WhatsApp or email (
              {SITE_CONFIG.email}), the details you share are used solely to
              respond to your service enquiry, discuss your property
              requirements and prepare a quotation if requested.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-[#071D3B]">
              4. Third-Party Links &amp; Services
            </h2>
            <p className="mt-3">
              Our website includes external links to WhatsApp and Google Maps
              directions/location search. Once you leave this website or
              interact with third-party applications, their respective privacy
              policies apply.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-[#071D3B]">
              5. Contact for Privacy Questions
            </h2>
            <p className="mt-3">
              For any questions regarding this Privacy Policy, please contact{" "}
              {SITE_CONFIG.contactPerson} ({SITE_CONFIG.designation}) at{" "}
              <a
                href={SITE_CONFIG.phoneHref}
                className="font-semibold text-[#0866C6] hover:underline"
              >
                {SITE_CONFIG.phoneDisplay}
              </a>{" "}
              or{" "}
              <a
                href={SITE_CONFIG.emailHref}
                className="font-semibold text-[#0866C6] hover:underline"
              >
                {SITE_CONFIG.email}
              </a>
              .
            </p>
            <p className="mt-2 text-slate-600">{SITE_CONFIG.addressFull}</p>
          </div>
        </div>
      </section>
    </>
  );
}
