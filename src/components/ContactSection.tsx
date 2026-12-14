import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  User,
  ExternalLink,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { Reveal } from "./MotionPrimitives";

export function ContactSection() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-[#0866C6]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0866C6]">
            Contact Us
          </span>
          <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#071D3B] sm:text-4xl">
            Let&apos;s Discuss Your Facility Management Requirements
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Reach out directly by phone, WhatsApp or email to discuss
            residential or commercial facility services in Whitefield and
            across Bengaluru.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Contact Details Card */}
          <Reveal className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-200/90 bg-[#F4F8FC] p-7 sm:p-9">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#071D3B] text-white">
                    <User className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Contact Person
                    </p>
                    <p className="mt-1 font-heading text-lg font-bold text-[#071D3B]">
                      {SITE_CONFIG.contactPerson}
                    </p>
                    <p className="text-xs font-medium text-[#0866C6]">
                      {SITE_CONFIG.designation}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0866C6] text-white">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Phone / WhatsApp
                    </p>
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="mt-1 block font-heading text-lg font-bold text-[#071D3B] hover:text-[#0866C6]"
                    >
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#159CE4] text-white">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Email Address
                    </p>
                    <a
                      href={SITE_CONFIG.emailHref}
                      className="mt-1 block break-all font-heading text-base font-bold text-[#071D3B] hover:text-[#0866C6] sm:text-lg"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F59E42] text-[#071D3B]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Office Address
                    </p>
                    <p className="mt-1 text-sm leading-relaxed font-medium text-[#142033] sm:text-base">
                      {SITE_CONFIG.addressShort}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-3 border-t border-slate-200 pt-6 sm:grid-cols-2">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0866C6] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#071D3B]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
                <a
                  href={SITE_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#15803D]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>
                <a
                  href={SITE_CONFIG.emailHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-[#071D3B] transition-colors hover:border-[#0866C6] hover:text-[#0866C6]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send Email</span>
                </a>
                <a
                  href={SITE_CONFIG.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F59E42] px-5 py-3 text-sm font-bold text-[#071D3B] transition-colors hover:bg-[#e58d30]"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Whitefield Location Search Card (No invented coordinates) */}
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-[#071D3B] text-white shadow-lg">
              <div className="corporate-grid-bg relative flex flex-1 flex-col justify-between p-8 sm:p-10">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#F59E42]">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    Location Map Search
                  </span>
                  <h3 className="mt-5 font-heading text-2xl font-extrabold text-white">
                    Whitefield, Bengaluru
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {SITE_CONFIG.addressFull}
                  </p>
                </div>

                <div className="my-8 rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-xs">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#159CE4]">
                    Service Area
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200">
                    Serving residential apartments, gated communities,
                    corporate offices, IT parks, retail outlets and independent
                    houses in Whitefield and surrounding Bengaluru localities.
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={SITE_CONFIG.mapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F59E42] px-6 py-3.5 text-sm font-bold text-[#071D3B] transition-colors hover:bg-[#e58d30]"
                  >
                    <Navigation className="h-4 w-4" aria-hidden="true" />
                    <span>Search Address on Google Maps</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
