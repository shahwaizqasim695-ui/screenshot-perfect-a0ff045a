import parse, { domToReact, Element, type DOMNode, type HTMLReactParserOptions } from "html-react-parser";
import { Button } from "@/components/ui/button";
import { SiteLink } from "./site-link";
import dimensions from "@/data/image-dimensions.json";

const imageSizes: Record<string, { width: number; height: number }> = dimensions;
function childNodes(node: Element) {
  return node.children.filter((child): child is DOMNode => child.type !== "cdata" && child.type !== "root");
}

const options: HTMLReactParserOptions = {
  replace(node) {
    if (!(node instanceof Element)) return undefined;
    if (node.name === "img") {
      const src = node.attribs['src'] ?? "";
      const size = imageSizes[src];
      return <img src={src} alt={node.attribs['alt'] ?? ""} className={node.attribs['class']} hidden={Object.hasOwn(node.attribs, 'hidden')} width={size?.width} height={size?.height} loading="lazy" decoding="async" />;
    }
    if (node.name === "p" && node.children.some(child => child.type === "text" && child.data === "About Christina Weigand: Author")) {
      return <h1 className="about-title">{domToReact(childNodes(node), options)}</h1>;
    }
    if (node.name === "a") {
      const href = node.attribs['href'];
      const children = domToReact(childNodes(node), options);
      if (!href || node.attribs['data-original-incomplete']) {
        return <span className={node.attribs['class']} title="Original link has no destination">{children}</span>;
      }
      const className = node.attribs['class'] ?? "";
      const link = <SiteLink href={href} className={className}>{children}</SiteLink>;
      if (className.includes("wp-block-button__link")) return <Button asChild variant="editorial">{link}</Button>;
      return link;
    }
    if (node.name === "button") {
      return <Button variant="editorial" type={node.attribs['type'] === "submit" ? "submit" : "button"}>{domToReact(childNodes(node), options)}</Button>;
    }
    return undefined;
  },
};

export function OriginalContent({ html, className = "" }: { html: string; className?: string }) {
  return <div className={`original-content ${className}`}>{parse(html, options)}</div>;
}