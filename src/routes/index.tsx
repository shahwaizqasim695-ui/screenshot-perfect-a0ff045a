import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { OriginalContent } from "@/components/site/original-content";
import { SiteLink } from "@/components/site/site-link";
import home from "@/data/original-home.json";
import { pageHead } from "@/lib/site-pages";

export const Route = createFileRoute("/")({
  head: () => pageHead("/"),
  component: Index,
});

function Index() {
  return <main id="main-content" className="home-page">
    <section className="home-hero">
      <img className="hero-image" src={home.heroImage} alt="A dragon overlooking a mountain valley and castle at sunset" fetchPriority="high" />
      <div className="hero-shade" />
      <div className="hero-inner">
        <p className="hero-eyebrow"><span />{home.subheading}</p>
        <h1>{home.heading}</h1>
        <p className="hero-intro">{home.intro}</p>
        <Button asChild variant="hero"><SiteLink href="/palace-of-the-twelve-pillars-trilogy">Explore the Books <ArrowRight /></SiteLink></Button>
      </div>
      <div className="hero-bottom-rule" />
    </section>
    <section className="home-trilogy"><OriginalContent html={home.trilogy} /></section>
    <section className="home-worlds"><OriginalContent html={home.booksAndWorlds} /></section>
    <section className="home-author"><OriginalContent html={home.author} /></section>
    <section className="home-journal"><OriginalContent html={home.posts} /></section>
    <section className="home-faith"><OriginalContent html={home.faith} /></section>
    <section className="home-newsletter"><OriginalContent html={home.newsletter} /></section>
  </main>;
}
