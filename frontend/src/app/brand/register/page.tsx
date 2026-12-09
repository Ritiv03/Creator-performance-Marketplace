import type { Metadata } from "next";
export const metadata: Metadata = { title: "Brand \u00b7 Register", robots: { index: false, follow: false } };
import { AuthScreen } from "@/features/auth/screens";
export default function Page(){return <AuthScreen mode="register" role="brand"/>;}
