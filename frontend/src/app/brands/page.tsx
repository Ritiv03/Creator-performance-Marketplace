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

export const metadata: Metadata = { title: "For Brands", description: "Plan creator campaigns around clear objectives, budgets and eligible results." };
const benefits = [{"title": "Set clear terms", "description": "Define deliverables, eligibility and rewards before creators accept."}, {"title": "Track eligible performance", "description": "Review evidence-backed results against campaign terms."}, {"title": "Plan your budget", "description": "Pre-fund campaigns and reconcile settlement against verified results."}];
const steps = ["Define campaign terms", "Pre-fund the campaign", "Review creator participation and content", "Verify results and reconcile settlement"];
const questions = [["Can I launch today?", "Not yet. Campaign tools are currently in development."], ["How will budgets work?", "The planned workflow requires campaign funding before participation and settlement based on eligible results."]];
export default function AudiencePage() {
 return <div className="min-h-screen bg-background text-foreground"><SiteHeader/><main id="main-content">
 <Container className="marketing-hero grid min-w-0 items-center gap-8 py-16 lg:grid-cols-2 lg:py-24"><div><Eyebrow>For brands</Eyebrow><h1 className="text-[clamp(2rem,6vw,2.25rem)] font-bold tracking-tight sm:text-6xl">Make your marketing measurable.</h1><p className="mt-6 text-lg text-muted-foreground">Plan creator campaigns around clear objectives, budgets and eligible results.</p><div className="mt-8 flex flex-col gap-3 sm:flex-row"><ActionLink href={routes.brandRegister}>Register as a brand</ActionLink><ActionLink href="#workflow" variant="secondary">How it works</ActionLink></div><p className="mt-4 text-sm text-muted-foreground">Currently in development · Registration preview</p></div><div className="rounded-3xl bg-primary text-primary-foreground p-8 sm:p-12"><p className="text-sm font-semibold uppercase tracking-widest">Performance meets creativity</p><svg aria-hidden="true" viewBox="0 0 240 120" className="my-8 w-full" fill="none"><rect x="8" y="8" width="224" height="104" rx="20" stroke="currentColor" opacity=".5"/><path d="M28 90L76 65L110 78L158 35L210 20" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/><circle cx="210" cy="20" r="8" fill="currentColor"/></svg><p className="text-3xl font-bold">Clear goals. Real results.</p></div></Container>
 <section className="bg-card py-16"><Container><SectionHeading title="Built for brands"/><div className="grid gap-4 md:grid-cols-3">{benefits.map(item=><FeatureCard key={item.title} {...item}/>)}</div></Container></section>
 <section id="workflow"><Container className="py-16"><SectionHeading title="How it will work" description="Our planned marketplace workflow."/><ol className="grid gap-4 sm:grid-cols-2">{steps.map((step,i)=><ProcessCard key={step} step={i+1} title={step}/>)}</ol></Container></section>
 <section className="bg-card py-16"><Container><SectionHeading title="Frequently asked questions"/><div className="divide-y divide-border">{questions.map(([q,a])=><details key={q} className="py-5"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-3 text-muted-foreground">{a}</p></details>)}</div></Container></section>
 <Container className="py-16"><section className="rounded-3xl bg-secondary p-8 text-secondary-foreground sm:p-12"><h2 className="text-3xl font-bold">Explore your next step.</h2><div className="mt-6 flex flex-col gap-3 sm:flex-row"><ActionLink href={routes.brandRegister}>Register as a brand</ActionLink><ActionLink href={routes.creators} variant="secondary">For creators</ActionLink></div></section></Container>
 </main><SiteFooter/></div>;
}
