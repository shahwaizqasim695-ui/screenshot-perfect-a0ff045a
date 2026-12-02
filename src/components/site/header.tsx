import { useEffect, useRef, useState } from "react";
import { useLocation } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteLink } from "./site-link";

const navigation = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Contact Us", "/contact"],
  ["Palace of the Twelve Pillars Trilogy", "/palace-of-the-twelve-pillars-trilogy"],
  ["Dragon Disciples", "/dragon-disciples"],
  ["Substack", "https://christinaweigand.substack.com/"],
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = useLocation({ select: location => location.pathname });
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    menuRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); triggerRef.current?.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return <header className="site-header">
    <a className="skip-link" href="#main-content">Skip to content</a>
    <div className="header-inner">
      <SiteLink href="/" className="wordmark">Christina <span>Weigand</span></SiteLink>
      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.map(([label, href]) => <SiteLink key={href} href={href} className={`nav-link ${pathname.replace(/\/$/, "") === href || (pathname === "/" && href === "/") ? "active" : ""}`}>{label}</SiteLink>)}
      </nav>
      <Button asChild variant="editorial" className="header-join"><SiteLink href="https://christinaweigand.substack.com/">Join the Adventure Today! <ArrowUpRight /></SiteLink></Button>
      <Button ref={triggerRef} className="menu-trigger" variant="ghost" size="icon" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button>
    </div>
    {open && <div ref={menuRef} id="mobile-navigation" className="mobile-navigation">
      <nav aria-label="Mobile navigation">{navigation.map(([label, href]) => <SiteLink href={href} key={href} onClick={() => setOpen(false)}>{label}<ArrowUpRight /></SiteLink>)}</nav>
      <Button asChild variant="editorial"><SiteLink href="https://christinaweigand.substack.com/">Join the Adventure Today! <ArrowUpRight /></SiteLink></Button>
    </div>}
  </header>;
}