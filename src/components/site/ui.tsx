import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import type { ReactNode } from "react";

import { copy } from "@/content/copy";
import { paths, type Lang, type PageKey } from "@/content/site";
import { cn } from "@/lib/utils";

export type SitePath = (typeof paths)[PageKey][Lang];

const buttonBase =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold transition-colors";
const buttonVariants = {
  primary: "bg-primary text-primary-foreground hover:bg-primary-strong",
  outline: "border border-input text-foreground hover:bg-accent",
} as const;

type Variant = keyof typeof buttonVariants;

export function ButtonLink({
  to,
  hash,
  variant = "primary",
  children,
}: {
  to: SitePath;
  hash?: string;
  variant?: Variant;
  children: ReactNode;
}) {
  return (
    <Link to={to} {...(hash ? { hash } : {})} className={cn(buttonBase, buttonVariants[variant])}>
      {children}
    </Link>
  );
}

/** Button for mailto:, tel: and outside links. */
export function ButtonAnchor({
  href,
  variant = "primary",
  external = false,
  children,
}: {
  href: string;
  variant?: Variant;
  external?: boolean;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(buttonBase, buttonVariants[variant])}
    >
      {children}
    </a>
  );
}

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-6xl px-5 sm:px-8", className)}>{children}</div>;
}

export function Section({
  className,
  id,
  children,
}: {
  className?: string;
  id?: string;
  children: ReactNode;
}) {
  return (
    <section {...(id ? { id } : {})} className={cn("scroll-mt-24 py-16 sm:py-24", className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
}) {
  return (
    <div className="max-w-2xl">
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 className="mt-3 text-3xl font-semibold text-balance sm:text-4xl">{title}</h2>
      {lead ? <p className="mt-4 text-lg text-muted-foreground">{lead}</p> : null}
    </div>
  );
}

/** Top of every inner page: the page's single h1. */
export function PageHero({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <div className="border-b bg-grid">
      <Container className="py-16 sm:py-24">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold text-balance sm:text-5xl">{title}</h1>
        {lead ? <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{lead}</p> : null}
      </Container>
    </div>
  );
}

export function CheckList({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={cn("grid gap-3", className)}>
      {items.map((item) => (
        <li key={item} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
          <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-brand" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function TextLink({ to, hash, children }: { to: SitePath; hash?: string; children: ReactNode }) {
  return (
    <Link
      to={to}
      {...(hash ? { hash } : {})}
      className="inline-flex items-center gap-2 text-sm font-semibold text-brand underline-offset-4 hover:underline"
    >
      {children}
      <ArrowRight aria-hidden="true" className="size-4" />
    </Link>
  );
}

/** Closing call to action shared by most pages. */
export function CtaBand({ lang }: { lang: Lang }) {
  const t = copy[lang].common;
  return (
    <section className="surface-dark border-t">
      <Container className="py-16 sm:py-20">
        <div className="grid gap-8 border-l-2 border-primary pl-6 sm:pl-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
          <div>
            <h2 className="text-3xl font-semibold text-balance sm:text-4xl">{t.ctaTitle}</h2>
            <p className="mt-3 max-w-xl text-lg text-muted-foreground">{t.ctaText}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink to={paths.contact[lang]}>{t.contactUs}</ButtonLink>
            <ButtonAnchor href="tel:+212775991326" variant="outline">
              +212 775-991326
            </ButtonAnchor>
          </div>
        </div>
      </Container>
    </section>
  );
}
