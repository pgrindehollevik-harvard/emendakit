/**
 * Single source of truth for site-wide metadata.
 * Update here, and every page / schema / OG card updates with it.
 */
export const SITE = {
  name: "EmendaKit",
  legalName: "EmendaKit AS",
  url: "https://www.emendakit.com",
  email: "kjersti@emendakit.com",
  phone: "+47 954 45 726",
  /**
   * Contact-form backend. Formsubmit AJAX endpoint, no account or API key.
   * First submission triggers a one-time activation email to the address above;
   * Kjersti must click it once, then messages deliver to the inbox.
   * After activation you can swap the email for Formsubmit's hashed alias to hide it.
   */
  contactFormEndpoint: "https://formsubmit.co/ajax/kjersti@emendakit.com",
  /** Prisliste EmendaKit Anafylaksi, gjeldende fra 1. november 2026. NOK eks. mva. */
  prices: {
    tier1: 3590, // 1 til 4 skrin
    tier2: 3350, // 5 til 50 skrin
    tier2From: 5,
    quoteFrom: 51, // over 50 etter avtale
    shipping: 249, // per ordre, 1 til 4 skrin
    /**
     * Fraktestimat frå 5 skrin, stadfesta ved bestilling. Bring «Pakke til bedrift»
     * listepris per sending etter samla vekt (sone 4, gjeld frå 01.07.2026) pluss
     * ca. 8 % drivstoff- og bomtillegg, runda til nærmaste 5 kr. [maks kg, kr eks. mva].
     */
    shippingKgPerKit: 1.5, // 1,4 kg skrin pluss emballasje
    shippingBands: [[10, 425], [15, 480], [20, 540], [25, 600], [30, 660], [35, 725], [40, 790], [50, 910], [60, 1035], [70, 1165], [80, 1290]],
    vat: 0.25,
    /**
     * Mva blir først lagt til når selskapet er mva-registrert (plikt når omsetninga
     * passerer 50 000 kr på tolv månader). Set true ved registrering.
     */
    vatRegistered: false,
  },
  /** "no" is Norwegian in nynorsk (language tag nn-NO); the key stays "no" for file names and routes. */
  defaultLocale: "no" as const,
  locales: ["no", "en"] as const,
  taglines: {
    no: "Innovasjon gjennom kunnskap og erfaring.",
    en: "Innovation through knowledge and experience.",
  },
  founders: [
    {
      slug: "kjersti-grinde",
      name: "Kjersti Grinde",
      role: { no: "Gründer · Jordmor", en: "Founder · Midwife" },
    },
  ],
  products: [
    { slug: "emendakit-hospital", number: 1 },
    { slug: "emendakit-dentist", number: 2 },
  ],
} as const;

export type Locale = (typeof SITE.locales)[number];

/** Resolve a localized URL: getLocalizedUrl("en", "/produkt/emendakit-hospital", "/en/product/emendakit-hospital") */
export function getLocalizedUrl(
  targetLocale: Locale,
  defaultPath: string,
  altPath: string,
): string {
  if (targetLocale === SITE.defaultLocale) return defaultPath;
  return altPath;
}

/** "29. september 2023" / "29 September 2023" */
export function formatDate(date: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "no" ? "nn-NO" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",             // frontmatter dates are date-only; keep the calendar day stable
  }).format(date);
}
