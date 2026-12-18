import { createFileRoute } from "@tanstack/react-router";

import { ProductsPage } from "@/components/site/pages-main";
import { pageHead } from "@/content/seo";

export const Route = createFileRoute("/nos-logiciels/")({
  head: () => pageHead("products", "fr"),
  component: Page,
});

function Page() {
  return <ProductsPage lang="fr" />;
}
