import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "./MotionPrimitives";

const SERVICE_HIGHLIGHTS = [
  "Housekeeping & Deep Cleaning",
  "Security Personnel Solutions",
  "Gardening & Landscaping",
  "Apartment & Property Support",
  "Pest Control & Carpet Shampooing",
  "Whitefield & Bengaluru Coverage",
];

export function AboutSection() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Team Photograph */}
          <Reveal className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-[#F4F8FC] shadow-lg shadow-slate-900/5">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/about-team.webp"
                  alt="Aastik Facility Management Services team in a modern Bengaluru commercial lobby"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-slate-100 bg-white px-6 py-4">
                <div>
                  <p className="font-heading text-sm font-bold text-[#071D3B]">
                    Aastik Facility Management Services
                  </p>
                  <p className="text-xs text-slate-600">
                    Whitefield, Bengaluru • Residential &amp; Commercial Support
                  </p>
                </div>
                <div className="flex h-10 w-14 shrink-0 items-center justify-center rounded-lg bg-white p-1 ring-1 ring-slate-200">
                  <Image
                    src="/images/ask-logo.webp"
                    alt="ASK Logo"
                    width={52}
                    height={36}
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          {/* About Content */}
          <Reveal delay={0.1} className="lg:col-span-6">
            <span className="inline-block rounded-full bg-[#0866C6]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0866C6]">
              About Us
            </span>
            <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#071D3B] sm:text-4xl">
              Your Partner in Professional Facility Management
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600">
              <p>
                Aastik Facility Management Services is a Bengaluru-based
                facility management business offering residential and commercial
                maintenance solutions.
              </p>
              <p>
                Based in Whitefield, we provide a comprehensive range of
                services, including housekeeping, security, gardening, apartment
                maintenance, property management, pest control, carpet
                shampooing and deep cleaning.
              </p>
              <p>
                Our approach focuses on maintaining clean, safe, organised and
                functional spaces through professional service delivery and
                attention to detail.
              </p>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {SERVICE_HIGHLIGHTS.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 text-sm font-medium text-[#142033]"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#159CE4]/15 text-[#0866C6]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-xl bg-[#071D3B] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:bg-[#0866C6]"
              >
                <span>Learn More About Us</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
