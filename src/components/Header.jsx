import { SITE_CONFIG } from "@/content/site";
import { EmailIcon, WhatsAppIcon } from "./ContactIcons";
import LanguageSwitcher from "./LanguageSwitcher";
import MobileMenu from "./MobileMenu";

export default function Header({ locale, t }) {
  const homeHref = locale === "bn" ? SITE_CONFIG.routes.bn : SITE_CONFIG.routes.en;

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0D0D0D]/95 backdrop-blur-md">
      <a href="#main-content" className="skip-link">
        {t.skipToContent}
      </a>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Left: Brand Logo */}
        <a
          href={homeHref}
          className="flex min-h-[44px] shrink-0 items-center gap-2.5 rounded-md text-white no-underline"
        >
          <span className="rounded-md bg-white px-2.5 py-1 shadow-xs">
            <img
              src={SITE_CONFIG.logo.src}
              alt={t.logoAlt}
              width={150}
              height={64}
              className="h-8 w-auto max-w-[130px] object-contain sm:h-9 sm:max-w-[155px]"
            />
          </span>
        </a>

        {/* Center: Floating White Pill Navbar (TopTier style) */}
        <nav
          aria-label={t.nav.label}
          className="hidden items-center gap-1 rounded-full bg-white px-3 py-1.5 shadow-xl shadow-black/40 lg:flex"
        >
          {t.nav.items.map((item, idx) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`inline-flex min-h-[38px] items-center rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                idx === 0
                  ? "font-semibold text-[#8B6B43]"
                  : "text-[#1A1A1A] hover:bg-[#FAF8F5] hover:text-[#8B6B43]"
              }`}
            >
              {item.label}
            </a>
          ))}

          <a
            href={SITE_CONFIG.contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 inline-flex min-h-[38px] items-center gap-2 rounded-full bg-[#141414] px-4 py-1.5 text-xs font-semibold text-white transition-all hover:bg-[#8B6B43]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22C55E]" />
            </span>
            <span>{t.nav.cta}</span>
          </a>
        </nav>

        {/* Right: Language Switcher & Circular Social Icons */}
        <div className="hidden items-center gap-3 lg:flex">
          <div className="rounded-full bg-white/10 p-0.5">
            <LanguageSwitcher locale={locale} labels={t.nav} />
          </div>

          <div className="flex items-center gap-2">
            <a
              href={SITE_CONFIG.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0D0D0D] transition-transform hover:-translate-y-0.5 hover:bg-[#8B6B43] hover:text-white"
            >
              <WhatsAppIcon className="h-4 w-4" />
            </a>
            <a
              href={SITE_CONFIG.contact.emailHref}
              aria-label="Email"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0D0D0D] transition-transform hover:-translate-y-0.5 hover:bg-[#8B6B43] hover:text-white"
            >
              <EmailIcon className="h-4 w-4" />
            </a>
            <a
              href={SITE_CONFIG.contact.facebookHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-xs font-bold text-[#0D0D0D] transition-transform hover:-translate-y-0.5 hover:bg-[#8B6B43] hover:text-white"
            >
              f
            </a>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className="flex items-center gap-2 lg:hidden">
          <MobileMenu locale={locale} nav={t.nav} />
        </div>
      </div>
    </header>
  );
}
