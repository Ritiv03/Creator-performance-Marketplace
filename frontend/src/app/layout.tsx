import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-geist'});

export const metadata: Metadata = { title: { default: siteConfig.title, template: "%s | CreatorHub" }, description: siteConfig.description, openGraph: { type: "website", siteName: siteConfig.name, title: siteConfig.title, description: siteConfig.description } };
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en" data-scroll-behavior="smooth" className={cn("font-sans", geist.variable)}><body>{children}</body></html>;
}
