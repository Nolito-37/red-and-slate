import { createFileRoute } from "@tanstack/react-router";

import { TextPage } from "@/components/site/pages-more";
import { pageHead } from "@/content/seo";

export const Route = createFileRoute("/mentions-legales")({
  head: () => pageHead("legal", "fr"),
  component: Page,
});

function Page() {
  return <TextPage lang="fr" page="legal" />;
}
