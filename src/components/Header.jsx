import { SITE_CONFIG } from "@/content/site";
import LanguageSwitcher from "./LanguageSwitcher";
import MobileMenu from "./MobileMenu";

export default function Header({ locale, t }) {
  const homeHref = locale === "bn" ? SITE_CONFIG.routes.bn : SITE_CONFIG.routes.en;

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E6ED]/80 bg-white/90 shadow-xs backdrop-blur-md">
      <a href="#main-content" className="skip-link">
        {t.skipToContent}
      </a>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href={homeHref}
          className="flex min-h-[44px] items-center rounded-md pr-2 text-[#112442] no-underline"
        >
          <img
            src={SITE_CONFIG.logo.src}
            alt={t.logoAlt}
            width={168}
            height={72}
            className="h-10 w-auto max-w-[150px] object-contain sm:h-12 sm:max-w-[190px]"
          />
        </a>

        <div className="hidden items-center gap-6 lg:flex">
          <nav aria-label={t.nav.label} className="flex items-center gap-1">
            {t.nav.items.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="inline-flex min-h-[44px] items-center rounded-md px-3 py-2 text-sm font-medium text-[#2C3748] transition-colors hover:bg-[#F5F6F8] hover:text-[#112442]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <LanguageSwitcher locale={locale} labels={t.nav} />

          <a
            href="#contact"
            className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#112442] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1A3560]"
          >
            {t.nav.cta}
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <MobileMenu locale={locale} nav={t.nav} />
        </div>
      </div>
    </header>
  );
}
