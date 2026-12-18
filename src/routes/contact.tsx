import { createFileRoute } from "@tanstack/react-router";

import { ContactPage } from "@/components/site/pages-more";
import { pageHead } from "@/content/seo";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("contact", "fr"),
  component: Page,
});

function Page() {
  return <ContactPage lang="fr" />;
}
