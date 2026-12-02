import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/content-page";
import { pageHead } from "@/lib/site-pages";

export const Route = createFileRoute("/hello-world")({
 head: () => pageHead("/hello-world"),
 component: () => <ContentPage path="/hello-world" />,
});
