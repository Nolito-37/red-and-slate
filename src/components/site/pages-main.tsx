import { copy } from "@/content/copy";
import { mailto, paths, type Lang } from "@/content/site";

import { NetworkVisual } from "./NetworkVisual";
import { TvaliaDashboard } from "./TvaliaDashboard";
import {
  ButtonAnchor,
  ButtonLink,
  CheckList,
  Container,
  CtaBand,
  PageHero,
  Section,
  SectionHeading,
  TextLink,
} from "./ui";

const visualLabels = {
  fr: ["SUPPORT", "SYSTÈMES", "RÉSEAU", "SÉCURITÉ", "LOGICIELS"],
  en: ["SUPPORT", "SYSTEMS", "NETWORK", "SECURITY", "SOFTWARE"],
} as const;

export function HomePage({ lang }: { lang: Lang }) {
  const t = copy[lang].home;
  const c = copy[lang].common;
  const services = copy[lang].services.categories;
  const steps = copy[lang].approach.steps;
  const areaLinks = [
    { to: paths.services[lang] },
    { to: paths.services[lang], hash: "securite" },
    { to: paths.products[lang] },
  ];

  return (
    <>
      <div className="relative overflow-hidden border-b bg-grid">
        <div aria-hidden="true" className="aurora" />
        <Container className="relative grid items-center gap-10 py-20 sm:py-28 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div>
            <p className="eyebrow rise inline-flex items-center gap-3 rounded-full border px-4 py-2 backdrop-blur-sm">
              <span aria-hidden="true" className="animate-node size-2 rounded-full bg-brand" />
              {t.eyebrow}
            </p>
            <h1 className="mt-6 text-4xl font-semibold text-balance uppercase sm:text-5xl lg:text-7xl">
              {t.title}
            </h1>
            <p className="rise mt-6 max-w-xl text-lg text-muted-foreground [animation-delay:120ms]">{t.lead}</p>
            <div className="rise mt-8 flex flex-wrap gap-3 [animation-delay:240ms]">
              <ButtonLink to={paths.services[lang]}>{c.exploreServices}</ButtonLink>
              <ButtonLink to={paths.contact[lang]} variant="outline">
                {c.contactUs}
              </ButtonLink>
            </div>
            <p className="rise mt-10 border-l-2 border-primary pl-4 font-mono text-sm text-muted-foreground [animation-delay:360ms]">
              {t.tagline}
            </p>
          </div>
          <div className="rise mx-auto w-full max-w-md [animation-delay:200ms] lg:max-w-none">
            <NetworkVisual labels={visualLabels[lang]} />
          </div>
        </Container>
      </div>

      <Section>
        <h2 className="reveal text-3xl font-semibold sm:text-4xl">{t.areasTitle}</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {t.areas.map((area, index) => {
            const link = areaLinks[index];
            return (
              <div key={area.title} className="reveal card-live rounded-lg border p-7">
                <p className="font-mono text-sm text-brand">0{index + 1}</p>
                <h3 className="mt-4 text-xl font-semibold">{area.title}</h3>
                <p className="mt-3 text-muted-foreground">{area.text}</p>
                {link ? (
                  <p className="mt-6">
                    <TextLink to={link.to} {...(link.hash ? { hash: link.hash } : {})}>
                      {area.link}
                    </TextLink>
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </Section>

      <Section className="surface-light">
        <SectionHeading eyebrow={t.servicesEyebrow} title={t.servicesTitle} lead={t.servicesLead} />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <li key={service.id} className="reveal card-live rounded-lg border p-6">
              <h3 className="text-lg font-semibold">{service.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{service.text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8">
          <TextLink to={paths.services[lang]}>{t.servicesLink}</TextLink>
        </p>
      </Section>

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="reveal">
            <p className="eyebrow">{t.productEyebrow}</p>
            <h2 className="mt-3 text-3xl font-semibold text-balance sm:text-4xl">{t.productTitle}</h2>
            <p className="mt-4 text-lg text-muted-foreground">{t.productText}</p>
            <div className="mt-8">
              <ButtonLink to={paths.tvalia[lang]}>{t.productCta}</ButtonLink>
            </div>
          </div>
          <div className="reveal">
            <TvaliaDashboard lang={lang} />
            <p className="mt-3 text-sm text-muted-foreground">{copy[lang].tvalia.demoNote}</p>
          </div>
        </div>
      </Section>

      <Section className="border-y">
        <SectionHeading eyebrow={t.valueEyebrow} title={t.valueTitle} lead={t.valueLead} />
        <CheckList items={t.values} className="mt-10 sm:grid-cols-2" />
      </Section>

      <Section>
        <SectionHeading eyebrow={t.approachEyebrow} title={t.approachTitle} />
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, index) => (
            <li key={step.title} className="reveal border-t-2 border-primary pt-4">
              <p className="font-mono text-sm text-brand">0{index + 1}</p>
              <p className="mt-2 font-medium">{step.title}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8">
          <TextLink to={paths.approach[lang]}>{t.approachLink}</TextLink>
        </p>
      </Section>

      <CtaBand lang={lang} />
    </>
  );
}

export function ServicesPage({ lang }: { lang: Lang }) {
  const t = copy[lang].services;
  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
      <div className="surface-light">
        {t.categories.map((category, index) => (
          <Section key={category.id} id={category.id} className="border-b last:border-b-0 sm:py-16">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              <div>
                <p className="font-mono text-sm text-brand">0{index + 1}</p>
                <h2 className="mt-3 text-2xl font-semibold text-balance sm:text-3xl">{category.title}</h2>
                <p className="mt-4 text-muted-foreground">{category.text}</p>
                <div className="mt-6 border-l-2 border-primary pl-4">
                  <p className="eyebrow">{t.benefitLabel}</p>
                  <p className="mt-2 font-medium">{category.benefit}</p>
                </div>
              </div>
              <CheckList items={category.items} className="content-start rounded-lg border bg-card p-6" />
            </div>
          </Section>
        ))}
      </div>
      <CtaBand lang={lang} />
    </>
  );
}

export function AboutPage({ lang }: { lang: Lang }) {
  const t = copy[lang].about;
  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
      <Section className="surface-light">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold sm:text-3xl">{t.whoTitle}</h2>
            {t.who.map((paragraph) => (
              <p key={paragraph} className="mt-4 text-muted-foreground">
                {paragraph}
              </p>
            ))}
          </div>
          <div>
            <h2 className="text-2xl font-semibold sm:text-3xl">{t.missionTitle}</h2>
            <p className="mt-4 text-muted-foreground">{t.mission}</p>
            <h2 className="mt-10 text-2xl font-semibold sm:text-3xl">{t.whyTitle}</h2>
            <p className="mt-4 text-muted-foreground">{t.why}</p>
          </div>
        </div>
      </Section>
      <Section>
        <h2 className="text-3xl font-semibold sm:text-4xl">{t.principlesTitle}</h2>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.principles.map((principle) => (
            <li key={principle.title} className="reveal card-live rounded-lg border p-6">
              <h3 className="text-lg font-semibold">{principle.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{principle.text}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section className="surface-light">
        <h2 className="text-3xl font-semibold sm:text-4xl">{t.clientsTitle}</h2>
        <CheckList items={t.clients} className="mt-10 sm:grid-cols-2" />
      </Section>
      <CtaBand lang={lang} />
    </>
  );
}

export function ApproachPage({ lang }: { lang: Lang }) {
  const t = copy[lang].approach;
  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
      <Section className="surface-light">
        <ol className="grid max-w-3xl gap-8">
          {t.steps.map((step, index) => (
            <li key={step.title} className="reveal grid grid-cols-[auto_minmax(0,1fr)] gap-5">
              <span className="flex size-11 items-center justify-center rounded-md bg-primary font-mono text-sm font-medium text-primary-foreground">
                0{index + 1}
              </span>
              <div>
                <h2 className="text-xl font-semibold">{step.title}</h2>
                <p className="mt-2 text-muted-foreground">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>
      <CtaBand lang={lang} />
    </>
  );
}

export function ProductsPage({ lang }: { lang: Lang }) {
  const t = copy[lang].products;
  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
      <Section className="surface-light">
        <ul className="grid gap-6 lg:grid-cols-2">
          {t.list.map((product) => (
            <li key={product.name} className="reveal card-live rounded-lg border p-7">
              <p className="eyebrow">{product.category}</p>
              <h2 className="mt-3 text-3xl font-semibold">{product.name}</h2>
              <p className="mt-1 font-mono text-xs text-muted-foreground">{product.brand}</p>
              <p className="mt-4 text-muted-foreground">{product.text}</p>
              <p className="mt-6 text-sm font-semibold">{t.featuresLabel}</p>
              <CheckList items={product.features} className="mt-3 text-sm" />
              <div className="mt-7 flex flex-wrap gap-3">
                <ButtonLink to={paths.tvalia[lang]}>
                  {t.discover} {product.name}
                </ButtonLink>
                <ButtonAnchor href={mailto(copy[lang].tvalia.demoSubject)} variant="outline">
                  {t.demo}
                </ButtonAnchor>
              </div>
            </li>
          ))}
          <li className="rounded-lg border border-dashed p-7">
            <h2 className="text-xl font-semibold">{t.moreTitle}</h2>
            <p className="mt-3 text-muted-foreground">{t.moreText}</p>
            <p className="mt-6">
              <TextLink to={paths.contact[lang]}>{copy[lang].common.contactUs}</TextLink>
            </p>
          </li>
        </ul>
      </Section>
      <CtaBand lang={lang} />
    </>
  );
}
