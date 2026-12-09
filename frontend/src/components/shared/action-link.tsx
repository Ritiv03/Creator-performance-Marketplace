import Link from "next/link";
import type { ReactNode } from "react";
const variants = {
  primary: "bg-primary text-primary-foreground hover:bg-primary/90",
  secondary: "border border-input hover:bg-secondary",
  accent: "bg-brand-orange text-neutral-900 hover:bg-brand-orange/90",
};
export function ActionLink({ href, children, variant = "primary", compact = false }: { href: string; children: ReactNode; variant?: keyof typeof variants; compact?: boolean }) {
  return <Link href={href} className={`inline-flex items-center justify-center rounded-lg font-semibold transition-colors motion-reduce:transition-none ${compact ? "px-5 py-2.5 text-sm" : "px-8 py-4"} ${variants[variant]}`}>{children}</Link>;
}
