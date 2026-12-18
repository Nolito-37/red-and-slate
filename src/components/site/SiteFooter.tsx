import { Link, useLocation } from "@tanstack/react-router";

import { copy } from "@/content/copy";
import { company, langFromPath, paths, type PageKey } from "@/content/site";

const companyLinks = ["services", "products", "approach", "about"] as const satisfies readonly PageKey[];
const footerLink = "text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline";

export function SiteFooter() {
  const pathname = useLocation({ select: (location) => location.pathname });
  const lang = langFromPath(pathname);
  const t = copy[lang].common;

  return (
    <footer className="surface-dark border-t">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <img
            src="/logo-dark.webp"
            alt="RESEAU PROTECT"
            width={480}
            height={141}
            loading="lazy"
            className="h-10 w-auto"
          />
          <p className="mt-5 max-w-sm text-sm text-muted-foreground">{t.footerTagline}</p>
          <p className="mt-3 text-sm text-muted-foreground">{t.location}</p>
        </div>

        <nav aria-label={t.footerNav}>
          <p className="eyebrow">{t.footerCompany}</p>
          <ul className="mt-4 grid gap-3">
            {companyLinks.map((key) => (
              <li key={key}>
                <Link to={paths[key][lang]} className={footerLink}>
                  {t.nav[key]}
                </Link>
              </li>
            ))}
            <li>
              <Link to={paths.tvalia[lang]} className={footerLink}>
                TVALIA
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <p className="eyebrow">{t.footerContact}</p>
          <ul className="mt-4 grid gap-3">
            <li>
              <a href={`mailto:${company.email}`} className={footerLink}>
                {company.email}
              </a>
            </li>
            <li>
              <a href={company.phoneHref} className={footerLink}>
                {company.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={company.whatsappHref} target="_blank" rel="noopener noreferrer" className={footerLink}>
                {t.whatsapp}
              </a>
            </li>
            <li>
              <Link to={paths.contact[lang]} className={footerLink}>
                {t.nav.contact}
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-6 sm:px-8">
          <p className="text-sm text-muted-foreground">
            © RESEAU PROTECT. {t.rights}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link to={paths.legal[lang]} className={footerLink}>
                {t.legal}
              </Link>
            </li>
            <li>
              <Link to={paths.privacy[lang]} className={footerLink}>
                {t.privacy}
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
