import { createFileRoute } from "@tanstack/react-router";

import { TextPage } from "@/components/site/pages-more";
import { pageHead } from "@/content/seo";

export const Route = createFileRoute("/en/legal-notice")({
  head: () => pageHead("legal", "en"),
  component: Page,
});

function Page() {
  return <TextPage lang="en" page="legal" />;
}
