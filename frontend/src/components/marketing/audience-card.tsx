import { ActionLink } from "@/components/shared/action-link";
export function AudienceCard({ title, description, href, action }: { title: string; description: string; href: string; action: string }) {
  return <article className="marketing-card min-w-0 break-words flex flex-col items-start gap-4 rounded-2xl border border-border bg-secondary p-8"><h3 className="text-2xl font-bold">{title}</h3><p className="text-muted-foreground">{description}</p><ActionLink href={href}>{action}</ActionLink></article>;
}
