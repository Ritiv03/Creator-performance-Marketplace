import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Container } from "@/components/layout/container";
import { ActionLink } from "@/components/shared/action-link";
import { Eyebrow } from "@/components/marketing/eyebrow";
import { SectionHeading } from "@/components/marketing/section-heading";
import { FeatureCard } from "@/components/marketing/feature-card";
import { ProcessCard } from "@/components/marketing/process-card";
import { routes } from "@/constants/routes";

export const metadata: Metadata = { title: "For Creators", description: "Explore a marketplace designed to connect your content with performance-based opportunities." };
const benefits = [{"title": "Understand the opportunity", "description": "Review campaign terms and reward criteria before accepting."}, {"title": "Create with clarity", "description": "Publish content that meets agreed campaign requirements."}, {"title": "Earn from eligible results", "description": "Rewards will depend on verified performance and campaign terms."}];
const steps = ["Explore campaign opportunities", "Review and accept terms", "Create and publish content", "Submit evidence and await verification and settlement"];
const questions = [["Are earnings guaranteed?", "No. Rewards depend on eligible verified results and campaign terms."], ["Can I join a live campaign today?", "Not yet. Registration and campaign experiences are currently in development."]];
export default function AudiencePage() {
 return <div className="min-h-screen bg-background text-foreground"><SiteHeader/><main id="main-content">
 <Container className="marketing-hero grid min-w-0 items-center gap-8 py-16 lg:grid-cols-2 lg:py-24"><div><Eyebrow>For creators</Eyebrow><h1 className="text-[clamp(2rem,6vw,2.25rem)] font-bold tracking-tight sm:text-6xl">Make your creativity count.</h1><p className="mt-6 text-lg text-muted-foreground">Explore a marketplace designed to connect your content with performance-based opportunities.</p><div className="mt-8 flex flex-col gap-3 sm:flex-row"><ActionLink href={routes.creatorRegister}>Register as a creator</ActionLink><ActionLink href="#workflow" variant="secondary">How it works</ActionLink></div><p className="mt-4 text-sm text-muted-foreground">Currently in development · Registration preview</p></div><div className="rounded-3xl bg-brand-orange text-neutral-900 p-8 sm:p-12"><p className="text-sm font-semibold uppercase tracking-widest">Performance meets creativity</p><svg aria-hidden="true" viewBox="0 0 240 120" className="my-8 w-full" fill="none"><rect x="8" y="8" width="224" height="104" rx="20" stroke="currentColor" opacity=".5"/><path d="M28 90L76 65L110 78L158 35L210 20" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/><circle cx="210" cy="20" r="8" fill="currentColor"/></svg><p className="text-3xl font-bold">Create. Earn. Grow.</p></div></Container>
 <section className="bg-card py-16"><Container><SectionHeading title="Built for creators"/><div className="grid gap-4 md:grid-cols-3">{benefits.map(item=><FeatureCard key={item.title} {...item}/>)}</div></Container></section>
 <section id="workflow"><Container className="py-16"><SectionHeading title="How it will work" description="Our planned marketplace workflow."/><ol className="grid gap-4 sm:grid-cols-2">{steps.map((step,i)=><ProcessCard key={step} step={i+1} title={step}/>)}</ol></Container></section>
 <section className="bg-card py-16"><Container><SectionHeading title="Frequently asked questions"/><div className="divide-y divide-border">{questions.map(([q,a])=><details key={q} className="py-5"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-3 text-muted-foreground">{a}</p></details>)}</div></Container></section>
 <Container className="py-16"><section className="rounded-3xl bg-secondary p-8 text-secondary-foreground sm:p-12"><h2 className="text-3xl font-bold">Explore your next step.</h2><div className="mt-6 flex flex-col gap-3 sm:flex-row"><ActionLink href={routes.creatorRegister}>Register as a creator</ActionLink><ActionLink href={routes.brands} variant="secondary">For brands</ActionLink></div></section></Container>
 </main><SiteFooter/></div>;
}
