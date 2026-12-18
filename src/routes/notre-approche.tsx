import { createFileRoute } from "@tanstack/react-router";

import { ApproachPage } from "@/components/site/pages-main";
import { pageHead } from "@/content/seo";

export const Route = createFileRoute("/notre-approche")({
  head: () => pageHead("approach", "fr"),
  component: Page,
});

function Page() {
  return <ApproachPage lang="fr" />;
}
