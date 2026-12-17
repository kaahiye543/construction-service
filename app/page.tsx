import { company, serviceColumns, strengths } from "@/lib/site";

const services = serviceColumns.flat();

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="sticky top-0 z-10 border-b border-line bg-white/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-6 px-6 py-4">
          <a href="#top" className="flex items-center gap-3">
            <span className="block h-8 w-2 bg-brand" aria-hidden />
            <span className="font-display text-xl font-bold uppercase tracking-wide text-brand">
              {company.name}
            </span>
          </a>
          <nav className="flex items-center gap-5 text-sm font-semibold text-foreground">
            <a href="#services" className="hover:text-brand">
              Services
            </a>
            <a href="#about" className="hover:text-brand">
              About
            </a>
          </nav>
        </div>
      </header>

      <main id="top" className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-6">
        <section className="py-16 sm:py-24">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-muted">
            Professional staff and quality tools
          </p>
          <h1 className="mt-5 font-display text-6xl font-bold uppercase leading-[0.88] tracking-tight text-brand sm:text-8xl">
            Construction
            <br />
            Service
          </h1>
          <p className="mt-8 max-w-xl text-xl leading-8 text-foreground">
            {company.intro}
          </p>
          <a
            href="#services"
            className="mt-10 inline-flex items-center bg-brand px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
          >
            View our services
          </a>
        </section>

        <section id="services" className="scroll-mt-20 border-t border-line py-16">
          <div className="flex items-center gap-4">
            <span className="block h-14 w-3.5 shrink-0 bg-brand" aria-hidden />
            <h2 className="font-display text-4xl font-bold text-brand sm:text-5xl">
              Our Services:
            </h2>
          </div>

          <div className="mt-12 grid gap-x-16 gap-y-10 sm:grid-cols-2">
            {serviceColumns.map((column) => (
              <ul key={column[0]?.title} className="space-y-8">
                {column.map((service) => (
                  <li key={service.title} className="border-b border-line pb-8">
                    <h3 className="text-lg font-semibold">{service.title}</h3>
                    <p className="mt-1.5 max-w-sm leading-7 text-muted">
                      {service.summary}
                    </p>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </section>

        <section id="about" className="scroll-mt-20 border-t border-line py-16">
          <h2 className="font-display text-4xl font-bold text-brand sm:text-5xl">
            How we work
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8">{company.intro}</p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {strengths.map((item) => (
              <article key={item.title} className="bg-paper p-6">
                <div className="mb-4 h-1.5 w-10 bg-brand" aria-hidden />
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 leading-7 text-muted">{item.text}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-display text-2xl font-bold uppercase tracking-wide text-brand">
              {company.name}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
              Painting, carpentry, building, estimates, and home care.
            </p>
          </div>
          <ul className="flex max-w-md flex-wrap gap-x-4 gap-y-2 text-sm text-muted">
            {services.map((service) => (
              <li key={service.title}>{service.title}</li>
            ))}
          </ul>
        </div>
      </footer>
    </div>
  );
}
