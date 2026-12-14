import { TRANSLATIONS } from "@/content/translations";
import Header from "./Header";
import Hero from "./Hero";
import LegalTicker from "./LegalTicker";
import VisaRefusal from "./VisaRefusal";
import CompanyFormation from "./CompanyFormation";
import About from "./About";
import PracticeAreas from "./PracticeAreas";
import Chairman from "./Chairman";
import FaqSection from "./FaqSection";
import Contact from "./Contact";
import Footer from "./Footer";

export default function SitePage({ locale }) {
  const t = TRANSLATIONS[locale];

  return (
    <>
      <Header locale={locale} t={t} />
      <main id="main-content" className="flex-1">
        <Hero t={t} />
        <LegalTicker t={t} />
        <VisaRefusal t={t} />
        <CompanyFormation t={t} />
        <About t={t} />
        <PracticeAreas t={t} />
        <Chairman t={t} />
        <FaqSection t={t} />
        <Contact t={t} />
      </main>
      <Footer locale={locale} t={t} />
    </>
  );
}
