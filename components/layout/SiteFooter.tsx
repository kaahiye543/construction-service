import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Logo } from "@/components/layout/Logo";
import { FooterContact } from "@/components/contact/ContactChannels";
import { company, contact, mainNav, services } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-brand-dark text-white">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="rounded-lg bg-white p-3 inline-block">
              <Logo />
            </div>
            <p className="mt-5 max-w-md text-sm leading-7 text-white/80">
              {company.intro}
            </p>
            <FooterContact />
            {contact.address ? (
              <p className="mt-2 text-sm text-white/90">{contact.address}</p>
            ) : null}
            {contact.social.length > 0 ? (
              <ul className="mt-4 flex flex-wrap gap-3">
                {contact.social.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="text-sm font-semibold text-white/90 underline-offset-4 hover:underline"
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white/70">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/85 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white/70">
              Services
            </h2>
            <ul className="mt-4 space-y-2">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-sm text-white/85 transition-colors hover:text-white [overflow-wrap:anywhere]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/15 pt-6 text-sm text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {company.copyrightYear} {company.legalName}. All rights reserved.
          </p>
          <p>{company.tagline}</p>
        </div>
      </Container>
    </footer>
  );
}