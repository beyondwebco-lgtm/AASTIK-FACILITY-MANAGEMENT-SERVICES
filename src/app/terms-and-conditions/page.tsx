import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "Terms and Conditions governing the use of the Aastik Facility Management Services website and service enquiries.",
  alternates: {
    canonical: "/terms-and-conditions",
  },
};

export default function TermsAndConditionsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Legal"
        title="Terms and Conditions"
        subtitle={`General terms governing the use of the ${SITE_CONFIG.businessName} website and quotation enquiries.`}
        breadcrumbs={[{ label: "Terms and Conditions" }]}
      />
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-4xl space-y-8 px-4 text-sm leading-relaxed text-slate-700 sm:px-6 sm:text-base lg:px-8">
          <div>
            <h2 className="font-heading text-xl font-bold text-[#071D3B]">
              1. Informational Purpose
            </h2>
            <p className="mt-3">
              This website provides general information about the residential and
              commercial facility management services offered by{" "}
              {SITE_CONFIG.businessName}, located in Whitefield, Bengaluru.
              Submitting an enquiry or requesting a quotation does not form a
              binding service contract until scope, pricing and schedules are
              mutually agreed upon.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-[#071D3B]">
              2. Quotations &amp; Service Scope
            </h2>
            <p className="mt-3">
              Service quotations depend on property type, site area, scope of
              work, frequency and specific customer requirements discussed
              with our business representative. Any agreed service terms are
              confirmed directly between the client and{" "}
              {SITE_CONFIG.businessName}.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-[#071D3B]">
              3. Representative Imagery
            </h2>
            <p className="mt-3">
              Photographs presented across this website, including the Gallery
              and service cards, are representative visuals illustrating
              facility management environments and service disciplines.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-[#071D3B]">
              4. Intellectual Property
            </h2>
            <p className="mt-3">
              All text, layout structure, branding elements and curated visual
              assets published on this website belong to{" "}
              {SITE_CONFIG.businessName} or their respective licensors and may
              not be copied or redistributed for commercial use without prior
              permission.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-[#071D3B]">
              5. Contact Details
            </h2>
            <p className="mt-3">
              Questions regarding these Terms and Conditions may be directed to{" "}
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
