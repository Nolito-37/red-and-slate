import { Link, useLocation } from "@tanstack/react-router";
import { Menu } from "lucide-react";

import { copy } from "@/content/copy";
import { langFromPath, pageFromPath, paths, type Lang, type PageKey } from "@/content/site";

const navKeys = ["services", "products", "approach", "about", "contact"] as const satisfies readonly PageKey[];

const linkClass =
  "rounded-sm px-1 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-foreground";

export function SiteHeader() {
  const pathname = useLocation({ select: (location) => location.pathname });
  const lang = langFromPath(pathname);
  const other: Lang = lang === "fr" ? "en" : "fr";
  const t = copy[lang].common;
  const twin = paths[pageFromPath(pathname) ?? "home"][other];

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur-sm">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        {t.skip}
      </a>
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link to={paths.home[lang]} className="shrink-0 rounded-sm" aria-label="RESEAU PROTECT">
          <img src="/logo-dark.webp" alt="RESEAU PROTECT" width={480} height={141} className="h-9 w-auto" />
        </Link>

        <nav aria-label={t.mainNav} className="hidden items-center gap-6 lg:flex">
          {navKeys.map((key) => (
            <Link key={key} to={paths[key][lang]} className={linkClass}>
              {t.nav[key]}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to={twin}
            lang={other}
            hrefLang={other}
            aria-label={t.switchAria}
            className="rounded-md border px-3 py-2 font-mono text-xs font-medium tracking-widest text-muted-foreground uppercase transition-colors hover:text-foreground"
          >
            {other}
          </Link>

          {/* Mobile menu: a native disclosure, remounted on navigation so it closes. */}
          <details key={pathname} className="group lg:hidden">
            <summary
              aria-label={t.menu}
              className="flex size-11 cursor-pointer list-none items-center justify-center rounded-md border text-foreground [&::-webkit-details-marker]:hidden"
            >
              <Menu aria-hidden="true" className="size-5" />
            </summary>
            <nav
              aria-label={t.mainNav}
              className="absolute inset-x-0 top-16 border-b bg-background px-5 py-4 sm:px-8"
            >
              <ul className="grid gap-1">
                {navKeys.map((key) => (
                  <li key={key}>
                    <Link
                      to={paths[key][lang]}
                      className="block rounded-md px-3 py-3 text-base font-medium text-foreground hover:bg-accent"
                    >
                      {t.nav[key]}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
