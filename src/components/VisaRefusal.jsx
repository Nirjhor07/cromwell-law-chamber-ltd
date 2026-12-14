import { SITE_CONFIG } from "@/content/site";
import { EmailIcon, WhatsAppIcon } from "./ContactIcons";
import { ScalesIcon } from "./LegalTicker";

export default function VisaRefusal({ t }) {
  const vr = t.visaRefusal;

  return (
    <section
      id={SITE_CONFIG.sectionIds.visaRefusal}
      aria-labelledby="visa-refusal-heading"
      className="relative scroll-mt-20 overflow-hidden border-b border-[#E2E6ED] bg-gradient-to-br from-[#FFFDF9] via-white to-[#F7F5F0]"
    >
      {/* Top gold shimmer accent line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1 overflow-hidden bg-[#E2E6ED]/60"
      >
        <div className="h-full w-1/3 bg-gradient-to-r from-transparent via-[#B8964F] to-transparent animate-shimmer-gold" />
      </div>

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-[#B8964F]/45 bg-white p-6 shadow-xl shadow-[#112442]/8 sm:p-10 lg:p-12">
          {/* Decorative corner glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#B8964F]/10 blur-3xl"
          />

          <div className="relative grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left content */}
            <div className="motion-rise lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#B8964F]/50 bg-[#F7F5F0] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#7A5D22]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#B8964F] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#7A5D22]" />
                </span>
                {vr.badge}
              </div>

              <p className="mt-5 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#7A5D22]">
                <span
                  aria-hidden="true"
                  className="inline-block h-0.5 w-6 bg-[#B8964F]"
                />
                {vr.eyebrow}
              </p>

              <h2
                id="visa-refusal-heading"
                className="mt-3 text-3xl font-bold tracking-tight text-[#112442] sm:text-4xl"
              >
                {vr.heading}
              </h2>

              <p className="mt-4 text-base leading-relaxed text-[#2C3748] sm:text-lg">
                {vr.body}
              </p>

              <div className="mt-7 rounded-xl border border-[#E2E6ED] bg-[#F7F5F0]/80 p-5">
                <p className="text-sm font-semibold text-[#112442]">
                  {vr.consultationPrompt}
                </p>
                <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a
                    href={SITE_CONFIG.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-[#16A34A] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#15803D] hover:shadow-md"
                  >
                    <WhatsAppIcon className="h-5 w-5 shrink-0" />
                    <span>{vr.whatsappCta}</span>
                    <span className="sr-only">({t.contact.opensInNewTab})</span>
                  </a>
                  <a
                    href={SITE_CONFIG.contact.emailHref}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-[#112442] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1A3560] hover:shadow-md"
                  >
                    <EmailIcon className="h-5 w-5 shrink-0" />
                    <span>{vr.emailCta}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right 2x2 grid */}
            <div className="motion-rise motion-delay-1 grid gap-4 sm:grid-cols-2 lg:col-span-6">
              {vr.highlights.map((item, idx) => (
                <article
                  key={item.title}
                  className="group flex flex-col justify-between rounded-xl border border-[#E2E6ED] bg-[#F7F5F0]/55 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#B8964F] hover:bg-white hover:shadow-md"
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#112442] text-[#E5CC91] transition-transform duration-300 group-hover:scale-105">
                        <ScalesIcon className="h-4 w-4 animate-scales-sway" />
                      </span>
                      <span className="text-xs font-bold tabular-nums text-[#7A5D22]">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-[#112442]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#2C3748]">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
