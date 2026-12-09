export function FeatureCard({ title, description }: { title: string; description: string }) {
  return <article className="marketing-card min-w-0 break-words rounded-2xl border border-border bg-card p-8"><h3 className="text-xl font-semibold text-primary">{title}</h3><p className="mt-4 leading-relaxed text-muted-foreground">{description}</p></article>;
}
