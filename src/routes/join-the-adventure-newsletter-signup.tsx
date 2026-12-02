import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/content-page";
import { pageHead } from "@/lib/site-pages";

export const Route = createFileRoute("/join-the-adventure-newsletter-signup")({
 head: () => pageHead("/join-the-adventure-newsletter-signup"),
 component: () => <ContentPage path="/join-the-adventure-newsletter-signup" />,
});
