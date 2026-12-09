"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { BrandLogo } from "@/components/shared/brand-logo";
import { ActionLink } from "@/components/shared/action-link";
import { marketingNavigation } from "@/config/navigation";
import { routes } from "@/constants/routes";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header className="marketing-header border-b border-border bg-background text-foreground" onKeyDown={(event) => {
      if (event.key === "Escape" && open) { setOpen(false); toggle.current?.focus(); }
    }}>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-card focus:p-3">Skip to content</a>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-8">
        <BrandLogo onClick={() => setOpen(false)} />
        <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex">
          {marketingNavigation.map(item => <Link key={item.href} href={item.href} className="text-sm font-medium text-muted-foreground hover:text-primary">{item.label}</Link>)}
        </nav>
        <div className="hidden items-center gap-4 lg:flex">
          <Link href={routes.login} className="text-sm font-semibold hover:text-primary">Log in</Link>
          <ActionLink href={routes.brandRegister} compact>Get started</ActionLink>
        </div>
        <button ref={toggle} type="button" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen(value => !value)} className="flex size-11 items-center justify-center rounded-lg border border-border hover:bg-secondary lg:hidden">
          <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">{open ? <path d="M6 6l12 12M18 6L6 18"/> : <path d="M4 6h16M4 12h16M4 18h16"/>}</svg>
        </button>
      </div>
      <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!open} className="border-t border-border px-4 py-4 lg:hidden">
        <div className="flex flex-col gap-2">
          {marketingNavigation.map(item => <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 font-medium hover:bg-secondary">{item.label}</Link>)}
          <Link href={routes.login} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 font-medium hover:bg-secondary">Log in</Link>
          <Link href={routes.brandRegister} onClick={() => setOpen(false)} className="rounded-lg bg-primary px-4 py-3 text-center font-semibold text-primary-foreground">Get started</Link>
        </div>
      </nav>
    </header>
  );
}
