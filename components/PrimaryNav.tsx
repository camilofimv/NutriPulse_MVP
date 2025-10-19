"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

const links = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/insights", label: "Insights" },
  { href: "/feed", label: "Wellness Feed" },
  { href: "/settings", label: "Settings" }
];

export function PrimaryNav() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-wrap gap-2 rounded-xl bg-white p-2 shadow-sm">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={clsx(
            "rounded-lg px-4 py-2 text-sm font-medium transition",
            pathname === link.href
              ? "bg-sage text-charcoal shadow"
              : "text-charcoal hover:bg-sky/40"
          )}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
