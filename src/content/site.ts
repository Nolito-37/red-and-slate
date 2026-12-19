// Confirmed company details and the page map shared by both languages.
export type Lang = "fr" | "en";

export const SITE_URL = "https://reseauprotect.ma";

// Web3Forms access keys are public by design: they only allow sending to the owner's inbox.
export const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
export const WEB3FORMS_ACCESS_KEY = "59386c16-c822-471c-94f2-b1a0352218e7";

export const company = {
  name: "RESEAU PROTECT",
  email: "contact@reseauprotect.ma",
  phoneDisplay: "+212 775-991326",
  phoneHref: "tel:+212775991326",
  whatsappHref: "https://wa.me/212775991326",
  city: "Casablanca",
} as const;

export const paths = {
  home: { fr: "/", en: "/en" },
  services: { fr: "/services", en: "/en/services" },
  about: { fr: "/a-propos", en: "/en/about" },
  products: { fr: "/nos-logiciels", en: "/en/products" },
  tvalia: { fr: "/nos-logiciels/tvalia", en: "/en/products/tvalia" },
  approach: { fr: "/notre-approche", en: "/en/approach" },
  contact: { fr: "/contact", en: "/en/contact" },
  legal: { fr: "/mentions-legales", en: "/en/legal-notice" },
  privacy: { fr: "/politique-de-confidentialite", en: "/en/privacy-policy" },
} as const;

export type PageKey = keyof typeof paths;

export const pageKeys: PageKey[] = [
  "home",
  "services",
  "about",
  "products",
  "tvalia",
  "approach",
  "contact",
  "legal",
  "privacy",
];

export function langFromPath(pathname: string): Lang {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "fr";
}

/** The page a pathname belongs to, so the language switch can point at its twin. */
export function pageFromPath(pathname: string): PageKey | undefined {
  const clean = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  return pageKeys.find((key) => paths[key].fr === clean || paths[key].en === clean);
}

export function mailto(subject: string, body?: string): string {
  const query = [`subject=${encodeURIComponent(subject)}`];
  if (body) query.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${company.email}?${query.join("&")}`;
}
