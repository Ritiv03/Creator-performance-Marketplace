import type { Metadata } from "next";
export const metadata: Metadata = { title: "Reset Password", robots: { index: false, follow: false } };
import { AuthScreen } from "@/features/auth/screens";
export default function Page(){return <AuthScreen mode="reset"/>;}
