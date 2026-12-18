import { createFileRoute } from "@tanstack/react-router";

import { TvaliaPage } from "@/components/site/pages-more";
import { pageHead } from "@/content/seo";

export const Route = createFileRoute("/nos-logiciels/tvalia")({
  head: () => pageHead("tvalia", "fr"),
  component: Page,
});

function Page() {
  return <TvaliaPage lang="fr" />;
}
