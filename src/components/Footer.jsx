import { SITE_CONFIG } from "@/content/site";
import { EmailIcon, WhatsAppIcon } from "./ContactIcons";

export default function Footer({ locale, t }) {
  const homeHref = locale === "bn" ? SITE_CONFIG.routes.bn : SITE_CONFIG.routes.en;

  return (
    <footer className="mt-auto border-t-4 border-[#B8964F] bg-[#112442] text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <a
              href={homeHref}
              className="inline-flex items-center rounded-md text-white no-underline"
            >
              <span className="rounded-md bg-white px-2 py-1">
                <img
                  src={SITE_CONFIG.logo.src}
                  alt={t.logoAlt}
                  width={168}
                  height={72}
                  className="h-10 w-auto object-contain"
                />
              </span>
            </a>

            <p className="mt-4 text-sm leading-relaxed text-[#E2E6ED]">
              <span className="font-semibold text-white">{t.contact.dhakaOffice}:</span>{" "}
              {SITE_CONFIG.contact.offices.dhaka.address}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#E2E6ED]">
              <span className="font-semibold text-white">{t.contact.londonOffice}:</span>{" "}
              {SITE_CONFIG.contact.offices.london.address}
            </p>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B8964F]">
              {t.footer.navigationHeading}
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {t.nav.items.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="inline-flex min-h-[36px] items-center text-[#E2E6ED] transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B8964F]">
              {t.footer.usefulLinksHeading}
            </h2>
            <ul className="mt-3 space-y-3 text-sm">
              {SITE_CONFIG.usefulLinks.map((link) => {
                const info = t.footer.usefulLinks[link.id];
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block rounded-md border border-white/10 bg-white/5 px-3 py-2 transition-colors hover:border-[#B8964F]/60 hover:bg-white/10"
                    >
                      <span className="flex items-center justify-between font-semibold text-white">
                        <span>{link.displayUrl}</span>
                        <span
                          aria-hidden="true"
                          className="text-xs text-[#E5CC91] transition-transform duration-200 group-hover:translate-x-0.5"
                        >
                          ↗
                        </span>
                      </span>
                      {info && (
                        <span className="mt-0.5 block text-xs text-[#C7D0DE]">
                          {info.label}
                        </span>
                      )}
                      <span className="sr-only">({t.contact.opensInNewTab})</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B8964F]">
              {t.footer.contactHeading}
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-[#E2E6ED]">
              <li>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  dir="ltr"
                  className="inline-flex min-h-[36px] items-center hover:text-white"
                >
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.emailHref}
                  className="inline-flex min-h-[36px] items-center gap-2 break-all hover:text-white"
                >
                  <EmailIcon className="h-4 w-4 shrink-0" />
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-2 hover:text-white"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>{t.contact.items.whatsappAction}</span>
                  <span aria-hidden="true">↗</span>
                  <span className="sr-only">({t.contact.opensInNewTab})</span>
                </a>
              </li>
              <li className="pt-3 font-semibold text-[#B8964F]">
                {t.contact.londonOffice}
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.offices.london.phoneHref}
                  dir="ltr"
                  className="inline-flex min-h-[36px] items-center hover:text-white"
                >
                  {SITE_CONFIG.contact.offices.london.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.offices.london.emailHref}
                  className="inline-flex min-h-[36px] items-center gap-2 break-all hover:text-white"
                >
                  <EmailIcon className="h-4 w-4 shrink-0" />
                  {SITE_CONFIG.contact.offices.london.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/15 pt-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#B8964F]">
            {t.footer.disclaimerHeading}
          </p>
          <p className="mt-2 max-w-4xl text-xs leading-relaxed text-[#E2E6ED] sm:text-sm">
            {t.footer.disclaimer}
          </p>
          <p className="mt-4 text-xs text-[#C7D0DE]">
            © {new Date().getFullYear()} {t.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
