"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import NavClient from "./NavClient";

/* Simple utility */
const cn = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(" ");

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      role="banner"
      className={cn(
        "sticky top-0 z-40 border-b border-white/10 text-white",
        "bg-gradient-to-b from-teal-700 to-teal-600",
        "backdrop-blur supports-[backdrop-filter]:bg-teal-700/90",
        scrolled && "shadow-[0_6px_18px_-6px_rgba(0,0,0,.35)]"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Taller at top, compacts on scroll */}
        <div className={cn(
          "flex items-center justify-between transition-[height,padding] duration-300",
          scrolled ? "h-14" : "h-16"
        )}>
          {/* Brand plate (makes logo stand out on teal) */}
          <Link
            href="/"
            aria-label="Pawanssiddhi Supplier Pvt Ltd - Home"
            className="flex items-center"
          >
            <div
              className={cn(
                "rounded-xl bg-white/95 shadow-sm ring-1 ring-black/5",
                "px-3 py-1.5 transition-all duration-300",
                scrolled ? "scale-[.96]" : "scale-100"
              )}
            >
              <img
                src="/psspl-logo.png"   // or /logo-psspl.svg for max crispness
                alt="Pawanssiddhi Supplier Pvt Ltd"
                className="h-9 w-auto md:h-10 [filter:drop-shadow(0_0_0_rgba(0,0,0,0))]" // no extra shadow; plate gives contrast
                loading="eager"
                decoding="async"
              />
            </div>
          </Link>

          {/* Desktop nav */}
          <nav
            className="hidden md:flex items-center gap-2 lg:gap-3 font-heading text-[15px] lg:text-base"
            aria-label="Primary"
            role="navigation"
          >
            {[
              { href: "/about", label: "About" },
              { href: "/services", label: "Services" },
              { href: "/products", label: "Products" },
              { href: "/industries", label: "Industries" },
              { href: "/partners", label: "Vendors" },
              { href: "/contact", label: "Contact" },
            ].map((item) => {
              const active = pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "px-3 py-1.5 rounded-md transition-colors",
                    "hover:bg-white/10",
                    active
                      ? "text-white after:content-[''] after:block after:h-[2px] after:rounded after:bg-white after:mt-1"
                      : "text-white/90"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Mobile nav trigger + menu (your existing component) */}
          <NavClient mobile />
        </div>
      </div>
    </header>
  );
}
