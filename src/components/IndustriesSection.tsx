import Image from "next/image";
import { INDUSTRY_SEGMENTS } from "@/data/site";
import { Reveal, StaggerGrid, StaggerItem } from "./MotionPrimitives";

export function IndustriesSection() {
  return (
    <section className="bg-[#071D3B] py-20 text-white lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#F59E42]">
            Properties &amp; Sectors
          </span>
          <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Industries &amp; Spaces We Serve
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            Tailored facility management capabilities structured for
            residential communities, workplaces, retail outlets and property
            owners across Bengaluru.
          </p>
        </Reveal>

        <StaggerGrid className="mt-12 sm:mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-6 xl:grid-cols-4">
          {INDUSTRY_SEGMENTS.map((segment) => (
            <StaggerItem key={segment.title} className="flex">
              <div className="group relative flex w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition-all duration-300 hover:-translate-y-1 hover:border-[#159CE4]/50 hover:bg-white/10">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={segment.image}
                    alt={segment.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#071D3B] via-[#071D3B]/35 to-transparent"
                    aria-hidden="true"
                  />
                  <h3 className="absolute bottom-3 left-4 right-4 font-heading text-lg font-bold text-white">
                    {segment.title}
                  </h3>
                </div>
                <div className="p-4 pt-3">
                  <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
                    {segment.description}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
