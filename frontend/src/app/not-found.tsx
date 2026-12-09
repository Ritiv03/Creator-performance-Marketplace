import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Container } from "@/components/layout/container";
import { ActionLink } from "@/components/shared/action-link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <main id="main-content" className="flex flex-1 items-center">
        <Container className="py-16 text-center sm:py-24">
          <p className="text-6xl font-bold tracking-tight text-primary sm:text-8xl">404</p>
          <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-5xl">Page not found.</h1>
          <p className="mx-auto mt-4 max-w-md text-muted-foreground">The page you are looking for may have moved or may not exist. Explore CreatorHub using the links below.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ActionLink href="/">Back to homepage</ActionLink>
            <ActionLink href="/brands" variant="secondary">For brands</ActionLink>
            <ActionLink href="/creators" variant="secondary">For creators</ActionLink>
          </div>
        </Container>
      </main>
      <SiteFooter />
    </div>
  );
}
