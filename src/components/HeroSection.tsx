"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Phone, Building2, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

const HERO_SLIDES = [
  {
    src: "/images/hero-commercial.webp",
    alt: "Facility management professionals maintaining a modern commercial property lobby in Bengaluru",
  },
  {
    src: "/images/hero-residential.webp",
    alt: "Uniformed staff maintaining clean walkways and landscaping at a residential apartment community in Whitefield, Bengaluru",
  },
];

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [prefersReduced]);

  return (
    <section className="relative overflow-hidden bg-[#071D3B] text-white">
      {/* Background Image Slideshow with Dark Navy Overlay */}
      <div className="absolute inset-0">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeSlide;
          return (
            <div
              key={slide.src}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
              aria-hidden={!isActive}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={index === 0}
                sizes="100vw"
                className={`object-cover object-center ${
                  !prefersReduced && isActive ? "scale-[1.03] transition-transform duration-[6500ms] ease-out" : ""
                }`}
              />
            </div>
          );
        })}
        {/* Subtle dark navy gradient overlay for crisp text readability */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#071D3B]/95 via-[#071D3B]/84 to-[#071D3B]/55"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#071D3B]/80 via-transparent to-[#071D3B]/35"
          aria-hidden="true"
        />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-22 lg:px-8 lg:py-28 xl:py-32">
        <div className="max-w-3xl">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 backdrop-blur-xs sm:px-4"
          >
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#F59E42]" aria-hidden="true" />
            <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#F59E42] sm:text-xs sm:tracking-[0.16em]">
              PROFESSIONAL FACILITY MANAGEMENT SOLUTIONS
            </span>
          </motion.div>

          <motion.h1
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 sm:mt-6 font-heading text-[1.85rem] font-extrabold leading-[1.14] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]"
          >
            Creating Cleaner, Safer &amp; Better-Managed Spaces.
          </motion.h1>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg"
          >
            Comprehensive facility management solutions for residential
            apartments, commercial properties and workplaces in Bengaluru. From
            professional housekeeping to security and property maintenance, we
            help keep your spaces clean, organised and well-maintained.
          </motion.p>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <Link
              href="#quote-form"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F59E42] px-7 py-3.5 text-sm font-bold text-[#071D3B] shadow-lg shadow-black/20 transition-all duration-200 hover:bg-[#e58d30] hover:-translate-y-0.5 sm:text-base"
            >
              <span>Get a Free Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-all duration-200 hover:bg-white/20 hover:-translate-y-0.5 sm:text-base"
            >
              <span>Explore Our Services</span>
            </Link>
          </motion.div>

          {/* Subtle Location & Contact Strip */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.32 }}
            className="mt-12 grid grid-cols-1 gap-3 border-t border-white/15 pt-7 text-xs text-slate-200 sm:grid-cols-3 sm:gap-5 sm:text-sm"
          >
            <div className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 shrink-0 text-[#F59E42]" aria-hidden="true" />
              <span>Whitefield, Bengaluru</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Building2 className="h-4 w-4 shrink-0 text-[#159CE4]" aria-hidden="true" />
              <span>Residential &amp; Commercial</span>
            </div>
            <a
              href={SITE_CONFIG.phoneHref}
              className="flex items-center gap-2.5 font-medium text-white transition-colors hover:text-[#F59E42]"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#F59E42]" aria-hidden="true" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>
          </motion.div>
        </div>

        {/* Slide Indicators */}
        <div
          className="mt-6 flex items-center gap-1.5 lg:absolute lg:bottom-8 lg:right-8 lg:mt-0"
          role="tablist"
          aria-label="Hero showcase slides"
        >
          {HERO_SLIDES.map((slide, index) => (
            <button
              key={slide.src}
              type="button"
              role="tab"
              aria-selected={activeSlide === index}
              aria-label={`View slide ${index + 1}`}
              onClick={() => setActiveSlide(index)}
              className="flex h-9 items-center px-1 focus-visible:outline-none"
            >
              <span
                className={`block h-2 rounded-full transition-all duration-300 ${
                  activeSlide === index
                    ? "w-8 bg-[#F59E42]"
                    : "w-2.5 bg-white/40 hover:bg-white/70"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
