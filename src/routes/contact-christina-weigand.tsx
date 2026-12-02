import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/content-page";
import { pageHead } from "@/lib/site-pages";

export const Route = createFileRoute("/contact-christina-weigand")({
 head: () => pageHead("/contact-christina-weigand"),
 component: () => <ContentPage path="/contact-christina-weigand" />,
});
