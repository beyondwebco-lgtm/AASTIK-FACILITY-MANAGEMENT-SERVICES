import { Breadcrumbs, type BreadcrumbItem } from "./Breadcrumbs";

interface PageBannerProps {
  title: string;
  subtitle: string;
  eyebrow?: string;
  breadcrumbs: BreadcrumbItem[];
}

export function PageBanner({
  title,
  subtitle,
  eyebrow,
  breadcrumbs,
}: PageBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[#071D3B] py-14 text-white sm:py-18 lg:py-20">
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(21,156,228,0.22),transparent_55%)]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(245,158,66,0.12),transparent_50%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbs} />
        {eyebrow && (
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F59E42]">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-2 max-w-3xl font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
