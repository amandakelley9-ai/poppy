"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Container } from "./ui";
import { Logo } from "./logo";
import { InstagramIcon } from "./social-icons";
import { site } from "@/content/site";

const nav = [
  { href: "/menu", label: "Menu" },
  { href: "/catering", label: "Catering" },
  { href: "/find-us", label: "Find Us" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [lastPathname, setLastPathname] = useState(pathname);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);
  // `trailingSlash` makes the pathname "/menu/", while the links say "/menu".
  const currentPath = pathname.replace(/(.)\/$/, "$1");

  // Any navigation closes the panel, including browser back and forward.
  // Links also close it on click, which covers a link to the current page.
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  // While the panel is open: lock scroll behind it, close on Escape, and close
  // when the viewport reaches `lg`. The panel and its toggle are both hidden
  // from there up, so staying open would leave the page locked with no way out.
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onDesktop = () => {
      if (desktop.matches) setOpen(false);
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onDesktop);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-cream/90 backdrop-blur-md">
      <Container>
        <div className="flex h-[72px] items-center justify-between gap-2 sm:gap-4">
          <Link
            href="/"
            onClick={close}
            className="flex min-h-[44px] shrink-0 items-center"
            aria-label="Poppy Crêpes — Crêperie & Café, home"
          >
            <Logo className="h-7 text-[0.95rem] max-[359px]:h-6 max-[359px]:text-[0.8rem] sm:h-8 sm:text-base" />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {nav.map((item) => {
                const active = currentPath === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-sm font-medium transition-colors hover:text-poppy ${
                        active ? "text-poppy" : "text-ink"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            {/* The handle only earns its width from md up; below that the
                glyph carries the link and the label would crowd the CTA. Under
                390px there is no room for the glyph at a 44px tap size either,
                and the menu panel and footer both carry the link. */}
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Poppy Crêpes on Instagram, ${site.social.instagramHandle}`}
              className="hidden min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 px-1 text-sm min-[390px]:inline-flex font-medium text-ink transition-colors hover:text-poppy"
            >
              <InstagramIcon size={18} />
              <span className="hidden md:inline">
                {site.social.instagramHandle}
              </span>
            </a>

            <Link
              href="/book"
              onClick={close}
              className="inline-flex min-h-[44px] items-center rounded-[10px] bg-poppy px-4 text-sm font-semibold text-cream transition-colors hover:bg-poppy-hover sm:px-5"
            >
              <span className="hidden sm:inline">Book an Event</span>
              <span className="sm:hidden">Book</span>
            </Link>

            <button
              ref={toggle}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex size-11 items-center justify-center rounded-[10px] border border-hairline text-ink lg:hidden"
            >
              {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
            </button>
          </div>
        </div>
      </Container>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="border-t border-hairline bg-cream lg:hidden"
        >
          <Container>
            <ul className="flex flex-col py-2">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={currentPath === item.href ? "page" : undefined}
                    className="flex min-h-[52px] items-center border-b border-hairline/60 text-lg font-medium last:border-0"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="md:hidden">
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={close}
                  className="flex min-h-[52px] items-center gap-2 border-b border-hairline/60 text-lg font-medium last:border-0"
                >
                  <InstagramIcon size={20} />
                  {site.social.instagramHandle}
                </a>
              </li>
            </ul>
          </Container>
        </nav>
      )}
    </header>
  );
}
