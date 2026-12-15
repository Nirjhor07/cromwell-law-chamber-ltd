import { SITE_CONFIG } from "@/content/site";
import { EmailIcon, WhatsAppIcon } from "./ContactIcons";
import { ScalesIcon } from "./LegalTicker";

function PillarIcon({ index }) {
  if (index === 0) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

export default function About({ t }) {
  const london = SITE_CONFIG.contact.offices.london;

  return (
    <section
      id={SITE_CONFIG.sectionIds.about}
      aria-labelledby="about-heading"
      className="scroll-mt-20 border-b border-[#E5E0D8] bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Welcome Pill, Two-Tone Heading, Drop Cap, Quote, CTA */}
          <div className="motion-rise lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E0D8] bg-[#FAF8F5] px-3.5 py-1.5 text-xs font-semibold text-[#141414]">
              <ScalesIcon className="h-3.5 w-3.5 text-[#8B6B43]" />
              <span>{t.firmName}</span>
            </div>

            <h2
              id="about-heading"
              className="mt-5 font-heading text-3xl font-bold leading-[1.15] tracking-tight text-[#141414] sm:text-4xl"
            >
              <span className="block">{t.about.eyebrow}.</span>
              <span className="block text-[#8B6B43]">{t.about.heading}</span>
            </h2>

            <p className="mt-6 text-sm leading-relaxed text-[#333333] first-letter:float-left first-letter:mr-3 first-letter:font-heading first-letter:text-5xl first-letter:font-bold first-letter:leading-none first-letter:text-[#141414] sm:text-base">
              {t.about.intro}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-[#333333] sm:text-base">
              {t.about.leadership}
            </p>

            <div className="mt-6 flex items-start gap-3 border-l-2 border-[#8B6B43] pl-4">
              <span
                aria-hidden="true"
                className="font-heading text-4xl leading-none text-[#CCCCCC]"
              >
                &ldquo;
              </span>
              <div>
                <p className="font-heading text-sm font-bold leading-relaxed text-[#141414] sm:text-base">
                  {t.about.quote.replace(/^"|"$/g, "")}
                </p>
                <p className="mt-1.5 text-xs font-semibold text-[#8B6B43]">
                  — {t.chairman.name}
                </p>
              </div>
            </div>

            <a
              href={`#${SITE_CONFIG.sectionIds.contact}`}
              className="mt-7 inline-flex min-h-[46px] items-center justify-center rounded-md bg-[#8B6B43] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#745732]"
            >
              {t.about.cta}
            </a>
          </div>

          {/* Right Column: Overlapping 3-Card Vision/Mission/Approach Stack + Photo & Connect Overlay */}
          <div className="motion-rise motion-delay-1 relative lg:col-span-7">
            <div className="relative flex flex-col items-stretch sm:flex-row">
              {/* Stacked 3 Cards */}
              <div className="relative z-10 flex flex-col justify-center gap-0 sm:w-[55%] sm:py-4">
                {t.about.pillars.map((pillar, idx) => {
                  const isDark = idx === 1;
                  return (
                    <article
                      key={pillar.title}
                      className={`relative border p-6 transition-transform duration-300 hover:z-20 hover:-translate-y-0.5 ${
                        isDark
                          ? "border-[#141414] bg-[#141414] text-white shadow-xl"
                          : "border-[#E5E0D8] bg-white text-[#141414] shadow-md"
                      }`}
                    >
                      {/* Overlapping Circular Icon Badge */}
                      <span
                        aria-hidden="true"
                        className={`absolute -left-4 top-6 hidden h-9 w-9 items-center justify-center rounded-full border-2 shadow-sm sm:flex ${
                          isDark
                            ? "border-[#141414] bg-[#FAF8F5] text-[#141414]"
                            : "border-white bg-[#141414] text-white"
                        }`}
                      >
                        <PillarIcon index={idx} />
                      </span>

                      <h3
                        className={`font-heading text-lg font-bold ${
                          isDark ? "text-white" : "text-[#141414]"
                        }`}
                      >
                        {pillar.title}
                      </h3>
                      <p
                        className={`mt-2 text-xs leading-relaxed sm:text-sm ${
                          isDark ? "text-[#D4D4D4]" : "text-[#444444]"
                        }`}
                      >
                        {pillar.description}
                      </p>
                    </article>
                  );
                })}
              </div>

              {/* Right Portrait/Library Photo + "let's connect" Dark Glass Overlay */}
              <div className="relative min-h-[380px] overflow-hidden rounded-b-xl border border-[#E5E0D8] bg-[#141414] shadow-xl sm:-ml-4 sm:w-[49%] sm:rounded-xl">
                <img
                  src={SITE_CONFIG.images.about.src}
                  alt={t.about.imageAlt}
                  width={SITE_CONFIG.images.about.width}
                  height={SITE_CONFIG.images.about.height}
                  loading="lazy"
                  className="h-full w-full object-cover opacity-85"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/30 to-transparent"
                />

                {/* "let's connect" Dark Box */}
                <div className="absolute inset-x-4 bottom-4 rounded-xl border border-white/15 bg-[#121212]/90 p-4 text-white backdrop-blur-md">
                  <div className="space-y-1.5 text-xs">
                    <a
                      href={SITE_CONFIG.contact.phoneHref}
                      dir="ltr"
                      className="block font-medium text-[#E5E0D8] hover:text-[#C5A47E]"
                    >
                      {SITE_CONFIG.contact.phoneDisplay}
                    </a>
                    <a
                      href={london.phoneHref}
                      dir="ltr"
                      className="block font-medium text-[#E5E0D8] hover:text-[#C5A47E]"
                    >
                      {london.phoneDisplay}
                    </a>
                    <a
                      href={london.emailHref}
                      className="block truncate font-medium text-[#E5E0D8] hover:text-[#C5A47E]"
                    >
                      {london.email}
                    </a>
                  </div>

                  <p className="mt-3 font-heading text-base font-bold text-white">
                    {t.contact.eyebrow}
                  </p>
                  <div className="mt-2.5 flex items-center gap-2">
                    <a
                      href={SITE_CONFIG.contact.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="WhatsApp"
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#141414] transition-colors hover:bg-[#8B6B43] hover:text-white"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={london.emailHref}
                      aria-label="Email"
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#141414] transition-colors hover:bg-[#8B6B43] hover:text-white"
                    >
                      <EmailIcon className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={SITE_CONFIG.contact.facebookHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook"
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[11px] font-bold text-[#141414] transition-colors hover:bg-[#8B6B43] hover:text-white"
                    >
                      f
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
