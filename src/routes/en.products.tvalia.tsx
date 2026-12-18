import { createFileRoute } from "@tanstack/react-router";

import { TvaliaPage } from "@/components/site/pages-more";
import { pageHead } from "@/content/seo";

export const Route = createFileRoute("/en/products/tvalia")({
  head: () => pageHead("tvalia", "en"),
  component: Page,
});

function Page() {
  return <TvaliaPage lang="en" />;
}
