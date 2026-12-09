import Link from "next/link";
import { routes } from "@/constants/routes";
export default function Page() {
  return <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center gap-6 px-6"><p className="text-primary">CreatorHub · Phase 2</p><h1 className="text-4xl font-bold">Creator registration</h1><p className="text-muted-foreground">This feature is planned for Phase 2. Accounts and authentication are not available yet.</p><Link href={routes.home} className="w-fit rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground">Back to homepage</Link></main>;
}
