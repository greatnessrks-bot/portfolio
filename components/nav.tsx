"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-4 z-50 flex justify-center px-4">
      <div className="flex items-center gap-12 rounded-full border border-[#2a2a2a] bg-black/80 px-12 py-3 shadow-metallic backdrop-blur">
        <Link href="/" className="relative h-7 w-7 shrink-0">
          <Image
            src="/logo.jpg"
            alt="Logo"
            fill
            sizes="28px"
            className="rounded-full object-contain"
          />
        </Link>

        <nav className="flex gap-6">
          {links.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "font-display text-sm transition-colors",
                  isActive
                    ? "text-[#e5e5e5] underline underline-offset-4"
                    : "text-[#8a8a8a] hover:text-[#c0c0c0]"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}