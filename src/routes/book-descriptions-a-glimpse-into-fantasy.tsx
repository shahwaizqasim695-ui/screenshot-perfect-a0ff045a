import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/content-page";
import { pageHead } from "@/lib/site-pages";

export const Route = createFileRoute("/book-descriptions-a-glimpse-into-fantasy")({
 head: () => pageHead("/book-descriptions-a-glimpse-into-fantasy"),
 component: () => <ContentPage path="/book-descriptions-a-glimpse-into-fantasy" />,
});
