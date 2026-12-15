import { SITE_CONFIG } from "@/content/site";
import { WhatsAppIcon } from "./ContactIcons";
import { ScalesIcon } from "./LegalTicker";

export default function Hero({ t }) {
  const london = SITE_CONFIG.contact.offices.london;
  const portraitSrc = SITE_CONFIG.images.chairmanPortrait;

  return (
    <section className="relative overflow-hidden bg-[#0D0D0D] text-white">
      {/* Subtle architectural / legal backdrop */}
      <img
        src={SITE_CONFIG.images.hero.src}
        alt=""
        aria-hidden="true"
        width={SITE_CONFIG.images.hero.width}
        height={SITE_CONFIG.images.hero.height}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0D0D0D] via-[#0D0D0D]/92 to-[#0D0D0D]/70"
      />
      {/* Subtle bronze radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-[#8B6B43]/15 blur-3xl animate-pulse"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pt-12 pb-16 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:pt-16 lg:pb-20">
        {/* Left Column */}
        <div className="motion-rise lg:col-span-7">
          {/* Sister concern notice */}
          <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-[#8B6B43]/50 bg-[#1A1A1A] px-4 py-1.5">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C5A47E] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C5A47E]" />
            </span>
            <p className="text-xs font-medium leading-snug text-[#E5D5C0]">
              {t.hero.sisterConcernBadge}
            </p>
          </div>

          <h1 className="mt-6 max-w-[18ch] font-heading text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.6rem]">
            <span>{t.hero.headingPart1} </span>
            <span className="text-[#9A7B52]">{t.hero.headingHighlight}</span>
            <span> {t.hero.headingPart2}</span>
          </h1>

          <p className="mt-6 max-w-xl text-sm leading-relaxed text-[#CCCCCC] sm:text-base">
            {t.hero.body}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={SITE_CONFIG.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md bg-[#8B6B43] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-black/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#745732]"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>{t.hero.secondaryCta}</span>
              <span className="sr-only">({t.contact.opensInNewTab})</span>
            </a>

            <a
              href={london.phoneHref}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#9A7B52] hover:bg-white/10"
            >
              <span>{t.hero.primaryCta}</span>
            </a>
          </div>

          {/* Bottom Trust Indicator Row (TopTier style) */}
          <div className="mt-10 flex flex-wrap items-center gap-5 border-t border-white/10 pt-6">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#0D0D0D] bg-[#8B6B43] text-xs font-bold text-white">
                  UK
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#0D0D0D] bg-[#1F1F1F] text-xs font-bold text-[#C5A47E]">
                  BD
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#0D0D0D] bg-white text-[#0D0D0D]">
                  <ScalesIcon className="h-4 w-4 animate-scales-sway" />
                </span>
              </div>
              <div>
                <p className="text-sm font-bold text-white">{t.hero.statHighlight}</p>
                <p className="text-xs text-[#AAAAAA]">{t.hero.statSub}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Barrister Portrait + Floating Credential Badge (TopTier style) */}
        <div className="motion-rise motion-delay-1 relative lg:col-span-5">
          {/* Floating Credential Badge */}
          <div className="animate-float-slow absolute -left-2 top-6 z-20 hidden rounded-xl border border-[#8B6B43]/60 bg-[#161616]/95 px-4 py-3 shadow-2xl backdrop-blur-md sm:block">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#C5A47E]">
              Lincoln&apos;s Inn • UK &amp; BD
            </p>
            <p className="mt-0.5 font-heading text-sm font-bold text-white">
              {t.chairman.name}
            </p>
            <p className="text-[11px] text-[#BBBBBB]">{t.chairman.role}</p>
          </div>

          <div className="relative mx-auto max-w-md overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#1A1A1A] to-[#0D0D0D] shadow-2xl">
            <img
              src={portraitSrc}
              alt={t.chairman.portraitAlt}
              width={600}
              height={750}
              className="aspect-[4/5] w-full object-cover object-top"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/70 to-transparent px-6 pb-5 pt-14">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#C5A47E]">
                {t.contact.londonOffice} &amp; {t.contact.dhakaOffice}
              </p>
              <p className="mt-1 font-heading text-lg font-bold text-white">
                {t.firmName}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
