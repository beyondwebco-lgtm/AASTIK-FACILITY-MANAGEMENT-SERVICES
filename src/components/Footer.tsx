"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, ArrowUp, MessageCircle } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#071D3B] text-slate-300 pb-24 sm:pb-0">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1 — Brand logo and company description */}
          <div className="space-y-5">
            <BrandLogo variant="light" />
            <p className="text-sm leading-relaxed text-slate-300">
              {SITE_CONFIG.businessName} is a Whitefield, Bengaluru-based facility
              management company providing housekeeping, security, gardening,
              apartment maintenance, property management, pest control, carpet
              shampooing and deep cleaning solutions for residential and
              commercial spaces.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0866C6]"
              >
                <Phone className="h-3.5 w-3.5 text-[#F59E42]" aria-hidden="true" />
                <span>Call Us</span>
              </a>
              <a
                href={SITE_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#16A34A] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#15803D]"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Column 2 — Quick navigation links */}
          <div>
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="transition-colors hover:text-[#F59E42]"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-[#F59E42]"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="transition-colors hover:text-[#F59E42]"
                >
                  All Services
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="transition-colors hover:text-[#F59E42]"
                >
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-[#F59E42]"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="transition-colors hover:text-[#F59E42]"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-and-conditions"
                  className="transition-colors hover:text-[#F59E42]"
                >
                  Terms and Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 — Facility management services */}
          <div>
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Our Services
            </h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="transition-colors hover:text-[#F59E42]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact information */}
          <div>
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Contact Information
            </h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <p className="font-semibold text-white">
                  {SITE_CONFIG.contactPerson}
                </p>
                <p className="text-xs text-slate-400">
                  {SITE_CONFIG.designation}
                </p>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-start gap-2.5 text-slate-200 transition-colors hover:text-[#F59E42]"
                >
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E42]"
                    aria-hidden="true"
                  />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.emailHref}
                  className="inline-flex items-start gap-2.5 break-all text-slate-200 transition-colors hover:text-[#159CE4]"
                >
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#159CE4]"
                    aria-hidden="true"
                  />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-slate-300">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E42]"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#F59E42]">
                    Primary Location (Bengaluru)
                  </p>
                  <p className="leading-relaxed">{SITE_CONFIG.addressFull}</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5 text-slate-300">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#159CE4]"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#159CE4]">
                    Additional Location (Chittoor)
                  </p>
                  <p className="leading-relaxed">
                    {SITE_CONFIG.additionalAddressFull}
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-5">
            <p>
              &copy; {currentYear} {SITE_CONFIG.businessName}. All rights
              reserved.
            </p>
            <div className="flex items-center gap-4">
              <Link
                href="/privacy-policy"
                className="transition-colors hover:text-white"
              >
                Privacy Policy
              </Link>
              <span aria-hidden="true" className="text-slate-600">
                |
              </span>
              <Link
                href="/terms-and-conditions"
                className="transition-colors hover:text-white"
              >
                Terms &amp; Conditions
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end">
            <p className="text-slate-300">
              Website Designed &amp; Developed by{" "}
              <span className="font-semibold text-white">
                {SITE_CONFIG.designedBy}
              </span>
            </p>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#0866C6]"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
