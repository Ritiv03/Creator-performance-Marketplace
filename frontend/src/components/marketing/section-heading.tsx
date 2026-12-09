export function SectionHeading({ title, description }: { title: string; description?: string }) {
  return <div className="mb-8"><h2 className="text-3xl font-bold">{title}</h2>{description && <p className="mt-3 max-w-2xl text-muted-foreground">{description}</p>}</div>;
}
