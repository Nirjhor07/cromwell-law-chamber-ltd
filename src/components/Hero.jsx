import { SITE_CONFIG } from "@/content/site";
import { EmailIcon, WhatsAppIcon } from "./ContactIcons";

export default function Hero({ t }) {
  const london = SITE_CONFIG.contact.offices.london;

  return (
    <section className="border-b border-[#E2E6ED] bg-[#F7F5F0]">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
        <div className="motion-rise lg:col-span-7">
          <p className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#7A5D22]">
            <span
              aria-hidden="true"
              className="inline-block h-0.5 w-6 bg-[#B8964F]"
            />
            {t.hero.eyebrow}
          </p>

          <h1 className="mt-5 max-w-[15ch] text-4xl font-bold leading-[1.12] tracking-tight text-[#112442] sm:text-5xl lg:text-6xl">
            {t.hero.heading}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#2C3748] sm:text-lg">
            {t.hero.body}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={london.phoneHref}
              className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-md bg-[#112442] px-6 py-3 text-base font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#1A3560] hover:shadow-md"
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
              href={london.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-md border border-[#112442]/25 bg-white px-6 py-3 text-base font-semibold text-[#112442] transition-colors hover:border-[#112442] hover:bg-[#F5F6F8]"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span>{t.hero.secondaryCta}</span>
              <span className="sr-only">({t.contact.opensInNewTab})</span>
            </a>
            <a
              href={london.emailHref}
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-md px-4 py-3 text-base font-semibold text-[#112442] underline decoration-[#B8964F] decoration-2 underline-offset-4 transition-colors hover:text-[#7A5D22]"
            >
              <EmailIcon className="h-5 w-5 shrink-0" />
              {t.hero.emailCta}
            </a>
          </div>
        </div>

        <div className="motion-rise motion-delay-1 lg:col-span-5">
          <div className="relative overflow-hidden rounded-xl border border-[#E2E6ED] bg-[#F5F6F8] shadow-xl shadow-[#112442]/10">
            <img
              src={SITE_CONFIG.images.hero.src}
              alt={t.hero.imageAlt}
              width={SITE_CONFIG.images.hero.width}
              height={SITE_CONFIG.images.hero.height}
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#112442]/95 via-[#112442]/65 to-transparent px-6 pb-6 pt-16 text-white sm:px-8 sm:pb-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E5CC91]">
                {t.contact.londonOffice}
              </p>
              <p className="mt-2 font-heading text-xl font-bold sm:text-2xl">
                {t.firmName}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
