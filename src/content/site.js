/**
 * Centralized site configuration, contact details, and shared asset/route targets.
 * Update contact links or production domain here; both English and Bangla pages read from this source of truth.
 */

export const SITE_CONFIG = {
  // Set productionDomain once the Cromwell Law Chambers Ltd domain is confirmed.
  // Leave empty during pre-launch so no placeholder domain is emitted in metadata.
  productionDomain: "",
  logo: {
    src: "/logo final.png",
    width: 764,
    height: 327,
  },
  images: {
    hero: {
      src: "/images/london-chambers-hero.jpg",
      width: 1408,
      height: 1056,
    },
    about: {
      src: "/images/law-library.jpg",
      width: 1920,
      height: 1900,
    },
    practiceHighlight: {
      src: "/images/law-book-desk.jpg",
      width: 1920,
      height: 1440,
    },
    chambers: {
      src: "/images/chambers-gavel.jpg",
      width: 1920,
      height: 1280,
    },
    ladyJustice: {
      src: "/images/lady-justice.jpg",
      width: 960,
      height: 1280,
    },
    // Replace with "/images/chairman.jpg" once the client supplies an approved portrait.
    chairmanPortrait: "/chairman.jpeg"

  },
  contact: {
    phoneDisplay: "+880 1886335544",
    phoneHref: "tel:+8801886335544",
    whatsappHref: "https://wa.me/8801886335544",
    email: "cromwellppr@gmail.com || cromwellppr2@gmail.com",
    emailHref: "mailto:cromwellppr2@gmail.com",
    // Client verification required: confirm the exact Facebook page URL before launch.
    facebookHref: "https://www.facebook.com/share/1CTrq1tARr/",
    mapsHref:
      "https://www.google.com/maps/search/?api=1&query=Green+City+Regency%2C+26-27+Kakrail%2C+Dhaka-1000",
    offices: {
      dhaka: {
        address: "Green City Regency, Level 11; 26–27 Kakrail, Dhaka-1000.",
        phoneDisplay: "+880 1886335544",
        phoneHref: "tel:+8801886335544",
        whatsappHref: "https://wa.me/8801886335544",
        email: "admin@bbfcl.org",
        emailHref: "mailto:admin@bbfcl.org",
      },
      london: {
        address: "100 Mile End Road, London E1 4UN, United Kingdom",
        phoneDisplay: "+44 7506 122189",
        phoneHref: "tel:+447506122189",
        whatsappHref: "https://wa.me/447506122189",
        email: "cromwellppr2@gmail.com",
        emailHref: "mailto:cromwellppr2@gmail.com",
        mapsHref:
          "https://www.google.com/maps/search/?api=1&query=100+Mile+End+Road%2C+London+E1+4UN%2C+United+Kingdom",
      },
    },
  },
  sectionIds: {
    about: "about",
    visaRefusal: "visa-refusal",
    companyFormation: "uk-company-formation",
    practiceAreas: "practice-areas",
    chairman: "chairman",
    faq: "faq",
    contact: "contact",
  },
  usefulLinks: [
    {
      id: "bbfcl",
      displayUrl: "www.bbfcl.org",
      href: "https://www.bbfcl.org",
    },
    {
      id: "mirzalaw",
      displayUrl: "mirzalaw.bbfcl.org",
      href: "https://mirzalaw.bbfcl.org",
    },
    {
      id: "publicinterest",
      displayUrl: "publicinterest.bbfcl.org",
      href: "https://publicinterest.bbfcl.org",
    },
  ],
  routes: {
    root: "/",
    en: "/en/",
    bn: "/bn/",
  },
};
