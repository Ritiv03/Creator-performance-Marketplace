import type { Metadata } from "next";
export const metadata: Metadata = { title: "Forgot Password", robots: { index: false, follow: false } };
import { AuthScreen } from "@/features/auth/screens";
export default function Page(){return <AuthScreen mode="forgot"/>;}
