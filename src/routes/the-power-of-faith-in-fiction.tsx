import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/content-page";
import { pageHead } from "@/lib/site-pages";

export const Route = createFileRoute("/the-power-of-faith-in-fiction")({
 head: () => pageHead("/the-power-of-faith-in-fiction"),
 component: () => <ContentPage path="/the-power-of-faith-in-fiction" />,
});
