import { originalPage, type PagePath } from "@/lib/site-pages";
import { OriginalContent } from "./original-content";

export function ContentPage({ path }: { path: PagePath }) {
  const page = originalPage(path);
  const kind = path.startsWith("/category/") || path.startsWith("/author/") ? "archive" : path === "/palace-of-the-twelve-pillars-trilogy" ? "trilogy" : path === "/dragon-disciples" ? "dragons" : path === "/about" ? "about" : path === "/contact" ? "contact" : path.includes("exploring-fantasy-worlds") ? "glossary" : path === "/home-savor" ? "legacy" : "article";
  return <div id="main-content" className={`content-page content-page-${kind}`}><OriginalContent html={page.html} /></div>;
}