import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/content-page";
import { pageHead } from "@/lib/site-pages";

export const Route = createFileRoute("/category/fantasy")({
 head: () => pageHead("/category/fantasy"),
 component: () => <ContentPage path="/category/fantasy" />,
});
