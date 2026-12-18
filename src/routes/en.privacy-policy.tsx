import { createFileRoute } from "@tanstack/react-router";

import { TextPage } from "@/components/site/pages-more";
import { pageHead } from "@/content/seo";

export const Route = createFileRoute("/en/privacy-policy")({
  head: () => pageHead("privacy", "en"),
  component: Page,
});

function Page() {
  return <TextPage lang="en" page="privacy" />;
}
