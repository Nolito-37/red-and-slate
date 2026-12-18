import { createFileRoute } from "@tanstack/react-router";

import { ApproachPage } from "@/components/site/pages-main";
import { pageHead } from "@/content/seo";

export const Route = createFileRoute("/en/approach")({
  head: () => pageHead("approach", "en"),
  component: Page,
});

function Page() {
  return <ApproachPage lang="en" />;
}
