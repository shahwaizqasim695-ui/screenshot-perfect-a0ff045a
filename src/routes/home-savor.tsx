import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/content-page";
import { pageHead } from "@/lib/site-pages";

export const Route = createFileRoute("/home-savor")({
 head: () => pageHead("/home-savor"),
 component: () => <ContentPage path="/home-savor" />,
});
