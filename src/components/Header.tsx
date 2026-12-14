"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { ServiceIcon } from "./ServiceIcon";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";

export function Header() {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setMobileMenuOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const handleMouseEnter = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setServicesOpen(true);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setServicesOpen(false);
    }, 140);
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const quoteHref = pathname === "/" ? "/#quote-form" : "/contact#quote-form";

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-shadow duration-300 ${
        scrolled
          ? "shadow-[0_10px_30px_-12px_rgba(7,29,59,0.16)]"
          : "border-b border-slate-200/80"
      }`}
    >
      {/* Slim Top Information Bar */}
      <div className="bg-[#071D3B] text-slate-200">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-white transition-colors hover:text-[#F59E42]"
            >
              <Phone className="h-3.5 w-3.5 text-[#F59E42]" aria-hidden="true" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>
            <a
              href={SITE_CONFIG.emailHref}
              className="hidden sm:inline-flex items-center gap-1.5 text-slate-200 transition-colors hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-[#159CE4]" aria-hidden="true" />
              <span>{SITE_CONFIG.email}</span>
            </a>
          </div>
          <div className="inline-flex items-center gap-1.5 text-slate-200">
            <MapPin className="h-3.5 w-3.5 text-[#F59E42]" aria-hidden="true" />
            <span>{SITE_CONFIG.locationShort}</span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 sm:h-18 max-w-7xl items-center justify-between gap-2 sm:gap-4 px-3.5 sm:px-6 lg:px-8">
          <BrandLogo variant="dark" className="max-w-[calc(100%-3.25rem)] lg:max-w-none" />

          {/* Desktop Single-Line Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-0.5 xl:gap-2"
          >
            <Link
              href="/"
              className={`whitespace-nowrap rounded-lg px-2.5 xl:px-3.5 py-2 text-sm font-semibold transition-all duration-200 ${
                isActive("/")
                  ? "text-[#0866C6] bg-[#F4F8FC]"
                  : "text-[#142033] hover:text-[#0866C6] hover:bg-slate-50"
              }`}
            >
              Home
            </Link>
            <Link
              href="/about"
              className={`whitespace-nowrap rounded-lg px-2.5 xl:px-3.5 py-2 text-sm font-semibold transition-all duration-200 ${
                isActive("/about")
                  ? "text-[#0866C6] bg-[#F4F8FC]"
                  : "text-[#142033] hover:text-[#0866C6] hover:bg-slate-50"
              }`}
            >
              About Us
            </Link>

            {/* Services Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onClick={() => setServicesOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-2.5 xl:px-3.5 py-2 text-sm font-semibold transition-all duration-200 ${
                  isActive("/services")
                    ? "text-[#0866C6] bg-[#F4F8FC]"
                    : "text-[#142033] hover:text-[#0866C6] hover:bg-slate-50"
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    servicesOpen ? "rotate-180 text-[#0866C6]" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="absolute left-1/2 top-full mt-2 w-[540px] -translate-x-1/2 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xl shadow-slate-900/10"
                  >
                    <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2.5 px-2">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-[#0866C6]">
                          Facility Management Services
                        </p>
                        <p className="text-xs text-slate-500">
                          Residential &amp; commercial solutions in Bengaluru
                        </p>
                      </div>
                      <Link
                        href="/services"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0866C6] hover:text-[#071D3B]"
                      >
                        All Services
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {SERVICES.map((service) => (
                        <Link
                          key={service.slug}
                          href={`/services/${service.slug}`}
                          className={`group flex items-start gap-3 rounded-xl p-2.5 transition-colors ${
                            pathname === `/services/${service.slug}`
                              ? "bg-[#F4F8FC] text-[#0866C6]"
                              : "hover:bg-[#F4F8FC]"
                          }`}
                        >
                          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0866C6]/10 text-[#0866C6] transition-colors group-hover:bg-[#0866C6] group-hover:text-white">
                            <ServiceIcon name={service.icon} className="h-4 w-4" />
                          </span>
                          <span className="text-xs font-semibold leading-snug text-[#142033] group-hover:text-[#0866C6]">
                            {service.navTitle}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/gallery"
              className={`whitespace-nowrap rounded-lg px-2.5 xl:px-3.5 py-2 text-sm font-semibold transition-all duration-200 ${
                isActive("/gallery")
                  ? "text-[#0866C6] bg-[#F4F8FC]"
                  : "text-[#142033] hover:text-[#0866C6] hover:bg-slate-50"
              }`}
            >
              Gallery
            </Link>
            <Link
              href="/contact"
              className={`whitespace-nowrap rounded-lg px-2.5 xl:px-3.5 py-2 text-sm font-semibold transition-all duration-200 ${
                isActive("/contact")
                  ? "text-[#0866C6] bg-[#F4F8FC]"
                  : "text-[#142033] hover:text-[#0866C6] hover:bg-slate-50"
              }`}
            >
              Contact Us
            </Link>
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex shrink-0 items-center gap-3">
            <Link
              href={quoteHref}
              className="hidden lg:inline-flex whitespace-nowrap items-center gap-2 rounded-xl bg-[#F59E42] px-4 xl:px-5 py-2.5 text-sm font-bold text-[#071D3B] shadow-sm transition-all duration-200 hover:bg-[#e58d30] hover:shadow-md active:scale-[0.98]"
            >
              <span>Get a Free Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-[#071D3B] transition-colors hover:bg-slate-50 lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Slide-In Navigation Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-50 bg-[#071D3B]/55 backdrop-blur-xs lg:hidden"
              aria-hidden="true"
            />

            <motion.aside
              id="mobile-navigation-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 32, mass: 0.9 }}
              className="fixed inset-y-0 right-0 z-50 flex w-[min(88vw,384px)] flex-col bg-white shadow-2xl lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <BrandLogo variant="dark" showSubtitle={false} />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-[#071D3B] hover:bg-slate-50"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-5">
                <nav className="flex flex-col space-y-1.5" aria-label="Mobile links">
                  <Link
                    href="/"
                    className={`rounded-xl px-4 py-3 text-base font-semibold ${
                      isActive("/")
                        ? "bg-[#F4F8FC] text-[#0866C6]"
                        : "text-[#142033] hover:bg-slate-50"
                    }`}
                  >
                    Home
                  </Link>
                  <Link
                    href="/about"
                    className={`rounded-xl px-4 py-3 text-base font-semibold ${
                      isActive("/about")
                        ? "bg-[#F4F8FC] text-[#0866C6]"
                        : "text-[#142033] hover:bg-slate-50"
                    }`}
                  >
                    About Us
                  </Link>

                  <div className="rounded-xl border border-slate-100 bg-slate-50/60">
                    <button
                      type="button"
                      onClick={() => setMobileServicesOpen((prev) => !prev)}
                      aria-expanded={mobileServicesOpen}
                      className="flex w-full items-center justify-between px-4 py-3 text-base font-semibold text-[#142033]"
                    >
                      <span>Services</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          mobileServicesOpen ? "rotate-180 text-[#0866C6]" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {mobileServicesOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden border-t border-slate-200/70"
                        >
                          <div className="flex flex-col space-y-1 p-2">
                            <Link
                              href="/services"
                              className="rounded-lg px-3 py-2 text-sm font-semibold text-[#0866C6] hover:bg-white"
                            >
                              View All Services
                            </Link>
                            {SERVICES.map((service) => (
                              <Link
                                key={service.slug}
                                href={`/services/${service.slug}`}
                                className={`rounded-lg px-3 py-2 text-sm font-medium ${
                                  pathname === `/services/${service.slug}`
                                    ? "bg-white text-[#0866C6] font-semibold"
                                    : "text-slate-700 hover:bg-white"
                                }`}
                              >
                                {service.title}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <Link
                    href="/gallery"
                    className={`rounded-xl px-4 py-3 text-base font-semibold ${
                      isActive("/gallery")
                        ? "bg-[#F4F8FC] text-[#0866C6]"
                        : "text-[#142033] hover:bg-slate-50"
                    }`}
                  >
                    Gallery
                  </Link>
                  <Link
                    href="/contact"
                    className={`rounded-xl px-4 py-3 text-base font-semibold ${
                      isActive("/contact")
                        ? "bg-[#F4F8FC] text-[#0866C6]"
                        : "text-[#142033] hover:bg-slate-50"
                    }`}
                  >
                    Contact Us
                  </Link>
                </nav>

                <div className="mt-6 space-y-3 border-t border-slate-100 pt-5">
                  <Link
                    href={quoteHref}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#F59E42] px-5 py-3 text-sm font-bold text-[#071D3B] shadow-sm"
                  >
                    <span>Get a Free Quote</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>

                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="flex items-center justify-center gap-1.5 rounded-xl border border-[#0866C6]/25 bg-[#F4F8FC] px-3 py-2.5 text-xs font-semibold text-[#0866C6]"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Call Now</span>
                    </a>
                    <a
                      href={SITE_CONFIG.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1.5 rounded-xl bg-[#16A34A] px-3 py-2.5 text-xs font-semibold text-white"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>

                <div className="mt-6 rounded-xl bg-[#F4F8FC] p-4 text-xs text-slate-600 space-y-2">
                  <p className="font-semibold text-[#071D3B]">
                    {SITE_CONFIG.businessName}
                  </p>
                  <p>{SITE_CONFIG.addressShort}</p>
                  <a
                    href={SITE_CONFIG.emailHref}
                    className="block font-medium text-[#0866C6]"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
