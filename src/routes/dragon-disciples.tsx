import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/content-page";
import { pageHead } from "@/lib/site-pages";

export const Route = createFileRoute("/dragon-disciples")({
 head: () => pageHead("/dragon-disciples"),
 component: () => <ContentPage path="/dragon-disciples" />,
});
