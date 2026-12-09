import type { Metadata } from "next";
export const metadata: Metadata = { title: "Brand \u00b7 Onboarding", robots: { index: false, follow: false } };
import { AccountScreen } from "@/features/auth/screens";
export default function Page(){return <AccountScreen role="brand" onboarding/>;}
