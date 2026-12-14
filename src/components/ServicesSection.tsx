import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { Reveal, StaggerGrid, StaggerItem } from "./MotionPrimitives";
import { ServiceIcon } from "./ServiceIcon";

interface ServicesSectionProps {
  showHeading?: boolean;
}

export function ServicesSection({ showHeading = true }: ServicesSectionProps) {
  return (
    <section id="services" className="bg-[#F4F8FC] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeading && (
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-[#0866C6]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0866C6]">
              Our Facility Services
            </span>
            <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#071D3B] sm:text-4xl">
              Comprehensive Solutions for Every Space
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              Discover professional facility management services designed to
              meet the needs of residential and commercial properties.
            </p>
          </Reveal>
        )}

        <StaggerGrid
          className={`${
            showHeading ? "mt-12 sm:mt-14" : ""
          } grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-6 xl:grid-cols-4 xl:gap-7`}
        >
          {SERVICES.map((service) => (
            <StaggerItem key={service.slug} className="flex">
              <article className="group flex w-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#159CE4]/40 hover:shadow-xl hover:shadow-slate-900/5">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#071D3B]/45 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-[#0866C6] shadow-md backdrop-blur-xs transition-colors duration-300 group-hover:bg-[#0866C6] group-hover:text-white">
                    <ServiceIcon name={service.icon} className="h-5 w-5" />
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5 xl:p-6">
                  <h3 className="font-heading text-lg font-bold leading-snug text-[#071D3B] transition-colors group-hover:text-[#0866C6]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                    {service.shortDescription}
                  </p>
                  <div className="mt-5 pt-3 border-t border-slate-100">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0866C6] transition-colors hover:text-[#F59E42]"
                    >
                      <span>Learn More</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
