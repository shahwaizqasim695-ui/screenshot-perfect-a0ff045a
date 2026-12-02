import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/content-page";
import { pageHead } from "@/lib/site-pages";

export const Route = createFileRoute("/category/uncategorized")({
 head: () => pageHead("/category/uncategorized"),
 component: () => <ContentPage path="/category/uncategorized" />,
});
