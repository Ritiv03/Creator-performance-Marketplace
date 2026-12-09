import Link from "next/link";
import { BrandLogo } from "@/components/shared/brand-logo";
import { Container } from "@/components/layout/container";
import { marketingNavigation } from "@/config/navigation";
import { routes } from "@/constants/routes";

export function SiteFooter() {
  return <footer className="border-t border-border bg-card"><Container className="py-10"><div className="grid gap-8 sm:grid-cols-2"><div><BrandLogo/><p className="mt-4 max-w-sm text-sm text-muted-foreground">Performance meets creativity. CreatorHub is currently in development.</p></div><nav aria-label="Footer navigation" className="grid grid-cols-2 gap-3 text-sm">{marketingNavigation.map(item=><Link key={item.href} href={item.href} className="hover:text-primary">{item.label}</Link>)}<Link href={routes.login} className="hover:text-primary">Log in</Link></nav></div><p className="mt-8 border-t border-border pt-6 text-sm text-muted-foreground">© {new Date().getFullYear()} CreatorHub. All rights reserved.</p></Container></footer>;
}
