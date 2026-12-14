import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Phone, MessageCircle, ArrowLeft, ArrowRight } from "lucide-react";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import { PageBanner } from "@/components/PageBanner";
import { ServiceIcon } from "@/components/ServiceIcon";
import { EnquiryFormSection } from "@/components/EnquiryFormSection";
import { ServiceSchema } from "@/components/StructuredData";

export function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      url: `${SITE_CONFIG.siteUrl}/services/${service.slug}`,
      images: [
        {
          url: service.image,
          width: 1200,
          height: 900,
          alt: service.alt,
        },
      ],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const otherServices = SERVICES.filter((s) => s.slug !== service.slug).slice(
    0,
    4
  );

  return (
    <>
      <ServiceSchema service={service} />
      <PageBanner
        eyebrow="Facility Management Service"
        title={service.title}
        subtitle={service.heroSubtitle}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
      />

      {/* Service Overview & Scope */}
      <section className="bg-white py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Left Content */}
            <div className="lg:col-span-7">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-slate-200 bg-[#F4F8FC] shadow-lg">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
                <div className="absolute bottom-4 left-4 inline-flex items-center gap-2.5 rounded-2xl bg-[#071D3B]/90 px-4 py-2.5 text-white backdrop-blur-xs">
                  <ServiceIcon
                    name={service.icon}
                    className="h-5 w-5 text-[#F59E42]"
                  />
                  <span className="font-heading text-sm font-bold">
                    {service.title}
                  </span>
                </div>
              </div>

              <div className="mt-10">
                <h2 className="font-heading text-2xl font-extrabold text-[#071D3B] sm:text-3xl">
                  Service Overview
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                  {service.overview}
                </p>
              </div>

              <div className="mt-10 rounded-3xl border border-slate-200/80 bg-[#F4F8FC] p-7 sm:p-8">
                <h3 className="font-heading text-xl font-bold text-[#071D3B]">
                  Key Scope &amp; Activities
                </h3>
                <ul className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {service.scopePoints.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#0866C6]"
                        aria-hidden="true"
                      />
                      <span className="text-sm leading-relaxed text-[#142033]">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-6">
                  <h3 className="font-heading text-lg font-bold text-[#071D3B]">
                    Suitable Property Segments
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {service.suitableFor.map((segment) => (
                      <li
                        key={segment}
                        className="flex items-center gap-2.5 text-sm font-medium text-slate-700"
                      >
                        <span
                          className="h-2 w-2 rounded-full bg-[#F59E42]"
                          aria-hidden="true"
                        />
                        <span>{segment}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6">
                  <h3 className="font-heading text-lg font-bold text-[#071D3B]">
                    How to Enquire
                  </h3>
                  <ol className="mt-4 space-y-3">
                    {service.processNotes.map((note, idx) => (
                      <li
                        key={note}
                        className="flex items-start gap-3 text-sm text-slate-600"
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0866C6]/10 text-xs font-bold text-[#0866C6]">
                          {idx + 1}
                        </span>
                        <span className="leading-relaxed">{note}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>

            {/* Right Sticky Sidebar: Direct Actions + Pre-selected Form */}
            <aside className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <div className="rounded-3xl bg-[#071D3B] p-6 text-white shadow-lg sm:p-7">
                <p className="text-xs font-bold uppercase tracking-wider text-[#F59E42]">
                  Direct Enquiry — {SITE_CONFIG.locationShort}
                </p>
                <h2 className="mt-2 font-heading text-xl font-bold">
                  Need {service.title}?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Speak with {SITE_CONFIG.contactPerson} ({SITE_CONFIG.designation}
                  ) to discuss your property requirements and request a
                  quotation.
                </p>
                <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0866C6] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#159CE4]"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={SITE_CONFIG.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#15803D]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              <EnquiryFormSection defaultService={service.title} compact />
            </aside>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="border-t border-slate-200/80 bg-[#F4F8FC] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <h2 className="font-heading text-2xl font-extrabold text-[#071D3B]">
              Explore Other Services
            </h2>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0866C6] hover:text-[#071D3B]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>All Facility Services</span>
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#0866C6]/40 hover:shadow-md"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F4F8FC] text-[#0866C6] group-hover:bg-[#0866C6] group-hover:text-white transition-colors">
                    <ServiceIcon name={other.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-heading text-base font-bold text-[#071D3B] group-hover:text-[#0866C6]">
                    {other.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {other.shortDescription}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0866C6]">
                  Learn More <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
