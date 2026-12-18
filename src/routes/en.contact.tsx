import { createFileRoute } from "@tanstack/react-router";

import { ContactPage } from "@/components/site/pages-more";
import { pageHead } from "@/content/seo";

export const Route = createFileRoute("/en/contact")({
  head: () => pageHead("contact", "en"),
  component: Page,
});

function Page() {
  return <ContactPage lang="en" />;
}
