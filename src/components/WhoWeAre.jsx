import { SITE_CONFIG } from "@/content/site";
import { ScalesIcon } from "./LegalTicker";

export default function WhoWeAre({ t }) {
  const w = t.whoWeAre;

  return (
    <section aria-labelledby="who-we-are-heading" className="overflow-hidden">
      {/* Top Dark Obsidian Band (Screenshot 4 style) */}
      <div className="relative bg-[#0D0D0D] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,#8B6B4326,transparent_55%)]"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-16">
          {/* Left: Lady Justice visual accent */}
          <div className="motion-rise flex justify-center lg:col-span-4">
            <div className="relative w-56 overflow-hidden rounded-2xl border border-[#8B6B43]/35 bg-white p-2 shadow-2xl sm:w-64">
              <img
                src={SITE_CONFIG.images.ladyJustice.src}
                alt={w.imageAlt}
                width={SITE_CONFIG.images.ladyJustice.width}
                height={SITE_CONFIG.images.ladyJustice.height}
                loading="lazy"
                className="aspect-[3/4] w-full rounded-xl object-cover"
              />
            </div>
          </div>

          {/* Right: About Cromwell Law Chambers + Chairman Highlight Card */}
          <div className="motion-rise motion-delay-1 lg:col-span-8">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              <span>{w.darkHeadingPart1} </span>
              <span className="text-[#9A7B52]">{w.darkHeadingHighlight}</span>{" "}
              <span>{w.darkHeadingPart2}</span>
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#CCCCCC] sm:text-base">
              {w.darkBody}
            </p>

            {/* White Horizontal Barrister Card */}
            <div className="mt-7 flex flex-col gap-4 rounded-xl bg-[#EFECE6] p-4 text-[#141414] shadow-xl sm:flex-row sm:items-center sm:p-5">
              <img
                src={SITE_CONFIG.images.chairmanPortrait}
                alt={t.chairman.portraitAlt}
                width={96}
                height={96}
                loading="lazy"
                className="h-20 w-20 shrink-0 rounded-lg object-cover object-top shadow-xs"
              />
              <div>
                <p className="font-heading text-lg font-bold text-[#8B6B43]">
                  {t.chairman.name}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#333333] sm:text-sm">
                  {t.chairman.role} — {t.about.leadership}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom White Band with Faint Watermark + Rotating Text Ring (Screenshot 5 style) */}
      <div className="relative border-b border-[#E5E0D8] bg-white py-16 sm:py-22">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Content */}
          <div className="motion-rise lg:col-span-7">
            <p
              aria-hidden="true"
              className="select-none font-heading text-4xl font-black uppercase tracking-[0.06em] text-[#141414]/[0.14] sm:text-6xl"
            >
              {w.watermark}
            </p>

            <div className="-mt-2 inline-flex items-center gap-2 rounded-full border border-[#E5E0D8] bg-[#FAF8F5] px-3.5 py-1 text-xs font-semibold text-[#141414] shadow-2xs">
              <ScalesIcon className="h-3.5 w-3.5 text-[#8B6B43]" />
              <span>{w.eyebrow}</span>
            </div>

            <h3
              id="who-we-are-heading"
              className="mt-4 font-heading text-2xl font-bold leading-snug tracking-tight text-[#141414] sm:text-3xl lg:text-4xl"
            >
              {w.mainHeading}
            </h3>

            {/* 2 Feature Boxes */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="flex items-center gap-3.5 rounded-xl border border-dashed border-[#D8D0C5] bg-[#FAF8F5]/60 p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#8B6B43] text-white">
                  <ScalesIcon className="h-5 w-5" />
                </span>
                <p className="font-heading text-sm font-bold text-[#141414] sm:text-base">
                  {w.feature1Title}
                </p>
              </div>

              <div className="flex items-center gap-3.5 rounded-xl border border-dashed border-[#D8D0C5] bg-[#FAF8F5]/60 p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#8B6B43] text-white">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5 fill-none stroke-current"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                </span>
                <p className="font-heading text-sm font-bold text-[#141414] sm:text-base">
                  {w.feature2Title}
                </p>
              </div>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-[#333333] sm:text-base">
              {w.body1}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#333333] sm:text-base">
              {w.body2}
            </p>
          </div>

          {/* Right: Sand Backdrop + Framed Lady Justice + Rotating Circular Text SVG */}
          <div className="motion-rise motion-delay-1 relative flex justify-center lg:col-span-5">
            <div className="relative p-4 sm:p-6">
              <div
                aria-hidden="true"
                className="absolute inset-y-0 right-0 w-3/4 rounded-2xl bg-[#EBD9C5]/65"
              />
              {/* Rotating Circular Text Ring */}
              <svg
                aria-hidden="true"
                viewBox="0 0 200 200"
                className="pointer-events-none absolute -left-4 top-2 z-20 h-32 w-32 animate-spin-slow text-[#141414]/80 sm:h-36 sm:w-36"
              >
                <defs>
                  <path
                    id="justice-ring-path"
                    d="M 100, 100 m -74, 0 a 74,74 0 1,1 148,0 a 74,74 0 1,1 -148,0"
                  />
                </defs>
                <text className="fill-current text-[11px] font-bold uppercase tracking-[0.22em]">
                  <textPath href="#justice-ring-path">{w.ringText}</textPath>
                </text>
              </svg>

              <div className="relative z-10 overflow-hidden rounded-xl border border-[#E5E0D8] bg-white p-2 shadow-xl">
                <img
                  src={SITE_CONFIG.images.ladyJustice.src}
                  alt={w.imageAlt}
                  width={SITE_CONFIG.images.ladyJustice.width}
                  height={SITE_CONFIG.images.ladyJustice.height}
                  loading="lazy"
                  className="aspect-[3/4] w-64 rounded-lg object-cover sm:w-72"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
