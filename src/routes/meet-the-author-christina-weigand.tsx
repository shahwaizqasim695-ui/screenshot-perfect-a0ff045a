import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/content-page";
import { pageHead } from "@/lib/site-pages";

export const Route = createFileRoute("/meet-the-author-christina-weigand")({
 head: () => pageHead("/meet-the-author-christina-weigand"),
 component: () => <ContentPage path="/meet-the-author-christina-weigand" />,
});
