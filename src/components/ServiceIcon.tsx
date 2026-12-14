import {
  Sparkles,
  ShieldCheck,
  Trees,
  Building,
  ClipboardCheck,
  BugOff,
  SprayCan,
  Home,
} from "lucide-react";
import type { ServiceIconName } from "@/data/services";

interface ServiceIconProps {
  name: ServiceIconName;
  className?: string;
}

export function ServiceIcon({ name, className = "h-5 w-5" }: ServiceIconProps) {
  switch (name) {
    case "sparkles":
      return <Sparkles className={className} aria-hidden="true" />;
    case "shieldCheck":
      return <ShieldCheck className={className} aria-hidden="true" />;
    case "trees":
      return <Trees className={className} aria-hidden="true" />;
    case "building":
      return <Building className={className} aria-hidden="true" />;
    case "clipboardCheck":
      return <ClipboardCheck className={className} aria-hidden="true" />;
    case "bugOff":
      return <BugOff className={className} aria-hidden="true" />;
    case "sprayCan":
      return <SprayCan className={className} aria-hidden="true" />;
    case "home":
      return <Home className={className} aria-hidden="true" />;
  }
}
