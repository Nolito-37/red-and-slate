import { createFileRoute } from "@tanstack/react-router";

import { AboutPage } from "@/components/site/pages-main";
import { pageHead } from "@/content/seo";

export const Route = createFileRoute("/en/about")({
  head: () => pageHead("about", "en"),
  component: Page,
});

function Page() {
  return <AboutPage lang="en" />;
}
