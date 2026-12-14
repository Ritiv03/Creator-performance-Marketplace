import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080E1C] text-white">

      {/* Navigation */}
      <nav className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-5 sm:px-8">

        <h1 className="text-2xl font-bold tracking-tight">
          Creator<span className="text-teal-400">Hub</span>
        </h1>

        <div className="hidden items-center gap-8 text-sm text-gray-300 md:flex">
          <Link href="#features" className="hover:text-teal-400">
            Features
          </Link>

          <Link href="#how-it-works" className="hover:text-teal-400">
            How it works
          </Link>

          <Link href="#about" className="hover:text-teal-400">
            About
          </Link>
        </div>

        <Link
          href="/login"
          className="rounded-lg bg-teal-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-teal-400"
        >
          Get Started
        </Link>

      </nav>

      {/* Hero */}
      <section className="mx-auto flex max-w-6xl flex-col items-center px-6 py-32 text-center">

        <span className="mb-6 rounded-full border border-teal-400/30 bg-teal-400/10 px-4 py-2 text-sm text-teal-300">
          The future of performance-based creator marketing
        </span>

        <h2 className="max-w-4xl text-5xl font-bold leading-tight md:text-7xl">
          Turn Creator Content Into
          <span className="block text-teal-400">
            Measurable Growth.
          </span>
        </h2>

        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-gray-400">
          A marketplace connecting ambitious brands with talented creators.
          Launch campaigns, measure verified performance and reward results.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">

          <Link
            href="/brand/register"
            className="rounded-lg bg-teal-500 px-8 py-4 font-semibold text-slate-950 hover:bg-teal-400"
          >
            I&apos;m a Brand
          </Link>

          <Link
            href="/creator/register"
            className="rounded-lg border border-white/20 px-8 py-4 font-semibold hover:bg-white/10"
          >
            I&apos;m a Creator
          </Link>

        </div>

      </section>

      {/* Features */}
      <section
        id="features"
        className="mx-auto grid max-w-6xl gap-6 px-6 pb-24 md:grid-cols-3"
      >

        {[
          {
            title: "Launch Campaigns",
            description:
              "Create performance-driven campaigns with clear objectives and budgets."
          },
          {
            title: "Verify Performance",
            description:
              "Track campaign results using evidence-backed performance measurement."
          },
          {
            title: "Reward Results",
            description:
              "Give creators transparent earnings based on verified campaign performance."
          }
        ].map((feature) => (

          <div
            key={feature.title}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-8"
          >
            <h3 className="text-xl font-semibold text-teal-300">
              {feature.title}
            </h3>

            <p className="mt-4 leading-relaxed text-gray-400">
              {feature.description}
            </p>
          </div>

        ))}

      </section>

      <section id="how-it-works" className="mx-auto max-w-6xl px-6 pb-24">
        <h2 className="mb-8 text-3xl font-bold">How it works</h2>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {["Brand defines campaign terms", "Brand pre-funds the campaign", "Creators accept terms", "Create and publish content", "Verify eligible results", "Settle earnings and reconcile payouts"].map((step, i) => (
            <li key={step} className="rounded-xl border border-white/10 p-5"><span className="mr-3 text-teal-400">{i + 1}.</span>{step}</li>
          ))}
        </ol>
      </section>
      <section id="about" className="mx-auto max-w-6xl px-6 pb-24">
        <h2 className="mb-4 text-3xl font-bold">About CreatorHub</h2>
        <p className="max-w-2xl text-gray-400">Our goal is to connect brands and creators through clear campaign terms, evidence-based measurement and transparent earnings. The marketplace is currently in development.</p>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} CreatorHub. All rights reserved.
      </footer>

    </main>
  );
}
