import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/content-page";
import { pageHead } from "@/lib/site-pages";

export const Route = createFileRoute("/exploring-fantasy-worlds")({
 head: () => pageHead("/exploring-fantasy-worlds"),
 component: () => <ContentPage path="/exploring-fantasy-worlds" />,
});
