import { SITE_CONFIG } from "@/content/site";
import { EmailIcon, WhatsAppIcon } from "./ContactIcons";

export default function Contact({ t }) {
  const c = t.contact;
  const dhaka = SITE_CONFIG.contact.offices.dhaka;
  const london = SITE_CONFIG.contact.offices.london;
  const methods = [
    {
      id: "phone",
      label: c.items.phoneLabel,
      details: SITE_CONFIG.contact.phoneDisplay,
      href: SITE_CONFIG.contact.phoneHref,
      action: c.items.phoneAction,
    },
    {
      id: "whatsapp",
      label: c.items.whatsappLabel,
      details: c.items.whatsappDetails,
      href: SITE_CONFIG.contact.whatsappHref,
      action: c.items.whatsappAction,
      external: true,
    },
    {
      id: "email",
      label: c.items.emailLabel,
      details: SITE_CONFIG.contact.email,
      href: SITE_CONFIG.contact.emailHref,
      action: c.items.emailAction,
    },
    {
      id: "facebook",
      label: c.items.facebookLabel,
      details: c.items.facebookDetails,
      href: SITE_CONFIG.contact.facebookHref,
      action: c.items.facebookAction,
      external: true,
    },
  ];

  return (
    <section
      id={SITE_CONFIG.sectionIds.contact}
      aria-labelledby="contact-heading"
      className="scroll-mt-20 bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        {/* Top Consultation CTA Banner */}
        <div className="mb-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#8B6B43]/50 bg-gradient-to-r from-[#0D0D0D] via-[#171717] to-[#0D0D0D] p-7 text-white shadow-xl sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C5A47E]">
              {c.eyebrow}
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-white sm:text-3xl">
              {c.bannerHeading}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#CCCCCC] sm:text-base">
              {c.bannerBody}
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a
              href={SITE_CONFIG.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#8B6B43] px-5 py-2.5 text-sm font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#745732]"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span>{c.items.whatsappAction}</span>
              <span className="sr-only">({c.opensInNewTab})</span>
            </a>
            <a
              href={SITE_CONFIG.contact.emailHref}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#E5CC91] hover:bg-white/15"
            >
              <EmailIcon className="h-5 w-5 shrink-0" />
              <span>{c.items.emailAction}</span>
            </a>
          </div>
        </div>

        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#8B6B43]">
            <span
              aria-hidden="true"
              className="inline-block h-0.5 w-6 bg-[#8B6B43]"
            />
            {c.eyebrow}
          </p>
          <h2
            id="contact-heading"
            className="mt-3 text-2xl font-bold tracking-tight text-[#141414] sm:text-3xl"
          >
            {c.heading}
          </h2>
          <p className="mt-3 text-base text-[#333333]">{c.intro}</p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {methods.map((method) => (
            <article
              key={method.id}
              className="contact-card motion-rise flex min-h-[180px] flex-col rounded-xl border border-[#E5E0D8] bg-white p-5 shadow-xs transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-[#8B6B43] hover:shadow-md"
            >
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#666666]">
                {method.label}
              </h3>
              <p
                dir={
                  method.id === "phone" || method.id === "email"
                    ? "ltr"
                    : undefined
                }
                className={`mt-3 text-sm leading-relaxed text-[#555555] ${
                  method.id === "phone"
                    ? "text-base font-bold text-[#141414] sm:text-lg"
                    : method.id === "email"
                      ? "break-all font-semibold text-[#141414]"
                      : ""
                }`}
              >
                {method.details}
              </p>
              <a
                href={method.href}
                target={method.external ? "_blank" : undefined}
                rel={method.external ? "noopener noreferrer" : undefined}
                className="group mt-auto inline-flex min-h-[42px] w-fit items-center justify-center gap-2 rounded-md bg-[#141414] px-4 py-2 text-sm font-semibold text-white transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#8B6B43] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B6B43]"
              >
                {method.id === "whatsapp" && (
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                )}
                {method.id === "email" && (
                  <EmailIcon className="h-5 w-5 shrink-0" />
                )}
                <span>{method.action}</span>
                {method.external && (
                  <>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      ↗
                    </span>
                    <span className="sr-only">({c.opensInNewTab})</span>
                  </>
                )}
              </a>
            </article>
          ))}
        </div>

        <div className="mt-14">
          <h3 className="font-heading text-xl font-bold text-[#141414] sm:text-2xl">
            {c.locationsHeading}
          </h3>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <article className="rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8B6B43]">
                {c.dhakaOffice}
              </p>
              <h4 className="mt-3 text-lg font-bold text-[#141414]">
                {c.items.addressLabel}
              </h4>
              <address className="mt-2 min-h-14 not-italic text-base leading-relaxed text-[#333333]">
                {dhaka.address}
              </address>
              <div className="mt-5 grid gap-3 border-t border-[#E5E0D8] pt-5 text-sm">
                <a
                  href={dhaka.phoneHref}
                  dir="ltr"
                  className="inline-flex min-h-[36px] items-center gap-2 font-semibold text-[#141414] hover:text-[#8B6B43]"
                >
                  <span className="text-[#666666]">{c.items.phoneLabel}:</span>
                  {dhaka.phoneDisplay}
                </a>
                <a
                  href={dhaka.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-2 font-semibold text-[#141414] hover:text-[#8B6B43]"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  {c.items.whatsappAction}
                  <span className="sr-only">({c.opensInNewTab})</span>
                </a>
                <a
                  href={dhaka.emailHref}
                  className="inline-flex min-h-[36px] items-center gap-2 break-all font-semibold text-[#141414] hover:text-[#8B6B43]"
                >
                  <EmailIcon className="h-4 w-4 shrink-0" />
                  {dhaka.email}
                </a>
              </div>
              <a
                href={SITE_CONFIG.contact.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#141414] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#8B6B43]"
              >
                <span>{c.items.directionsAction}</span>
                <span aria-hidden="true">↗</span>
                <span className="sr-only">({c.opensInNewTab})</span>
              </a>
            </article>

            <article className="rounded-xl border border-[#8B6B43]/50 bg-white p-6 shadow-md shadow-black/5 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8B6B43]">
                {c.londonOffice}
              </p>
              <address className="mt-3 min-h-14 not-italic text-lg font-semibold leading-relaxed text-[#141414]">
                {london.address}
              </address>
              <div className="mt-5 grid gap-3 border-t border-[#E5E0D8] pt-5 text-sm">
                <a
                  href={london.phoneHref}
                  dir="ltr"
                  className="inline-flex min-h-[36px] items-center gap-2 font-semibold text-[#141414] hover:text-[#8B6B43]"
                >
                  <span className="text-[#666666]">{c.items.phoneLabel}:</span>
                  {london.phoneDisplay}
                </a>
                <a
                  href={london.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-2 font-semibold text-[#141414] hover:text-[#8B6B43]"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  {c.items.whatsappAction}
                  <span className="sr-only">({c.opensInNewTab})</span>
                </a>
                <a
                  href={london.emailHref}
                  className="inline-flex min-h-[36px] items-center gap-2 break-all font-semibold text-[#141414] hover:text-[#8B6B43]"
                >
                  <EmailIcon className="h-4 w-4 shrink-0" />
                  {london.email}
                </a>
              </div>
              <a
                href={london.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#141414]/25 bg-white px-4 py-2.5 text-sm font-semibold text-[#141414] transition-colors hover:border-[#8B6B43] hover:bg-[#FAF8F5]"
              >
                <span>{c.items.directionsAction}</span>
                <span aria-hidden="true">↗</span>
                <span className="sr-only">({c.opensInNewTab})</span>
              </a>
            </article>
          </div>
        </div>

        <div className="mt-14 border-t border-[#E5E0D8] pt-12">
          <h3 className="font-heading text-xl font-bold text-[#141414] sm:text-2xl">
            {t.footer.usefulLinksHeading}
          </h3>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {SITE_CONFIG.usefulLinks.map((link) => {
              const info = t.footer.usefulLinks[link.id];
              return (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#8B6B43] hover:bg-white hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#141414] group-hover:text-[#8B6B43]">
                        {link.displayUrl}
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-sm font-semibold text-[#8B6B43] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      >
                        ↗
                      </span>
                    </div>
                    {info && (
                      <>
                        <p className="mt-2 text-sm font-semibold text-[#333333]">
                          {info.label}
                        </p>
                        <p className="mt-1 text-xs text-[#666666]">
                          {info.description}
                        </p>
                      </>
                    )}
                  </div>
                  <span className="sr-only">({c.opensInNewTab})</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
