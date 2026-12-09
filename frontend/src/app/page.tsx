import Image from "next/image";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ActionLink } from "@/components/shared/action-link";
import { Container } from "@/components/layout/container";
import { Eyebrow } from "@/components/marketing/eyebrow";
import { SectionHeading } from "@/components/marketing/section-heading";
import { FeatureCard } from "@/components/marketing/feature-card";
import { ProcessCard } from "@/components/marketing/process-card";
import { AudienceCard } from "@/components/marketing/audience-card";
import { routes } from "@/constants/routes";

const steps = ["Brand defines campaign terms", "Brand pre-funds the campaign", "Creators accept terms", "Create and publish content", "Verify eligible results", "Settle earnings and reconcile payouts"];
const questions = [
  ["Who is CreatorHub for?", "We are building a marketplace for brands seeking measurable campaigns and creators looking for performance-based opportunities."],
  ["How will creator earnings work?", "Campaign terms will define eligible results and rewards before creators accept. Earnings will depend on verified performance under those terms."],
  ["How will campaign performance be verified?", "The planned workflow uses evidence-backed measurement and eligibility checks before settlement."],
  ["Can I launch a campaign today?", "CreatorHub is currently in development. Registration pages are previews; live campaigns and payments are not available yet."],
];
export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main id="main-content">
        <Container className="marketing-hero grid min-w-0 items-center gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:py-24">
          <div>
            <Eyebrow>Performance meets creativity</Eyebrow>
            <h1 className="text-[clamp(2.25rem,7vw,3rem)] font-bold leading-[1.02] tracking-tight sm:text-6xl xl:text-7xl">Great content.<br/><span className="text-primary">Real impact.</span><br/>Better rewards.</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">A marketplace connecting ambitious brands with talented creators. Launch campaigns, measure verified performance and reward results.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row"><ActionLink href={routes.brandRegister}>I&apos;m a Brand</ActionLink><ActionLink href={routes.creatorRegister} variant="secondary">I&apos;m a Creator</ActionLink></div>
            <p className="mt-5 text-sm text-muted-foreground">Currently in development · Explore our marketplace vision</p>
          </div>
          <div className="grid min-w-0 gap-3 sm:grid-cols-2">
            <div className="relative flex min-h-72 flex-col justify-between overflow-hidden rounded-3xl bg-[#6D28D9] p-7 text-white sm:row-span-2">
              <span className="text-xs font-semibold uppercase tracking-widest">The creator economy</span>
              <svg aria-hidden="true" viewBox="0 0 220 220" className="mx-auto my-5 w-full max-w-56" fill="none"><circle cx="110" cy="110" r="98" fill="#A78BFA"/><circle cx="110" cy="110" r="73" stroke="white" strokeWidth="2" strokeDasharray="5 8"/><rect x="52" y="66" width="116" height="88" rx="20" fill="#171717" transform="rotate(-12 110 110)"/><path d="M98 88L135 110L98 132Z" fill="#FF6B35"/><path d="M174 20v32m-16-16h32M30 165v24m-12-12h24" stroke="white" strokeWidth="5" strokeLinecap="round"/></svg>
              <p className="text-3xl font-bold leading-tight">Make creativity count.</p>
            </div>
            <div className="rounded-3xl bg-secondary p-6 text-secondary-foreground"><p className="text-xs font-semibold uppercase tracking-widest">Measure</p><svg aria-hidden="true" viewBox="0 0 160 70" className="my-4 h-20 w-full" fill="none"><path d="M5 65H155" stroke="currentColor" opacity=".3"/><path d="M12 53L45 40L72 48L105 23L148 8" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/></svg><p className="text-2xl font-bold">Evidence, not guesswork.</p></div>
            <div className="rounded-3xl bg-brand-orange p-6 text-neutral-900"><p className="text-xs font-semibold uppercase tracking-widest">Reward</p><p className="mt-6 text-3xl font-bold leading-tight">Create.<br/>Earn.<br/>Repeat.</p></div>
          </div>
        </Container>
        <section id="features" className="border-y border-border bg-card py-16 sm:py-24"><Container><SectionHeading title="Built around real performance." description="Clear terms, evidence-backed measurement and transparent rewards are at the heart of our marketplace."/><div className="grid gap-4 md:grid-cols-3">{[{title:"Launch campaigns",description:"Define objectives, budgets and reward terms before a campaign begins."},{title:"Verify performance",description:"Measure eligible results using evidence-backed checks."},{title:"Reward results",description:"Connect creator earnings to verified campaign performance."}].map((item)=><FeatureCard key={item.title} {...item}/>)}</div></Container></section>
        <section id="how-it-works"><Container className="py-16 sm:py-24"><SectionHeading title="From idea to impact." description="Our planned six-stage campaign workflow."/><ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{steps.map((step,i)=><ProcessCard key={step} step={i+1} title={step}/>)}</ol></Container></section>
        <section id="audiences" className="bg-card py-16 sm:py-24"><Container><SectionHeading title="Two sides. One shared goal."/><div className="grid gap-5 md:grid-cols-2"><AudienceCard title="For brands" description="Set clear campaign goals and connect with creators who can help you achieve them." href={routes.brands} action="Explore brand benefits"/><AudienceCard title="For creators" description="Discover opportunities, understand campaign terms and earn based on eligible results." href={routes.creators} action="Explore creator opportunities"/></div></Container></section>
        <section id="about"><Container className="py-16 sm:py-24"><SectionHeading title="About CreatorHub" description="We are building a performance-based creator marketplace with clear campaign terms, evidence-backed measurement and transparent earnings."/><div className="mt-12 grid gap-8 lg:grid-cols-[1fr_2fr]"><h2 className="text-3xl font-bold">Questions, answered.</h2><div className="divide-y divide-border border-y border-border">{questions.map(([q,a])=><details key={q} className="group py-5"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-3 leading-relaxed text-muted-foreground">{a}</p></details>)}</div></div></Container></section>
        <Container className="pb-16 sm:pb-24"><section className="rounded-3xl bg-[#171717] px-6 py-12 text-center text-white sm:p-16"><h2 className="text-4xl font-bold tracking-tight sm:text-5xl">Let&apos;s make creativity count.</h2><p className="mx-auto mt-4 max-w-xl text-neutral-300">Explore the brand and creator experiences we are building.</p><div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"><ActionLink href={routes.brandRegister} variant="accent">For brands</ActionLink><a href={routes.creatorRegister} className="rounded-lg border border-white/60 px-8 py-4 font-semibold hover:bg-white/10">For creators</a></div></section></Container>
      </main>
      <div className="mx-auto max-w-4xl px-4 pb-10"><Image src="/images/marketplace-flow.svg" alt="" width={720} height={240} className="h-auto w-full rounded-3xl" /></div>
      <SiteFooter />
    </div>
  );
}
