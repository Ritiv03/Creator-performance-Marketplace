import type { ReactNode } from "react";
export function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="mb-6 inline-block rounded-full border border-primary/30 bg-secondary px-4 py-2 text-sm text-primary">{children}</span>;
}
