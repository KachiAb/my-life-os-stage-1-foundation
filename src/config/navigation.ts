import {
  ActivityIcon,
  HouseIcon,
  PaletteIcon,
  type LucideIcon,
} from "lucide-react";
import type { Route } from "next";

export type NavItem = { title: string; href: Route; icon: LucideIcon };
export type NavSection = { title: string; items: NavItem[] };

/**
 * The only list of sidebar links. Add a module here once its page works, so
 * the sidebar never links to something unfinished.
 */
export const navigation: NavSection[] = [
  {
    title: "Workspace",
    items: [{ title: "Home", href: "/", icon: HouseIcon }],
  },
  {
    title: "System",
    items: [
      { title: "System status", href: "/system", icon: ActivityIcon },
      { title: "Design system", href: "/design-system", icon: PaletteIcon },
    ],
  },
];

/** A link is active on its own page and on pages nested under it. */
export function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
