import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/content-page";
import { pageHead } from "@/lib/site-pages";

export const Route = createFileRoute("/palace-of-the-twelve-pillars-trilogy")({
 head: () => pageHead("/palace-of-the-twelve-pillars-trilogy"),
 component: () => <ContentPage path="/palace-of-the-twelve-pillars-trilogy" />,
});
