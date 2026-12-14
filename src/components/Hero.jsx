import { SITE_CONFIG } from "@/content/site";
import { EmailIcon, WhatsAppIcon } from "./ContactIcons";
import { ScalesIcon } from "./LegalTicker";

export default function Hero({ t }) {
  const london = SITE_CONFIG.contact.offices.london;

  return (
    <section className="relative overflow-hidden border-b border-[#E2E6ED] bg-gradient-to-br from-[#F7F5F0] via-white to-[#F2EFE8]">
      {/* Subtle architectural grid pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#1124420a_1px,transparent_1px),linear-gradient(to_bottom,#1124420a_1px,transparent_1px)] bg-[size:40px_40px]"
      />
      {/* Animated soft gold radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#B8964F]/10 blur-3xl animate-pulse"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
        <div className="motion-rise lg:col-span-7">
          {/* Sister concern badge */}
          <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-[#B8964F]/45 bg-white/90 px-3.5 py-1.5 shadow-xs backdrop-blur-xs">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#B8964F] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#7A5D22]" />
            </span>
            <p className="text-xs font-semibold leading-snug text-[#112442]">
              {t.hero.sisterConcernBadge}
            </p>
          </div>

          <p className="mt-6 inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#7A5D22]">
            <span
              aria-hidden="true"
              className="inline-block h-0.5 w-6 bg-[#B8964F]"
            />
            {t.hero.eyebrow}
          </p>

          <h1 className="mt-4 max-w-[16ch] text-4xl font-bold leading-[1.1] tracking-tight text-[#112442] sm:text-5xl lg:text-[3.5rem]">
            {t.hero.heading}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#2C3748] sm:text-lg">
            {t.hero.body}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={london.phoneHref}
              className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-lg bg-[#112442] px-6 py-3 text-base font-semibold text-white shadow-md shadow-[#112442]/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1A3560] hover:shadow-lg"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-5 w-5 shrink-0 fill-none stroke-current"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>{t.hero.primaryCta}</span>
            </a>

            <a
              href={SITE_CONFIG.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-lg border border-[#112442]/20 bg-white px-6 py-3 text-base font-semibold text-[#112442] shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#112442] hover:bg-[#F5F6F8]"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0 text-[#15803D]" />
              <span>{t.hero.secondaryCta}</span>
              <span className="sr-only">({t.contact.opensInNewTab})</span>
            </a>

            <a
              href={london.emailHref}
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-lg px-4 py-3 text-base font-semibold text-[#112442] underline decoration-[#B8964F] decoration-2 underline-offset-4 transition-colors hover:text-[#7A5D22]"
            >
              <EmailIcon className="h-5 w-5 shrink-0" />
              {t.hero.emailCta}
            </a>
          </div>
        </div>

        <div className="motion-rise motion-delay-1 relative lg:col-span-5">
          {/* Floating animated legal crest card */}
          <div className="animate-float-slow absolute -left-3 -top-4 z-20 hidden items-center gap-3 rounded-xl border border-[#E2E6ED] bg-white/95 px-4 py-3 shadow-lg shadow-[#112442]/10 backdrop-blur-md sm:flex">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#112442] text-[#E5CC91]">
              <ScalesIcon className="h-5 w-5 animate-scales-sway" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#112442]">
                {t.hero.statHighlight}
              </p>
              <p className="text-[11px] font-medium text-[#526075]">
                {t.hero.statSub}
              </p>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-[#E2E6ED] bg-[#112442] shadow-2xl shadow-[#112442]/15">
            <img
              src={SITE_CONFIG.images.hero.src}
              alt={t.hero.imageAlt}
              width={SITE_CONFIG.images.hero.width}
              height={SITE_CONFIG.images.hero.height}
              className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#112442]/95 via-[#112442]/70 to-transparent px-6 pb-6 pt-16 text-white sm:px-8 sm:pb-7">
              <div className="relative overflow-hidden pb-2">
                <div className="h-0.5 w-16 bg-[#B8964F]" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E5CC91]">
                {t.contact.londonOffice}
              </p>
              <p className="mt-1.5 font-heading text-xl font-bold sm:text-2xl">
                {t.firmName}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
