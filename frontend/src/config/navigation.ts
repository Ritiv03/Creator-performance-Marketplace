import { routes } from "@/constants/routes";

export const marketingNavigation = [
  { label: "For Brands", href: routes.brands },
  { label: "For Creators", href: routes.creators },
  { label: "Features", href: `${routes.home}#features` },
  { label: "How it works", href: `${routes.home}#how-it-works` },
  { label: "About", href: `${routes.home}#about` },
] as const;
