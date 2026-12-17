"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { Logo } from "@/components/layout/Logo";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { mainNav, services } from "@/lib/site";

function navLinkClass(isActive: boolean, mobile = false) {
  const mobileStyles = mobile
    ? " block rounded-lg px-3 py-3 text-sm font-semibold hover:bg-paper"
    : " rounded-md px-3 py-2 text-sm font-semibold";
  return `${mobileStyles} transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${
    isActive ? "text-brand" : "text-foreground"
  }`;
}

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const servicesMenuId = useId();

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 6);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  function closeMenus() {
    setMobileOpen(false);
    setDesktopServicesOpen(false);
    setMobileServicesOpen(false);
  }

  const isServicesActive =
    pathname === "/services" || pathname.startsWith("/services/");

  return (
    <header
      className={`sticky top-0 z-50 border-b border-line/80 bg-white/92 backdrop-blur-md transition-shadow duration-200 ${
        scrolled ? "shadow-sm shadow-brand-dark/5" : ""
      }`}
    >
      <Container>
        <div className="flex h-16 items-center justify-between gap-3 lg:h-[4.25rem] lg:gap-4">
          <Logo priority onNavigate={closeMenus} />

          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Primary"
          >
            {mainNav.map((item) => {
              if (item.href === "/services") {
                return (
                  <div
                    key={item.href}
                    className="group relative"
                    onMouseEnter={() => setDesktopServicesOpen(true)}
                    onMouseLeave={() => setDesktopServicesOpen(false)}
                  >
                    <button
                      type="button"
                      className={`${navLinkClass(isServicesActive)} flex items-center gap-1`}
                      aria-expanded={desktopServicesOpen}
                      aria-controls={servicesMenuId}
                      onClick={() => setDesktopServicesOpen((v) => !v)}
                    >
                      {item.label}
                      <span aria-hidden className="text-xs opacity-60">
                        ▾
                      </span>
                    </button>
                    {desktopServicesOpen ? (
                    <div
                      id={servicesMenuId}
                      className="absolute left-0 top-full z-50 pt-1 motion-safe:animate-dropdown before:absolute before:-top-1 before:left-0 before:right-0 before:h-2 before:content-['']"
                    >
                      <ul className="w-72 rounded-xl border border-line bg-white p-2 shadow-lg shadow-brand-dark/5">
                        {services.map((service) => (
                          <li key={service.slug}>
                            <Link
                              href={`/services/${service.slug}`}
                              onClick={closeMenus}
                              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-paper hover:text-brand"
                            >
                              {service.title}
                            </Link>
                          </li>
                        ))}
                        <li className="mt-1 border-t border-line pt-1">
                          <Link
                            href="/services"
                            onClick={closeMenus}
                            className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-brand"
                          >
                            View all services
                          </Link>
                        </li>
                      </ul>
                    </div>
                    ) : null}
                  </div>
                );
              }

              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenus}
                  className={navLinkClass(isActive)}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
            <ButtonLink
              href="/contact"
              className="ml-3 !py-2.5"
              onClick={closeMenus}
            >
              Get a Quote
            </ButtonLink>
          </nav>

          <div className="flex items-center gap-2 lg:hidden">
            <ButtonLink
              href="/contact"
              className="!px-3 !py-2 text-xs"
              onClick={closeMenus}
            >
              Quote
            </ButtonLink>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              onClick={() => setMobileOpen((v) => !v)}
            >
              <span className="sr-only">{mobileOpen ? "Close menu" : "Open menu"}</span>
              <span aria-hidden className="text-lg leading-none">
                {mobileOpen ? "✕" : "☰"}
              </span>
            </button>
          </div>
        </div>
      </Container>

      {mobileOpen ? (
        <div
          id="mobile-nav"
          className="border-t border-line bg-white lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <Container className="py-4">
            <ul className="flex flex-col gap-1">
              {mainNav.map((item) => {
                if (item.href === "/services") {
                  return (
                    <li key={item.href}>
                      <button
                        type="button"
                        className={`flex w-full items-center justify-between px-3 py-3 text-left ${navLinkClass(isServicesActive, true)}`}
                        aria-expanded={mobileServicesOpen}
                        aria-current={isServicesActive ? "page" : undefined}
                        onClick={() => setMobileServicesOpen((v) => !v)}
                      >
                        Services
                        <span aria-hidden>{mobileServicesOpen ? "−" : "+"}</span>
                      </button>
                      {mobileServicesOpen ? (
                        <ul className="mb-2 ml-2 border-l border-line pl-3">
                          {services.map((service) => (
                            <li key={service.slug}>
                              <Link
                                href={`/services/${service.slug}`}
                                onClick={closeMenus}
                                className="block rounded-md px-3 py-2.5 text-sm text-muted hover:text-brand"
                              >
                                {service.title}
                              </Link>
                            </li>
                          ))}
                          <li>
                            <Link
                              href="/services"
                              onClick={closeMenus}
                              className="block rounded-md px-3 py-2.5 text-sm font-semibold text-brand"
                            >
                              All services
                            </Link>
                          </li>
                        </ul>
                      ) : null}
                    </li>
                  );
                }

                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeMenus}
                      className={navLinkClass(isActive, true)}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4">
              <ButtonLink
                href="/contact"
                className="w-full"
                onClick={closeMenus}
              >
                Get a Quote
              </ButtonLink>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}