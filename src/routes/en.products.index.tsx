import { createFileRoute } from "@tanstack/react-router";

import { ProductsPage } from "@/components/site/pages-main";
import { pageHead } from "@/content/seo";

export const Route = createFileRoute("/en/products/")({
  head: () => pageHead("products", "en"),
  component: Page,
});

function Page() {
  return <ProductsPage lang="en" />;
}
