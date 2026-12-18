import { createFileRoute } from "@tanstack/react-router";

import { AboutPage } from "@/components/site/pages-main";
import { pageHead } from "@/content/seo";

export const Route = createFileRoute("/a-propos")({
  head: () => pageHead("about", "fr"),
  component: Page,
});

function Page() {
  return <AboutPage lang="fr" />;
}
