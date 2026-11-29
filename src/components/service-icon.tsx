import { BarChart3, ClipboardList, GraduationCap, Leaf, type LucideIcon } from "lucide-react";
import type { Service } from "@/lib/content";

const icons: Record<Service["icon"], LucideIcon> = {
  evidence: BarChart3,
  programme: ClipboardList,
  capital: GraduationCap,
  csr: Leaf,
};

export function ServiceIcon({ name, className }: { name: Service["icon"]; className?: string }) {
  const Icon = icons[name];
  return <Icon className={className} aria-hidden="true" />;
}
