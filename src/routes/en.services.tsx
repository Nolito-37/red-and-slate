import { createFileRoute } from "@tanstack/react-router";

import { ServicesPage } from "@/components/site/pages-main";
import { pageHead } from "@/content/seo";

export const Route = createFileRoute("/en/services")({
  head: () => pageHead("services", "en"),
  component: Page,
});

function Page() {
  return <ServicesPage lang="en" />;
}
