export function ProcessCard({ step, title }: { step: number; title: string }) {
  return <li className="rounded-xl border border-border p-5"><span className="mr-3 text-primary" aria-hidden="true">{step}.</span>{title}</li>;
}
