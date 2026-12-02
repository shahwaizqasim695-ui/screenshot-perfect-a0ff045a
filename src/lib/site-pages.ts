import originalPages from "@/data/original-pages.json";

export const pagePaths = [
  "/",
  "/about",
  "/author/admin",
  "/book-descriptions-a-glimpse-into-fantasy",
  "/category/biography",
  "/category/books",
  "/category/contact",
  "/category/faith",
  "/category/fantasy",
  "/category/newsletter",
  "/category/uncategorized",
  "/contact",
  "/contact-christina-weigand",
  "/dragon-disciples",
  "/exploring-fantasy-worlds",
  "/exploring-fantasy-worlds/resurrection",
  "/hello-world",
  "/home-savor",
  "/join-the-adventure-newsletter-signup",
  "/meet-the-author-christina-weigand",
  "/meet-the-characters",
  "/palace-of-the-twelve-pillars-trilogy",
  "/resources",
  "/shop",
  "/the-power-of-faith-in-fiction"
] as const;
export type PagePath = (typeof pagePaths)[number];
export function isPagePath(value: string): value is PagePath { return pagePaths.some(path => path === value); }
export function originalPage(path: PagePath) { return originalPages[path]; }
export function pageHead(path: PagePath) {
 const page = originalPage(path);
 return { meta: [ { title: `${page.title} | Christina Weigand` }, { name: "description", content: page.description }, { property: "og:title", content: `${page.title} | Christina Weigand` }, { property: "og:description", content: page.description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" } ] };
}
