"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { STUDIO_NAME } from "@/lib/site";

const nav = [
  { href: "#collection", label: "Collection" },
  { href: "#about", label: "Artist" },
  { href: "#services", label: "Services" },
  { href: "#lessons", label: "Lessons" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [homeScrolled, setHomeScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const panelId = useId();
  const skipPathCloseRef = useRef(true);

  useEffect(() => {
    if (!isHome) return;
    const read = () => setHomeScrolled(window.scrollY > 20);
    read();
    window.addEventListener("scroll", read, { passive: true });
    return () => window.removeEventListener("scroll", read);
  }, [isHome]);

  useEffect(() => {
    if (skipPathCloseRef.current) {
      skipPathCloseRef.current = false;
      return;
    }
    const id = window.requestAnimationFrame(() => {
      setMobileOpen(false);
    });
    return () => window.cancelAnimationFrame(id);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prev;
    };
  }, [mobileOpen]);

  const elevated = !isHome || homeScrolled;
  const overlay = isHome && !elevated;

  const linkOverlay = "text-canvas/88 hover:text-canvas";
  const linkSolid = "text-muted hover:text-ink";
  const mobileBorderColor = overlay ? "border-canvas/12" : "border-line";

  return (
    <header
      className={
        overlay
          ? "sticky top-0 z-50 isolate border-b border-black/25 bg-ink/42"
          : "sticky top-0 z-50 border-b border-line bg-canvas/92 backdrop-blur-md"
      }
    >
      <Container className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-0 py-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:gap-4 sm:py-3 md:h-[4.25rem] md:py-0">
        <Link
          href="#top"
          className={`col-start-1 row-start-1 min-w-0 justify-self-start font-serif text-xl tracking-tight transition-opacity ${
            overlay
              ? "text-canvas hover:opacity-80"
              : "text-ink hover:opacity-70"
          }`}
        >
          {STUDIO_NAME}
        </Link>

        <button
          type="button"
          id={`${panelId}-toggle`}
          className={`col-start-2 row-start-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border transition-colors sm:hidden ${
            overlay
              ? "border-canvas/25 text-canvas hover:bg-canvas/8"
              : "border-ink/12 text-ink hover:bg-ink/[0.04]"
          }`}
          aria-expanded={mobileOpen}
          aria-controls={panelId}
          onClick={() => setMobileOpen((o) => !o)}
        >
          <span className="sr-only">{mobileOpen ? "Close menu" : "Open menu"}</span>
          <span className="relative block h-3.5 w-5" aria-hidden>
            <span
              className={`absolute left-0 top-0 h-px w-5 origin-center bg-current transition-transform duration-200 ${
                mobileOpen ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[7px] h-px w-5 bg-current transition-opacity duration-200 ${
                mobileOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 top-[14px] h-px w-5 origin-center bg-current transition-transform duration-200 ${
                mobileOpen ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>

        {mobileOpen ? (
          <div
            id={panelId}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className={`col-span-2 row-start-2 mt-3 border-t pt-1 sm:hidden ${mobileBorderColor}`}
          >
            <nav aria-label="Primary mobile">
              <ul className="flex flex-col">
                {nav.map((item) => (
                  <li key={item.href} className={`border-b ${mobileBorderColor}`}>
                    <Link
                      href={item.href}
                      className={`block rounded-sm py-3.5 text-[0.9375rem] font-medium tracking-tight transition-colors ${
                        overlay ? linkOverlay : linkSolid
                      } ${overlay ? "active:bg-canvas/8" : "active:bg-ink/[0.05]"}`}
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="#contact"
                className={`mt-4 flex h-11 w-full items-center justify-center rounded-sm border text-xs font-medium uppercase tracking-[0.18em] transition-colors ${
                  overlay
                    ? "border-canvas/35 bg-canvas/10 text-canvas hover:bg-canvas/16"
                    : "border-ink/18 bg-ink text-canvas hover:bg-ink/90"
                }`}
                onClick={() => setMobileOpen(false)}
              >
                Contact
              </Link>
            </nav>
          </div>
        ) : null}

        <nav
          aria-label="Primary"
          className="col-start-2 row-start-1 hidden justify-self-center sm:flex"
        >
          <ul className="flex items-center gap-6 text-sm font-medium md:gap-8">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`whitespace-nowrap transition-colors ${
                    overlay ? linkOverlay : linkSolid
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-start-3 row-start-1 hidden justify-self-end sm:flex">
          <Link
            href="#contact"
            className={
              overlay
                ? "shrink-0 rounded-full border border-canvas/35 bg-canvas/8 px-4 py-2 text-xs font-medium uppercase tracking-wider text-canvas transition-all hover:border-canvas/50 hover:bg-canvas/14 sm:text-sm"
                : "shrink-0 rounded-full border border-ink/14 bg-ink px-4 py-2 text-xs font-medium uppercase tracking-wider text-canvas transition-all hover:bg-ink/90 sm:text-sm"
            }
          >
            Contact
          </Link>
        </div>
      </Container>
    </header>
  );
}
