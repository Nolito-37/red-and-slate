import { createFileRoute } from "@tanstack/react-router";

import { ServicesPage } from "@/components/site/pages-main";
import { pageHead } from "@/content/seo";

export const Route = createFileRoute("/services")({
  head: () => pageHead("services", "fr"),
  component: Page,
});

function Page() {
  return <ServicesPage lang="fr" />;
}
