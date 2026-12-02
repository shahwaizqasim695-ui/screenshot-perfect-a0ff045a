import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/content-page";
import { pageHead } from "@/lib/site-pages";

export const Route = createFileRoute("/category/newsletter")({
 head: () => pageHead("/category/newsletter"),
 component: () => <ContentPage path="/category/newsletter" />,
});
