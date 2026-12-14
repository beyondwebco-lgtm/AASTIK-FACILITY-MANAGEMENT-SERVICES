import Image from "next/image";
import { Phone, MessageCircle, Mail, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { Reveal } from "./MotionPrimitives";

export function RepresentativeSection() {
  return (
    <section className="bg-[#F4F8FC] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-lg shadow-slate-900/5">
          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Representative Portrait */}
            <div className="relative bg-gradient-to-br from-[#071D3B] via-[#0B2D5C] to-[#0866C6] md:col-span-5">
              <div className="relative aspect-[3/4] w-full md:h-full md:aspect-auto md:min-h-[430px]">
                <Image
                  src="/images/representative-ramesh.webp"
                  alt={`${SITE_CONFIG.contactPerson} — ${SITE_CONFIG.designation}, ${SITE_CONFIG.businessName}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 420px"
                  className="object-cover object-top"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#071D3B]/90 via-[#071D3B]/45 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-5 bottom-5 flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#071D3B]/75 px-4 py-3 text-white backdrop-blur-sm">
                  <div>
                    <p className="font-heading text-sm font-bold text-white">
                      {SITE_CONFIG.contactPerson}
                    </p>
                    <p className="text-xs font-medium text-[#F59E42]">
                      {SITE_CONFIG.designation}
                    </p>
                  </div>
                  <span className="inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-[#16A34A] ring-2 ring-white/80" aria-hidden="true" />
                </div>
              </div>
            </div>

            {/* Representative Details */}
            <div className="flex flex-col justify-center p-6 sm:p-10 md:col-span-7">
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

              <div className="mt-6 space-y-2.5 text-sm text-slate-600">
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#0866C6]" aria-hidden="true" />
                  <a
                    href={SITE_CONFIG.emailHref}
                    className="break-all font-medium text-[#142033] hover:text-[#0866C6]"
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
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#0866C6] px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#071D3B]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call {SITE_CONFIG.phoneDisplay}</span>
                </a>
                <a
                  href={SITE_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#15803D]"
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
