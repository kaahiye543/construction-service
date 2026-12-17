import Link from "next/link";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { contact, getWhatsAppUrl } from "@/lib/site";

export function ContactChannels() {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <div className="mt-6 space-y-5">
      <ul className="space-y-3 text-sm text-foreground">
        <li>
          <span className="font-semibold text-brand-dark">Email: </span>
          <a
            href={`mailto:${contact.email}`}
            className="break-all text-brand underline-offset-4 hover:underline"
          >
            {contact.email}
          </a>
        </li>
        <li>
          <span className="font-semibold text-brand-dark">WhatsApp: </span>
          <a
            href={whatsappUrl}
            className="text-brand underline-offset-4 hover:underline"
            rel="noopener noreferrer"
            target="_blank"
          >
            {contact.whatsapp.display}
          </a>
        </li>
      </ul>
      <p className="text-sm leading-7 text-muted">
        For a quick response, send a custom message on WhatsApp with your
        project details.
      </p>
      <ButtonLink
        href={whatsappUrl}
        className="w-full sm:w-auto"
        variant="ghost"
      >
        Message on WhatsApp
      </ButtonLink>
      <p className="text-xs leading-6 text-muted">
        Facebook and TikTok links will be added when available.
      </p>
    </div>
  );
}

export function FooterContact() {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <ul className="mt-5 space-y-2 text-sm text-white/90">
      <li>
        Email:{" "}
        <a
          href={`mailto:${contact.email}`}
          className="break-all underline underline-offset-4 hover:text-white"
        >
          {contact.email}
        </a>
      </li>
      <li>
        WhatsApp:{" "}
        <Link
          href={whatsappUrl}
          className="underline underline-offset-4 hover:text-white"
          rel="noopener noreferrer"
          target="_blank"
        >
          {contact.whatsapp.display}
        </Link>
      </li>
    </ul>
  );
}