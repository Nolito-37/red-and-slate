import { createFileRoute } from "@tanstack/react-router";

import { HomePage } from "@/components/site/pages-main";
import { pageHead } from "@/content/seo";

export const Route = createFileRoute("/en/")({
  head: () => pageHead("home", "en"),
  component: Page,
});

function Page() {
  return <HomePage lang="en" />;
}
