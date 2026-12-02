import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/content-page";
import { pageHead } from "@/lib/site-pages";

export const Route = createFileRoute("/author/admin")({
 head: () => pageHead("/author/admin"),
 component: () => <ContentPage path="/author/admin" />,
});
