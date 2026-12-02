import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/content-page";
import { pageHead } from "@/lib/site-pages";

export const Route = createFileRoute("/category/faith")({
 head: () => pageHead("/category/faith"),
 component: () => <ContentPage path="/category/faith" />,
});
