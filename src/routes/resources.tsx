import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/content-page";
import { pageHead } from "@/lib/site-pages";

export const Route = createFileRoute("/resources")({
 head: () => pageHead("/resources"),
 component: () => <ContentPage path="/resources" />,
});
