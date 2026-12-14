import { SITE_CONFIG } from "@/content/site";

export default function PracticeAreas({ t }) {
  return (
    <section
      id={SITE_CONFIG.sectionIds.practiceAreas}
      aria-labelledby="practice-areas-heading"
      className="scroll-mt-20 border-b border-[#E2E6ED] bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="motion-rise lg:col-span-7">
            <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#7A5D22]">
              <span
                aria-hidden="true"
                className="inline-block h-0.5 w-6 bg-[#B8964F]"
              />
              {t.practiceAreas.eyebrow}
            </p>
            <h2
              id="practice-areas-heading"
              className="mt-3 text-2xl font-bold tracking-tight text-[#112442] sm:text-3xl"
            >
              {t.practiceAreas.heading}
            </h2>
            <p className="mt-3 max-w-2xl text-base text-[#2C3748]">
              {t.practiceAreas.intro}
            </p>
          </div>

          <div className="motion-rise motion-delay-1 lg:col-span-5">
            <div className="overflow-hidden rounded-lg border border-[#E2E6ED] bg-[#F5F6F8]">
              <img
                src={SITE_CONFIG.images.practiceHighlight.src}
                alt={t.practiceAreas.imageAlt}
                width={SITE_CONFIG.images.practiceHighlight.width}
                height={SITE_CONFIG.images.practiceHighlight.height}
                loading="lazy"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.practiceAreas.items.map((area, index) => (
            <article
              key={area.id}
              className={`practice-card motion-rise relative flex flex-col justify-between overflow-hidden rounded-xl border p-6 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1.5 hover:shadow-lg ${
                index === 0
                  ? "border-[#112442] bg-[#112442] text-white shadow-md"
                  : index === 1
                    ? "border-[#B8964F] bg-[#F7F5F0] shadow-sm"
                    : "border-[#E2E6ED] bg-white shadow-xs hover:border-[#B8964F]/60"
              }`}
            >
              {index === 0 && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-1 overflow-hidden bg-white/10"
                >
                  <div className="h-full w-1/2 bg-gradient-to-r from-transparent via-[#E5CC91] to-transparent animate-shimmer-gold" />
                </div>
              )}
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span
                    aria-hidden="true"
                    className="inline-block h-1 w-10 rounded-full bg-[#B8964F]"
                  />
                  {index === 0 ? (
                    <span className="rounded-full border border-[#E5CC91]/40 bg-white/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#E5CC91]">
                      {t.practiceAreas.primaryLabel}
                    </span>
                  ) : (
                    <span className="text-xs font-semibold tabular-nums text-[#526075]">
                      0{index + 1}
                    </span>
                  )}
                </div>
                <h3
                  className={`text-lg font-bold ${
                    index === 0 ? "text-white" : "text-[#112442]"
                  }`}
                >
                  {area.title}
                </h3>
                <p
                  className={`mt-2.5 text-sm leading-relaxed sm:text-base ${
                    index === 0 ? "text-white/80" : "text-[#2C3748]"
                  }`}
                >
                  {area.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <a
            href={`#${SITE_CONFIG.sectionIds.contact}`}
            className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#112442] bg-white px-5 py-2.5 text-sm font-semibold text-[#112442] transition-colors hover:bg-[#112442] hover:text-white"
          >
            {t.practiceAreas.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
