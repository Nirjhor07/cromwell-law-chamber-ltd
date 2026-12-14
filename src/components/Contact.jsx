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
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#7A5D22]">
            <span
              aria-hidden="true"
              className="inline-block h-0.5 w-6 bg-[#B8964F]"
            />
            {c.eyebrow}
          </p>
          <h2
            id="contact-heading"
            className="mt-3 text-2xl font-bold tracking-tight text-[#112442] sm:text-3xl"
          >
            {c.heading}
          </h2>
          <p className="mt-3 text-base text-[#2C3748]">{c.intro}</p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {methods.map((method) => (
            <article
              key={method.id}
              className="contact-card motion-rise flex min-h-[180px] flex-col rounded-lg border border-[#E2E6ED] bg-white p-5 shadow-xs transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-[#B8964F] hover:shadow-md"
            >
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#526075]">
                {method.label}
              </h3>
              <p
                dir={
                  method.id === "phone" || method.id === "email"
                    ? "ltr"
                    : undefined
                }
                className={`mt-3 text-sm leading-relaxed text-[#526075] ${
                  method.id === "phone"
                    ? "text-base font-bold text-[#112442] sm:text-lg"
                    : method.id === "email"
                      ? "break-all font-semibold text-[#112442]"
                      : ""
                }`}
              >
                {method.details}
              </p>
              <a
                href={method.href}
                target={method.external ? "_blank" : undefined}
                rel={method.external ? "noopener noreferrer" : undefined}
                className="group mt-auto inline-flex min-h-[42px] w-fit items-center justify-center gap-2 rounded-md bg-[#112442] px-4 py-2 text-sm font-semibold text-white transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#1A3560] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8964F]"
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
          <h3 className="font-heading text-xl font-bold text-[#112442] sm:text-2xl">
            {c.locationsHeading}
          </h3>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <article className="rounded-xl border border-[#E2E6ED] bg-[#F7F5F0] p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A5D22]">
                {c.dhakaOffice}
              </p>
              <h4 className="mt-3 text-lg font-bold text-[#112442]">
                {c.items.addressLabel}
              </h4>
              <address className="mt-2 min-h-14 not-italic text-base leading-relaxed text-[#2C3748]">
                {dhaka.address}
              </address>
              <a
                href={SITE_CONFIG.contact.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#112442] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1A3560]"
              >
                <span>{c.items.directionsAction}</span>
                <span aria-hidden="true">↗</span>
                <span className="sr-only">({c.opensInNewTab})</span>
              </a>
            </article>

            <article className="rounded-xl border border-[#B8964F]/60 bg-white p-6 shadow-md shadow-[#112442]/5 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A5D22]">
                {c.londonOffice}
              </p>
              <address className="mt-3 min-h-14 not-italic text-lg font-semibold leading-relaxed text-[#112442]">
                {london.address}
              </address>
              <div className="mt-5 grid gap-3 border-t border-[#E2E6ED] pt-5 text-sm">
                <a
                  href={london.phoneHref}
                  dir="ltr"
                  className="inline-flex min-h-[36px] items-center gap-2 font-semibold text-[#112442] hover:text-[#7A5D22]"
                >
                  <span className="text-[#526075]">{c.items.phoneLabel}:</span>
                  {london.phoneDisplay}
                </a>
                <a
                  href={london.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-2 font-semibold text-[#112442] hover:text-[#7A5D22]"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  {c.items.whatsappAction}
                  <span className="sr-only">({c.opensInNewTab})</span>
                </a>
                <a
                  href={london.emailHref}
                  className="inline-flex min-h-[36px] items-center gap-2 break-all font-semibold text-[#112442] hover:text-[#7A5D22]"
                >
                  <EmailIcon className="h-4 w-4 shrink-0" />
                  {london.email}
                </a>
              </div>
              <a
                href={london.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#112442]/25 bg-white px-4 py-2.5 text-sm font-semibold text-[#112442] transition-colors hover:border-[#112442] hover:bg-[#F7F5F0]"
              >
                <span>{c.items.directionsAction}</span>
                <span aria-hidden="true">↗</span>
                <span className="sr-only">({c.opensInNewTab})</span>
              </a>
            </article>
          </div>
        </div>

        <div className="mt-14 border-t border-[#E2E6ED] pt-12">
          <h3 className="font-heading text-xl font-bold text-[#112442] sm:text-2xl">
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
                  className="group flex flex-col justify-between rounded-xl border border-[#E2E6ED] bg-[#F7F5F0]/70 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#B8964F] hover:bg-white hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#112442] group-hover:text-[#7A5D22]">
                        {link.displayUrl}
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-sm font-semibold text-[#7A5D22] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      >
                        ↗
                      </span>
                    </div>
                    {info && (
                      <>
                        <p className="mt-2 text-sm font-semibold text-[#2C3748]">
                          {info.label}
                        </p>
                        <p className="mt-1 text-xs text-[#526075]">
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
