import { SITE_CONFIG } from "@/content/site";

export default function FaqSection({ t }) {
  const faq = t.faq;

  return (
    <section
      id={SITE_CONFIG.sectionIds.faq}
      aria-labelledby="faq-heading"
      className="scroll-mt-20 border-b border-[#E2E6ED] bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="motion-rise lg:col-span-4">
            <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#7A5D22]">
              <span
                aria-hidden="true"
                className="inline-block h-0.5 w-6 bg-[#B8964F]"
              />
              {faq.eyebrow}
            </p>
            <h2
              id="faq-heading"
              className="mt-3 text-2xl font-bold tracking-tight text-[#112442] sm:text-3xl"
            >
              {faq.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#2C3748]">
              {faq.intro}
            </p>
          </div>

          <div className="motion-rise motion-delay-1 space-y-4 lg:col-span-8">
            {faq.items.map((item) => (
              <details
                key={item.question}
                className="group rounded-xl border border-[#E2E6ED] bg-[#F7F5F0]/60 transition-colors open:border-[#B8964F] open:bg-white open:shadow-sm"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left font-semibold text-[#112442] select-none">
                  <span className="text-base sm:text-lg">{item.question}</span>
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E2E6ED] bg-white text-[#112442] transition-transform duration-300 group-open:rotate-180 group-open:border-[#B8964F] group-open:bg-[#112442] group-open:text-white"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4 fill-none stroke-current"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </span>
                </summary>
                <div className="border-t border-[#E2E6ED]/70 px-6 pb-5 pt-4 text-sm leading-relaxed text-[#2C3748] sm:text-base">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
