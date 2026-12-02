import { Link } from "@tanstack/react-router";
import type { ReactNode, MouseEventHandler } from "react";
import { isPagePath } from "@/lib/site-pages";

interface SiteLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  title?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}

export function SiteLink({ href, children, ...props }: SiteLinkProps) {
  const internal = href.startsWith("https://christinaweigand.com/") || href.startsWith("/");
  if (internal) {
    const url = new URL(href, "https://christinaweigand.com");
    const path = url.pathname.replace(/\/$/, "") || "/";
    if (isPagePath(path)) {
      return <Link to={path} hash={url.hash.slice(1)} {...props}>{children}</Link>;
    }
  }
  return <a href={href} {...props}>{children}</a>;
}