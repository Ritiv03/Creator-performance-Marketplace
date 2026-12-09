import Link from "next/link";
import { routes } from "@/constants/routes";
export function BrandLogo({ onClick }: { onClick?: () => void } = {}) {
  return <Link onClick={onClick} href={routes.home} aria-label="CreatorHub home" className="text-2xl font-bold tracking-tight">Creator<span className="text-primary">Hub</span></Link>;
}
