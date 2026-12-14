import { SITE_CONFIG } from "@/content/site";
import { WhatsAppIcon } from "./ContactIcons";

export default function CompanyFormation({ t }) {
  const cf = t.companyFormation;
  const london = SITE_CONFIG.contact.offices.london;

  return (
    <section
      id={SITE_CONFIG.sectionIds.companyFormation}
      aria-labelledby="company-formation-heading"
      className="relative scroll-mt-20 overflow-hidden border-b border-[#1E3A66] bg-[#112442] text-white"
    >
      {/* Subtle animated ambient background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-[#B8964F]/10 blur-3xl animate-pulse"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-[#1E3A66]/50 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left column: Value prop & WhatsApp CTA */}
          <div className="motion-rise lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E5CC91]/35 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-[#E5CC91]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22C55E]" />
              </span>
              {cf.whatsappBadge}
            </div>

            <p className="mt-5 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#E5CC91]">
              <span
                aria-hidden="true"
                className="inline-block h-0.5 w-6 bg-[#B8964F]"
              />
              {cf.eyebrow}
            </p>

            <h2
              id="company-formation-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              {cf.heading}
            </h2>

            <p className="mt-2 text-base font-medium text-[#E5CC91]">
              {cf.subtitle}
            </p>

            <p className="mt-5 text-base leading-relaxed text-[#D7E0EE]">
              {cf.body}
            </p>

            <div className="mt-8 rounded-xl border border-[#B8964F]/35 bg-white/5 p-5 backdrop-blur-xs">
              <p className="text-sm font-semibold text-[#E5CC91]">
                {cf.whatsappPrompt}
              </p>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row lg:flex-col">
                <a
                  href={SITE_CONFIG.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-lg bg-[#16A34A] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#15803D]"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  <span>{cf.whatsappCta}</span>
                  <span className="sr-only">({t.contact.opensInNewTab})</span>
                </a>
                <a
                  href={london.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#E5CC91] hover:bg-white/15"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>{cf.londonWhatsappCta}</span>
                  <span className="sr-only">({t.contact.opensInNewTab})</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right column: 4 Highlight Bento Cards */}
          <div className="motion-rise motion-delay-1 grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {cf.highlights.map((item, idx) => (
              <article
                key={item.title}
                className="group relative overflow-hidden rounded-xl border border-white/15 bg-white/[0.06] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#B8964F]/60 hover:bg-white/[0.1]"
              >
                <div
                  aria-hidden="true"
                  className="mb-4 flex items-center justify-between"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#B8964F]/20 text-sm font-bold text-[#E5CC91]">
                    0{idx + 1}
                  </span>
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5 text-[#22C55E] transition-transform duration-300 group-hover:scale-110"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#D7E0EE]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Process Stepper */}
        <div className="mt-14 border-t border-white/15 pt-12">
          <h3 className="font-heading text-xl font-bold text-white sm:text-2xl">
            {cf.processHeading}
          </h3>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {cf.steps.map((s) => (
              <div
                key={s.step}
                className="relative rounded-xl border border-white/10 bg-[#0D1B33]/80 p-5 transition-colors hover:border-[#B8964F]/50"
              >
                <span className="inline-block font-heading text-2xl font-bold text-[#E5CC91]">
                  {s.step}
                </span>
                <h4 className="mt-2 text-base font-bold text-white">
                  {s.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#C7D0DE]">
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
