import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { MailtoButton } from "@/components/ui/MailtoButton";
import { STUDIO_EMAIL, STUDIO_NAME } from "@/lib/site";

const footerNav = [
  { href: "#collection", label: "Collection" },
  { href: "#about", label: "Artist" },
  { href: "#services", label: "Services" },
  { href: "#lessons", label: "Lessons" },
  { href: "#contact", label: "Contact" },
] as const;

const social = [
  { href: "https://instagram.com", label: "Instagram" },
  { href: "https://behance.net", label: "Behance" },
  { href: "https://pinterest.com", label: "Pinterest" },
] as const;

export function SiteFooter() {
  return (
    <footer id="contact" className="bg-ink text-canvas">
      <Container className="py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="font-serif text-2xl tracking-tight">{STUDIO_NAME}</p>
            <p className="mt-4 max-w-sm font-sans text-sm leading-relaxed text-canvas/65">
              Contemporary drawings, digital work, and editions. Commissions
              and teaching by appointment.
            </p>
            <MailtoButton className="mt-6 inline-flex h-11 items-center justify-center rounded-full border border-canvas/22 bg-canvas/6 px-6 text-sm font-medium text-canvas transition-all hover:border-canvas/40 hover:bg-canvas/12">
              {STUDIO_EMAIL}
            </MailtoButton>
          </div>
          <nav
            aria-label="Footer"
            className="lg:col-span-3 lg:border-l lg:border-canvas/10 lg:pl-10"
          >
            <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-canvas/45">
              Explore
            </p>
            <ul className="mt-4 space-y-3 font-sans text-sm text-canvas/80">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-canvas"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="lg:col-span-3 lg:border-l lg:border-canvas/10 lg:pl-10">
            <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-canvas/45">
              Social
            </p>
            <ul className="mt-4 flex flex-wrap gap-4 font-sans text-sm text-canvas/80">
              {social.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-canvas"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-2 lg:border-l lg:border-canvas/10 lg:pl-10">
            <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-canvas/45">
              Newsletter
            </p>
            <p className="mt-4 font-sans text-sm leading-relaxed text-canvas/65">
              Notes on new work, editions, and workshops.
            </p>
            <form className="mt-6 flex flex-col gap-3" action="#" method="post">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                className="h-11 w-full rounded-full border border-canvas/15 bg-canvas/5 px-4 font-sans text-sm text-canvas placeholder:text-canvas/35 outline-none ring-0 transition-colors focus:border-canvas/40"
              />
              <button
                type="submit"
                className="h-11 rounded-full bg-canvas px-4 font-sans text-sm font-medium text-ink transition-colors hover:bg-sand"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
        <p className="mt-14 border-t border-canvas/10 pt-8 font-sans text-xs text-canvas/45">
          © {new Date().getFullYear()} {STUDIO_NAME}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
