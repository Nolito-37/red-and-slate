import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { FormEvent } from "react";

import { copy } from "@/content/copy";
import { company, mailto, type Lang } from "@/content/site";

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
      <div className="border-b bg-grid">
        <Container className="grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2">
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
            <li key={step.title} className="rounded-lg border bg-card p-6">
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

const fieldClass =
  "mt-2 block w-full rounded-md border border-input bg-card px-3 py-2.5 text-base text-foreground";

function readField(data: FormData, name: string): string {
  const value = data.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export function ContactPage({ lang }: { lang: Lang }) {
  const t = copy[lang].contact;
  const c = copy[lang].common;

  // No server: the form builds an email in the visitor's own email app.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const lines = [
      readField(data, "message"),
      "",
      `${t.name}: ${readField(data, "name")}`,
      `${t.emailField}: ${readField(data, "email")}`,
      readField(data, "company"),
      readField(data, "phone"),
    ].filter((line, index) => index < 4 || line !== "");
    window.location.href = mailto(readField(data, "subject"), lines.join("\n"));
  }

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

          <form onSubmit={handleSubmit} className="rounded-lg border bg-card p-6 sm:p-8">
            <h2 className="text-2xl font-semibold">{t.formTitle}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{t.formHint}</p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-medium">
                {t.name}
                <input name="name" type="text" required maxLength={100} autoComplete="name" className={fieldClass} />
              </label>
              <label className="block text-sm font-medium">
                {t.company}
                <input name="company" type="text" maxLength={100} autoComplete="organization" className={fieldClass} />
              </label>
              <label className="block text-sm font-medium">
                {t.emailField}
                <input name="email" type="email" required maxLength={255} autoComplete="email" className={fieldClass} />
              </label>
              <label className="block text-sm font-medium">
                {t.phoneField}
                <input name="phone" type="tel" maxLength={30} autoComplete="tel" className={fieldClass} />
              </label>
              <label className="block text-sm font-medium sm:col-span-2">
                {t.subject}
                <select name="subject" className={fieldClass}>
                  {t.subjects.map((subject) => (
                    <option key={subject}>{subject}</option>
                  ))}
                </select>
              </label>
              <label className="block text-sm font-medium sm:col-span-2">
                {t.message}
                <textarea name="message" required minLength={10} maxLength={2000} rows={6} className={fieldClass} />
              </label>
            </div>
            <button
              type="submit"
              className="mt-6 inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-strong"
            >
              {t.submit}
            </button>
          </form>
        </div>

        <div className="mt-12">
          <iframe
            title={t.mapTitle}
            src="https://www.openstreetmap.org/export/embed.html?bbox=-7.75%2C33.50%2C-7.45%2C33.65&layer=mapnik"
            loading="lazy"
            referrerPolicy="no-referrer"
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
