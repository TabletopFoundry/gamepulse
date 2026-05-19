"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Newspaper, Sparkles, User } from "lucide-react";

const NAV_ITEMS = [
  { href: "/browse", label: "Browse", Icon: Compass },
  { href: "/feed", label: "Feed", Icon: Newspaper },
  { href: "/critics", label: "Critics", Icon: Sparkles },
  { href: "/me", label: "You", Icon: User },
] as const;

function isCurrentRoute(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function PrimaryNavigation({ mobile = false }: { mobile?: boolean }) {
  const pathname = usePathname();

  return (
    <nav
      role="navigation"
      aria-label={mobile ? "Mobile navigation" : "Main navigation"}
      className={mobile ? "flex items-center gap-2 overflow-x-auto lg:hidden" : "hidden items-center gap-2 lg:flex"}
    >
      {NAV_ITEMS.map(({ href, label, Icon }) => {
        const current = isCurrentRoute(pathname, href);

        return (
          <Link
            key={href}
            href={href}
            aria-current={current ? "page" : undefined}
            className={mobile
              ? `inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm transition ${current ? "border-rose-300 bg-rose-500 text-white shadow-sm" : "border-white/10 bg-white/5 text-slate-200"}`
              : `inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm transition ${current ? "bg-white/14 text-white ring-1 ring-white/25" : "text-slate-300 hover:bg-white/10 hover:text-white"}`}
          >
            <Icon className="h-4 w-4" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
