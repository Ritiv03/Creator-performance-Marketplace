import Link from "next/link";
import type { ReactNode } from "react";
const variants = {
  primary: "bg-primary text-primary-foreground hover:bg-primary/90",
  secondary: "border border-input hover:bg-secondary",
  accent: "bg-brand-orange text-neutral-900 hover:bg-brand-orange/90",
};
export function ActionLink({ href, children, variant = "primary", compact = false }: { href: string; children: ReactNode; variant?: keyof typeof variants; compact?: boolean }) {
  return <Link href={href} className={`marketing-action inline-flex min-h-11 max-w-full text-center items-center justify-center rounded-lg font-semibold ${compact ? "px-5 py-2.5 text-sm" : "px-8 py-4"} ${variants[variant]}`}>{children}</Link>;
}
