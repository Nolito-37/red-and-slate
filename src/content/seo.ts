import { SITE_URL, company, paths, type Lang, type PageKey } from "./site";

/** Name search engines and share cards show for the site. */
const SITE_NAME = "Reseau Protect";

const meta: Record<
  PageKey,
  Record<Lang, { title: string; description: string; ogTitle?: string }>
> = {
  home: {
    fr: {
      title: "Reseau Protect | Réseaux et informatique à Casablanca",
      description:
        "Reseau Protect à Casablanca : réseaux, administration système et réparation de PC. WhatsApp 0775991326.",
      ogTitle: SITE_NAME,
    },
    en: {
      title: "RESEAU PROTECT — IT support and infrastructure security in Casablanca",
      description:
        "RESEAU PROTECT helps businesses in Casablanca with IT support, systems administration, networks, security and business software such as TVALIA.",
    },
  },
  services: {
    fr: {
      title: "Services informatiques pour entreprises — RESEAU PROTECT",
      description:
        "Support et assistance technique, administration Windows et Linux, infrastructure réseau, sécurité et supervision, gestion du parc informatique.",
    },
    en: {
      title: "IT services for businesses — RESEAU PROTECT",
      description:
        "Technical support, Windows and Linux administration, network infrastructure, security and monitoring, and IT asset management.",
    },
  },
  about: {
    fr: {
      title: "À propos de RESEAU PROTECT — Partenaire informatique des PME",
      description:
        "Qui nous sommes, notre mission et pourquoi les PME, startups et bureaux sans service informatique interne travaillent avec RESEAU PROTECT.",
    },
    en: {
      title: "About RESEAU PROTECT — An IT partner for SMEs",
      description:
        "Who we are, our mission and why SMEs, startups and offices without an in-house IT team work with RESEAU PROTECT.",
    },
  },
  products: {
    fr: {
      title: "Nos logiciels — Solutions métier développées par RESEAU PROTECT",
      description:
        "Les logiciels développés et commercialisés par RESEAU PROTECT pour automatiser les tâches répétitives, à commencer par TVALIA.",
    },
    en: {
      title: "Our products — Business software by RESEAU PROTECT",
      description:
        "Software developed and sold by RESEAU PROTECT to automate repetitive business tasks, starting with TVALIA.",
    },
  },
  tvalia: {
    fr: {
      title: "TVALIA — Relevé des déductions de TVA préparé depuis vos relevés bancaires",
      description:
        "TVALIA rapproche vos relevés bancaires avec votre comptabilité, retrouve les factures et prépare le relevé mensuel des déductions de TVA.",
    },
    en: {
      title: "TVALIA — VAT deduction statements prepared from your bank statements",
      description:
        "TVALIA matches bank statements with your accounting records, finds the invoices and prepares the monthly VAT deduction statement.",
    },
  },
  approach: {
    fr: {
      title: "Notre approche — Comment RESEAU PROTECT travaille avec vous",
      description:
        "Cinq étapes, de la compréhension de votre environnement technique au suivi après mise en place de la solution.",
    },
    en: {
      title: "Our approach — How RESEAU PROTECT works with you",
      description:
        "Five steps, from understanding your technical environment to follow-up once the solution is in place.",
    },
  },
  contact: {
    fr: {
      title: "Contact — RESEAU PROTECT, Casablanca",
      description:
        "Contactez RESEAU PROTECT par e-mail, téléphone ou WhatsApp pour un besoin de support informatique, de réseau, de sécurité ou une démo TVALIA.",
    },
    en: {
      title: "Contact — RESEAU PROTECT, Casablanca",
      description:
        "Contact RESEAU PROTECT by email, phone or WhatsApp about IT support, networks, security or a TVALIA demo.",
    },
  },
  legal: {
    fr: {
      title: "Mentions légales — RESEAU PROTECT",
      description: "Éditeur, hébergement et propriété intellectuelle du site reseauprotect.ma.",
    },
    en: {
      title: "Legal notice — RESEAU PROTECT",
      description: "Publisher, hosting and intellectual property of the reseauprotect.ma website.",
    },
  },
  privacy: {
    fr: {
      title: "Politique de confidentialité — RESEAU PROTECT",
      description:
        "Les données personnelles traitées lorsque vous contactez RESEAU PROTECT et vos droits au titre de la loi 09-08.",
    },
    en: {
      title: "Privacy policy — RESEAU PROTECT",
      description:
        "The personal data handled when you contact RESEAU PROTECT and your rights under Moroccan law 09-08.",
    },
  },
};

/** WebSite and Organization data for the homepage, as supplied by the owner. */
const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: SITE_NAME,
      alternateName: ["ReseauProtect", "Réseau Protect", "reseauprotect.ma"],
      url: "https://reseauprotect.ma/",
    },
    {
      "@type": "Organization",
      name: SITE_NAME,
      alternateName: "ReseauProtect",
      url: "https://reseauprotect.ma/",
      email: "contact@reseauprotect.ma",
      telephone: "+212775991326",
      address: { "@type": "PostalAddress", addressLocality: "Casablanca", addressCountry: "MA" },
    },
  ],
};

const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#business`,
  name: company.name,
  url: SITE_URL,
  image: `${SITE_URL}/og-image.png`,
  email: company.email,
  telephone: "+212775991326",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Casablanca",
    addressCountry: "MA",
  },
  areaServed: "MA",
};

/** Head tags for one page in one language: unique title and description, canonical, hreflang, share tags. */
export function pageHead(page: PageKey, lang: Lang) {
  const { title, description, ogTitle } = meta[page][lang];
  const url = `${SITE_URL}${paths[page][lang]}`;
  const image = `${SITE_URL}/og-image.png`;
  const withBusiness = page === "home" || page === "contact";

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: ogTitle ?? title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:locale", content: lang === "fr" ? "fr_MA" : "en_US" },
      { property: "og:image", content: image },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
    ],
    links: [
      { rel: "canonical", href: url },
      { rel: "alternate", hrefLang: "fr", href: `${SITE_URL}${paths[page].fr}` },
      { rel: "alternate", hrefLang: "en", href: `${SITE_URL}${paths[page].en}` },
      { rel: "alternate", hrefLang: "x-default", href: `${SITE_URL}${paths[page].fr}` },
    ],
    scripts: [
      ...(page === "home"
        ? [{ type: "application/ld+json", children: JSON.stringify(siteJsonLd) }]
        : []),
      ...(withBusiness
        ? [{ type: "application/ld+json", children: JSON.stringify(businessJsonLd) }]
        : []),
    ],
  };
}
