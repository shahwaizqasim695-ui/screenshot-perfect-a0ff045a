import footer from "@/data/original-footer.json";
import { OriginalContent } from "./original-content";

export function Footer() {
  return <OriginalContent className="site-footer" html={footer.html} />;
}