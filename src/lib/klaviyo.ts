/** Public Klaviyo identifiers. Both are visible in the browser by design; the private API key is not here. */
export const klaviyoPublic = {
  /** Madvert Labs account (public API key / site ID). */
  companyId: process.env.NEXT_PUBLIC_KLAVIYO_COMPANY_ID ?? "WTksNj",
  /** "Newsletter" list. The footer sign up form shows because this is set; joining the list starts the newsletter flow. */
  newsletterListId: process.env.NEXT_PUBLIC_KLAVIYO_NEWSLETTER_LIST_ID || "R5D2a7",
  revision: "2026-10-15",
};
