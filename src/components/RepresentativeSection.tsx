import { Phone, MessageCircle, Mail, MapPin, UserCheck } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { Reveal } from "./MotionPrimitives";

export function RepresentativeSection() {
  return (
    <section className="bg-[#F4F8FC] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-lg shadow-slate-900/5">
          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Reserved Space for Actual Representative Photograph */}
            <div className="flex flex-col items-center justify-center bg-gradient-to-br from-[#071D3B] via-[#0B2D5C] to-[#0866C6] p-8 text-center text-white md:col-span-5 md:p-10">
              <div className="relative flex h-44 w-44 flex-col items-center justify-center rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xs shadow-inner">
                <span className="font-heading text-4xl font-extrabold tracking-tight text-white">
                  LRA
                </span>
                <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#F59E42] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#071D3B]">
                  <UserCheck className="h-3 w-3" aria-hidden="true" />
                  Representative
                </span>
              </div>
              <p className="mt-5 text-xs leading-relaxed text-slate-200 max-w-xs">
                Dedicated space reserved for the business representative&apos;s
                official photograph.
              </p>
            </div>

            {/* Representative Details */}
            <div className="flex flex-col justify-center p-8 sm:p-10 md:col-span-7">
              <span className="inline-block w-fit rounded-full bg-[#0866C6]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0866C6]">
                Direct Point of Contact
              </span>
              <h2 className="mt-4 font-heading text-2xl font-extrabold tracking-tight text-[#071D3B] sm:text-3xl">
                Meet Our Business Representative
              </h2>

              <div className="mt-6 rounded-2xl border border-slate-100 bg-[#F4F8FC] p-5">
                <p className="font-heading text-xl font-bold text-[#071D3B]">
                  {SITE_CONFIG.contactPerson}
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[#0866C6]">
                  {SITE_CONFIG.designation}
                </p>
                <p className="mt-1 text-xs font-medium text-slate-600">
                  {SITE_CONFIG.businessName}
                </p>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base">
                Connect directly to discuss your property&apos;s housekeeping,
                security, gardening, apartment maintenance, property upkeep, pest
                control, carpet shampooing or deep cleaning requirements in
                Whitefield and across Bengaluru.
              </p>

              <div className="mt-6 space-y-2 text-sm text-slate-600">
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[#0866C6]" aria-hidden="true" />
                  <a
                    href={SITE_CONFIG.emailHref}
                    className="font-medium text-[#142033] hover:text-[#0866C6]"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E42]"
                    aria-hidden="true"
                  />
                  <span>{SITE_CONFIG.addressShort}</span>
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0866C6] px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#071D3B]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call {SITE_CONFIG.phoneDisplay}</span>
                </a>
                <a
                  href={SITE_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#15803D]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
