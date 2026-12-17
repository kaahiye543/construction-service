import type { Metadata } from "next";
import { ContactChannels } from "@/components/contact/ContactChannels";
import { ContactForm } from "@/components/contact/ContactForm";
import { Container } from "@/components/layout/Container";
import { PageBanner } from "@/components/layout/PageBanner";
import { createPageMetadata } from "@/lib/metadata";
import { company, images } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Contact Us",
  description: `Contact ${company.name} by email or WhatsApp for construction, renovation, and real estate services.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageBanner
        title="Contact Us"
        description="Reach REDO by email or WhatsApp with your project requirements. You can also use the form below (delivery integration pending)."
        image={images.cta}
      />

      <section className="py-14 sm:py-20">
        <Container className="grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start lg:gap-10">
          <aside className="rounded-2xl border border-line bg-paper p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-brand-dark">
              Reach REDO
            </h2>
            <p className="mt-4 text-sm leading-7 text-muted">
              Use email or WhatsApp for enquiries and quotes. The form on this
              page opens WhatsApp with your project details pre-filled for
              number 0615204045.
            </p>
            <ContactChannels />
          </aside>
          <ContactForm />
        </Container>
      </section>
    </>
  );
}