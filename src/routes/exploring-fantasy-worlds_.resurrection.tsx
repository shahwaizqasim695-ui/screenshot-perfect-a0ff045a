import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/content-page";
import { pageHead } from "@/lib/site-pages";

export const Route = createFileRoute("/exploring-fantasy-worlds_/resurrection")({
 head: () => pageHead("/exploring-fantasy-worlds/resurrection"),
 component: ResurrectionPage,
});

function ResurrectionPage() {
 return <ContentPage path="/exploring-fantasy-worlds/resurrection" />;
}
