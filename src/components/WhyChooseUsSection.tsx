import {
  Layers,
  SearchCheck,
  Users,
  Building2,
  MessageSquare,
  MapPin,
} from "lucide-react";
import { WHY_CHOOSE_US, type WhyChooseUsItem } from "@/data/site";
import { Reveal, StaggerGrid, StaggerItem } from "./MotionPrimitives";

function FeatureIcon({ icon }: { icon: WhyChooseUsItem["icon"] }) {
  const props = { className: "h-6 w-6", "aria-hidden": true as const };
  switch (icon) {
    case "layers":
      return <Layers {...props} />;
    case "searchCheck":
      return <SearchCheck {...props} />;
    case "users":
      return <Users {...props} />;
    case "building2":
      return <Building2 {...props} />;
    case "messageSquare":
      return <MessageSquare {...props} />;
    case "mapPin":
      return <MapPin {...props} />;
  }
}

export function WhyChooseUsSection() {
  return (
    <section className="corporate-grid-bg bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-[#0866C6]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0866C6]">
            Why Choose Us
          </span>
          <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#071D3B] sm:text-4xl">
            Professional Care. Comprehensive Solutions.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Focused on practical upkeep, attentive service delivery and clear
            communication for properties across Whitefield and Bengaluru.
          </p>
        </Reveal>

        <StaggerGrid className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_US.map((item) => (
            <StaggerItem key={item.title} className="flex">
              <div className="group flex w-full flex-col rounded-2xl border border-slate-200/90 bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#0866C6]/40 hover:shadow-lg hover:shadow-slate-900/5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F4F8FC] text-[#0866C6] ring-1 ring-[#0866C6]/15 transition-colors duration-300 group-hover:bg-[#0866C6] group-hover:text-white">
                  <FeatureIcon icon={item.icon} />
                </div>
                <h3 className="mt-5 font-heading text-lg font-bold text-[#071D3B]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
