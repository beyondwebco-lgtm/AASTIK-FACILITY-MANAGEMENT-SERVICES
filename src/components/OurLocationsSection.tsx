import { BUSINESS_LOCATIONS } from "@/data/site";
import { Reveal } from "./MotionPrimitives";
import { LocationCard } from "./LocationCard";

export function OurLocationsSection() {
  return (
    <section
      id="locations"
      className="bg-[#F4F8FC] py-20 lg:py-24 border-t border-slate-200/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-[#0866C6]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0866C6]">
            Business Locations
          </span>
          <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#071D3B] sm:text-4xl">
            Our Locations
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Connect with Aastik Facility Management Services at our Bengaluru
            and Andhra Pradesh locations.
          </p>
        </Reveal>

        <div className="mt-12 sm:mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {BUSINESS_LOCATIONS.map((location, index) => (
            <Reveal key={location.id} delay={index * 0.08} className="flex">
              <div className="w-full">
                <LocationCard location={location} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
