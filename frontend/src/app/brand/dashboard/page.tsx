import type { Metadata } from "next";
export const metadata: Metadata = { title: "Brand \u00b7 Dashboard", robots: { index: false, follow: false } };
import { DashboardScreen } from "@/features/dashboard/screen";
export default function Page(){return <DashboardScreen role="brand"/>;}
