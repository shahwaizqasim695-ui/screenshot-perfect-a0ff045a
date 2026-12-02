import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/content-page";
import { pageHead } from "@/lib/site-pages";

export const Route = createFileRoute("/meet-the-characters")({
 head: () => pageHead("/meet-the-characters"),
 component: () => <ContentPage path="/meet-the-characters" />,
});
