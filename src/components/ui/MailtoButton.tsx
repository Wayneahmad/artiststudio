import type { ReactNode } from "react";
import { mailtoHref, STUDIO_EMAIL } from "@/lib/site";

type MailtoButtonProps = {
  href?: string;
  className?: string;
  children?: ReactNode;
  label?: string;
};

/**
 * Premium minimal mailto control — pass Tailwind via `className` for variants
 * (outline on dark, solid on light, etc.). Use `href` to override subject line.
 */
export function MailtoButton({
  href = mailtoHref,
  className,
  children,
  label = `Email ${STUDIO_EMAIL}`,
}: MailtoButtonProps) {
  return (
    <a href={href} className={className} aria-label={label}>
      {children ?? STUDIO_EMAIL}
    </a>
  );
}
