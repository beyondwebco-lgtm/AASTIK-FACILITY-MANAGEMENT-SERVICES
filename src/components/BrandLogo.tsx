import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  variant?: "light" | "dark";
  showSubtitle?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = "dark",
  showSubtitle = true,
  className = "",
}: BrandLogoProps) {
  const titleColor = variant === "light" ? "text-white" : "text-[#071D3B]";
  const subtitleColor = variant === "light" ? "text-slate-300" : "text-slate-600";

  return (
    <Link
      href="/"
      className={`inline-flex min-w-0 items-center gap-2.5 sm:gap-3 group focus-visible:outline-none ${className}`}
      aria-label="Aastik Facility Management Services - Home"
    >
      <div
        className={`relative flex h-9 w-12 sm:h-11 sm:w-15 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 ease-out group-hover:scale-[1.03] ${
          variant === "light"
            ? "bg-white/95 px-1.5 py-1 shadow-sm ring-1 ring-white/20"
            : ""
        }`}
      >
        <Image
          src="/images/ask-logo.webp"
          alt="ASK - Aastik Facility Management Services logo"
          width={64}
          height={45}
          priority
          className="h-full w-full object-contain"
        />
      </div>

      <div className="flex min-w-0 flex-col leading-tight">
        <span
          className={`font-heading text-sm sm:text-base font-extrabold tracking-tight ${titleColor}`}
        >
          AASTIK
        </span>
        {showSubtitle && (
          <span
            className={`truncate text-[9px] sm:text-[11px] font-semibold uppercase tracking-[0.09em] sm:tracking-[0.14em] ${subtitleColor}`}
          >
            Facility Management Services
          </span>
        )}
      </div>
    </Link>
  );
}
