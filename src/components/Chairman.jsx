import { SITE_CONFIG } from "@/content/site";

export default function Chairman({ t }) {
  const portraitSrc = SITE_CONFIG.images.chairmanPortrait;

  return (
    <section
      id={SITE_CONFIG.sectionIds.chairman}
      aria-labelledby="chairman-heading"
      className="scroll-mt-20 border-b border-[#E5E0D8] bg-[#FAF8F5]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
        <div className="motion-rise grid items-center gap-10 rounded-2xl border border-[#E5E0D8] bg-white p-6 shadow-md shadow-black/5 sm:p-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            {portraitSrc ? (
              <div className="overflow-hidden rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] shadow-xs">
                <img
                  src={portraitSrc}
                  alt={t.chairman.portraitAlt}
                  width={600}
                  height={750}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>
            ) : (
              <div
                aria-label={t.chairman.placeholderBadge}
                className="flex aspect-[4/5] w-full flex-col items-center justify-center rounded-lg border border-dashed border-[#8B6B43] bg-[#FAF8F5] p-6 text-center"
              >
                <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#E5E0D8] bg-white p-3 shadow-xs">
                  <img
                    src={SITE_CONFIG.logo.src}
                    alt=""
                    width={56}
                    height={56}
                    className="h-14 w-14 object-contain opacity-85"
                  />
                </div>
                <span className="mt-5 inline-flex items-center rounded-full border border-[#8B6B43]/50 bg-white px-3 py-1 text-xs font-semibold text-[#141414]">
                  {t.chairman.placeholderBadge}
                </span>
                <p className="mt-3 max-w-[22ch] text-xs leading-relaxed text-[#555555]">
                  {t.chairman.placeholderNote}
                </p>
              </div>
            )}
          </div>

          <div className="lg:col-span-8">
            <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#8B6B43]">
              <span
                aria-hidden="true"
                className="inline-block h-0.5 w-6 bg-[#8B6B43]"
              />
              {t.chairman.eyebrow}
            </p>

            <h2
              id="chairman-heading"
              className="mt-3 text-2xl font-bold tracking-tight text-[#141414] sm:text-3xl"
            >
              {t.chairman.heading}
            </h2>

            <div className="mt-6 border-l-2 border-[#8B6B43] pl-4">
              <p className="font-heading text-xl font-bold text-[#141414] sm:text-2xl">
                {t.chairman.name}
              </p>
              <p className="mt-1 text-sm font-semibold text-[#666666]">
                {t.chairman.role}
              </p>
            </div>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#333333] sm:text-lg">
              {t.chairman.bio}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
