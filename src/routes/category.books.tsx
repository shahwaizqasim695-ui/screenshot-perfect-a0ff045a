import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/content-page";
import { pageHead } from "@/lib/site-pages";

export const Route = createFileRoute("/category/books")({
 head: () => pageHead("/category/books"),
 component: () => <ContentPage path="/category/books" />,
});
