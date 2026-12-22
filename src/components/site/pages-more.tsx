import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { copy } from "@/content/copy";
import { company, mailto, type Lang } from "@/content/site";

import { ContactForm } from "./ContactForm";
import { TvaliaDashboard } from "./TvaliaDashboard";
import { ButtonAnchor, CheckList, Container, CtaBand, PageHero, Section, SectionHeading } from "./ui";

export function TvaliaPage({ lang }: { lang: Lang }) {
  const t = copy[lang].tvalia;
  const cta = (
    <div className="flex flex-wrap gap-3">
      <ButtonAnchor href={mailto(t.demoSubject)}>{t.ctaDemo}</ButtonAnchor>
      <ButtonAnchor href={mailto(t.trialSubject)} variant="outline">
        {t.ctaTrial}
      </ButtonAnchor>
    </div>
  );

  return (
    <>
      <div className="relative overflow-hidden border-b bg-grid">
        <div aria-hidden="true" className="aurora" />
        <Container className="relative grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-2">
          <div>
            <p className="font-mono text-sm text-muted-foreground">{t.brand}</p>
            <h1 className="mt-4 text-4xl font-semibold text-balance sm:text-5xl">
              <span className="eyebrow block text-sm">{t.kicker}</span>
              <span className="mt-3 block">{t.title}</span>
            </h1>
            {t.lead.map((paragraph) => (
              <p key={paragraph} className="mt-4 max-w-xl text-muted-foreground">
                {paragraph}
              </p>
            ))}
            <div className="mt-8">{cta}</div>
          </div>
          <div>
            <TvaliaDashboard lang={lang} />
            <p className="mt-3 text-sm text-muted-foreground">{t.demoNote}</p>
          </div>
        </Container>
      </div>

      <Section className="surface-light">
        <SectionHeading eyebrow={t.problemEyebrow} title={t.problemTitle} lead={t.problemLead} />
        <CheckList items={t.problems} className="mt-8 max-w-2xl" />
        <p className="mt-8 max-w-2xl border-l-2 border-primary pl-4 font-medium">{t.problemEnd}</p>
      </Section>

      <Section>
        <SectionHeading eyebrow={t.howEyebrow} title={t.howTitle} />
        <ol className="mt-10 grid gap-6 lg:grid-cols-3">
          {t.steps.map((step, index) => (
            <li key={step.title} className="reveal card-live rounded-lg border p-6">
              <p className="font-mono text-sm text-brand">0{index + 1}</p>
              <h3 className="mt-3 text-xl font-semibold">{step.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{step.text}</p>
              {step.items.length > 0 ? <CheckList items={step.items} className="mt-4 text-sm" /> : null}
            </li>
          ))}
        </ol>
      </Section>

      <Section className="surface-light">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow={t.featuresEyebrow} title={t.featuresTitle} />
            <CheckList items={t.features} className="mt-8" />
          </div>
          <div className="surface-dark content-start rounded-lg border p-7">
            <p className="eyebrow">{t.controlEyebrow}</p>
            <h2 className="mt-3 text-3xl font-semibold">{t.controlTitle}</h2>
            <CheckList items={t.controls} className="mt-6" />
          </div>
        </div>
      </Section>

      <Section>
        <div className="max-w-2xl border-l-2 border-primary pl-6 sm:pl-10">
          <p className="eyebrow">{t.trialEyebrow}</p>
          <h2 className="mt-3 text-3xl font-semibold text-balance sm:text-4xl">{t.trialTitle}</h2>
          {t.trialText.map((paragraph) => (
            <p key={paragraph} className="mt-4 text-muted-foreground">
              {paragraph}
            </p>
          ))}
          <p className="mt-4 font-semibold">{t.trialBadge}</p>
          <div className="mt-8">{cta}</div>
          <p className="mt-6 text-sm text-muted-foreground">{t.pricing}</p>
        </div>
      </Section>
    </>
  );
}

export function ContactPage({ lang }: { lang: Lang }) {
  const t = copy[lang].contact;
  const c = copy[lang].common;

  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
      <Section className="surface-light">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <h2 className="text-2xl font-semibold">{t.detailsTitle}</h2>
            <ul className="mt-6 grid gap-5">
              <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                <Mail aria-hidden="true" className="mt-1 size-5 text-brand" />
                <div>
                  <p className="text-sm text-muted-foreground">{t.email}</p>
                  <a href={`mailto:${company.email}`} className="font-medium underline underline-offset-4">
                    {company.email}
                  </a>
                </div>
              </li>
              <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                <Phone aria-hidden="true" className="mt-1 size-5 text-brand" />
                <div>
                  <p className="text-sm text-muted-foreground">{t.phone}</p>
                  <a href={company.phoneHref} className="font-medium underline underline-offset-4">
                    {company.phoneDisplay}
                  </a>
                </div>
              </li>
              <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                <MapPin aria-hidden="true" className="mt-1 size-5 text-brand" />
                <div>
                  <p className="text-sm text-muted-foreground">{t.locationLabel}</p>
                  <p className="font-medium">{c.location}</p>
                </div>
              </li>
            </ul>
            <div className="mt-8">
              <ButtonAnchor href={company.whatsappHref} variant="outline" external>
                <MessageCircle aria-hidden="true" className="size-4" />
                {t.whatsappText}
              </ButtonAnchor>
            </div>
          </div>

          <ContactForm lang={lang} />
        </div>

        <div className="mt-12">
          <iframe
            title={t.mapTitle}
            src="https://www.openstreetmap.org/export/embed.html?bbox=-7.75%2C33.50%2C-7.45%2C33.65&layer=mapnik"
            loading="lazy"
            referrerPolicy="no-referrer"
            sandbox="allow-scripts"
            className="h-80 w-full rounded-lg border"
          />
          <p className="mt-2 text-sm text-muted-foreground">{t.mapCredit}</p>
        </div>
      </Section>
    </>
  );
}

export function TextPage({ lang, page }: { lang: Lang; page: "legal" | "privacy" }) {
  const t = copy[lang][page];
  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} />
      <Section className="surface-light">
        <div className="grid max-w-3xl gap-10">
          {t.sections.map((section) => (
            <div key={section.heading}>
              <h2 className="text-2xl font-semibold">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </div>
          ))}
        </div>
      </Section>
      <CtaBand lang={lang} />
    </>
  );
}
