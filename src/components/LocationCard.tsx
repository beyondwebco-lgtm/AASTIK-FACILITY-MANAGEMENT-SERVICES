import {
  MapPin,
  Navigation,
  Phone,
  MessageCircle,
  Mail,
  User,
  ExternalLink,
} from "lucide-react";
import { SITE_CONFIG, type BusinessLocation } from "@/data/site";

interface LocationCardProps {
  location: BusinessLocation;
}

export function LocationCard({ location }: LocationCardProps) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-lg shadow-slate-900/5 transition-shadow duration-300 hover:shadow-xl">
      {/* Card Header & Address */}
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl shadow-xs ${
                location.isPrimary
                  ? "bg-[#071D3B] text-[#F59E42]"
                  : "bg-[#0866C6] text-white"
              }`}
            >
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                {location.label}
              </p>
              <h3 className="font-heading text-xl font-extrabold text-[#071D3B] sm:text-2xl">
                {location.cityState}
              </h3>
            </div>
          </div>

          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${
              location.isPrimary
                ? "bg-[#F59E42]/20 text-[#071D3B] ring-1 ring-[#F59E42]/40"
                : "bg-[#0866C6]/10 text-[#0866C6] ring-1 ring-[#0866C6]/20"
            }`}
          >
            {location.badge}
          </span>
        </div>

        <div className="mt-5 rounded-2xl border border-slate-100 bg-[#F4F8FC] p-4 sm:p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0866C6]">
            Address
          </p>
          <p className="mt-1.5 text-sm leading-relaxed font-medium text-[#142033] sm:text-base">
            {location.address}
          </p>
        </div>

        {/* Contact Details Retained */}
        <div className="mt-5 grid grid-cols-1 gap-2.5 text-sm text-slate-600 sm:grid-cols-2">
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 shrink-0 text-[#0866C6]" aria-hidden="true" />
            <span className="font-medium text-[#142033]">
              {SITE_CONFIG.contactPerson}
            </span>
          </div>
          <a
            href={SITE_CONFIG.phoneHref}
            className="flex items-center gap-2 font-medium text-[#142033] transition-colors hover:text-[#0866C6]"
          >
            <Phone className="h-4 w-4 shrink-0 text-[#0866C6]" aria-hidden="true" />
            <span>{SITE_CONFIG.phoneDisplay}</span>
          </a>
          <a
            href={SITE_CONFIG.emailHref}
            className="flex items-center gap-2 break-all text-[#142033] transition-colors hover:text-[#0866C6] sm:col-span-2"
          >
            <Mail className="h-4 w-4 shrink-0 text-[#159CE4]" aria-hidden="true" />
            <span>{SITE_CONFIG.email}</span>
          </a>
        </div>

        {/* Interactive Google Maps Embed */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-100 shadow-sm">
          <iframe
            src={location.mapsEmbedUrl}
            title={`${SITE_CONFIG.businessName} — ${location.cityState} Google Map`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="block h-[260px] w-full border-0 sm:h-[300px]"
          />
        </div>

        {/* Action Buttons */}
        <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          <a
            href={location.mapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#F59E42] px-4 py-2.5 text-sm font-bold text-[#071D3B] shadow-xs transition-colors hover:bg-[#e58d30]"
          >
            <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Get Directions</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>

          <a
            href={SITE_CONFIG.phoneHref}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#0866C6] px-4 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#071D3B]"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Call Now</span>
          </a>

          <a
            href={SITE_CONFIG.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#15803D]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </article>
  );
}
