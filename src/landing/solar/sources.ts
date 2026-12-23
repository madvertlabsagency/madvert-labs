import { SOURCES as SHARED } from "../interior/sources";

/**
 * Every outside figure on /solar-leads, with the page it was read from (checked 23 Dec 2026).
 * Keep the wording on the page as narrow as the finding here.
 */
export const SOURCES = {
  irs: {
    label: "IRS, changes to the Residential Clean Energy Credit",
    url: "https://www.irs.gov/node/150421",
    note: "A homeowner cannot claim the section 25D credit for a system whose installation was completed after December 31, 2025, even if it was paid for earlier.",
  },
  woodmac: {
    label: "Wood Mackenzie, U.S. residential solar customer acquisition costs, March 2026",
    url: "https://woodmac.com/news/opinion/us-residential-solar-customer-acquisition-costs-set-to-spike-40-in-2026-before-gradual-decline/",
    note: "Forecast residential acquisition cost to rise 40%, from $0.60 per watt in 2025 to $0.84 per watt in 2026.",
  },
  eia: {
    label: "U.S. Energy Information Administration, Short-Term Energy Outlook, December 2026",
    url: "https://www.eia.gov/outlooks/steo/archives/dec26.pdf",
    note: "Residential electricity prices average about 18 cents per kWh in 2026, up 5.3% on 2025, and are forecast to rise another 2.8% in 2027.",
  },
  energysage: {
    label: "EnergySage, quotes delivered to shoppers, March 2026",
    url: "https://info.energysage.com/partner-resources/reducing-the-number-of-quotes-delivered-to-shoppers-march-2026",
    note: "Shoppers on its marketplace now see up to 4 quotes. Before March 16, 2026 the limit was 7.",
  },
  shopper: {
    label: "Solar Energy Nerds, 2026 Solar Shopper Report",
    url: "https://solarenergynerds.com/solar-shopper-report-2026/",
    note: "Of 1,264 people who asked for a solar quote between August and November 2026, 51% said they were just researching. Most came from Facebook ads, so they do not represent all homeowners.",
  },
  beacn: {
    label: "SolarReviews and UC Berkeley BEACN, homeowner survey, 2021",
    url: "https://www.solarreviews.com/press/solarreviews-and-beacn-release-largest-home-solar-survey",
    note: "Among U.S. homeowners who asked for a quote from 2016 to 2020, three months was the most common time from lead to installation, and some took up to four years. 68% of those who had not installed yet were still interested.",
  },
  hbr: SHARED.hbr,
  ncs: SHARED.ncs,
  metaForms: SHARED.metaForms,
  retargeting: SHARED.retargeting,
  klaviyo: SHARED.klaviyo,
} as const;

export type SourceKey = keyof typeof SOURCES;
export const SOURCE_KEYS = Object.keys(SOURCES) as SourceKey[];
export const sourceNumber = (k: SourceKey) => SOURCE_KEYS.indexOf(k) + 1;

export const FAQS: { q: string; a: string }[] = [
  { q: "What do you count as a qualified solar lead?", a: "A person who has told you whether they own the home, what they pay for electricity, what the roof is like, how much shade it gets and when they want to install, and who sits inside the rules we agree with you before launch. For example, you may only want owners in your service area with a bill above a set amount." },
  { q: "Are the leads exclusive to us?", a: "Yes. They come from your own ads to your own page, so nobody else receives them. A homeowner can still ask other installers for a quote, which is why the booking step is on the same page." },
  { q: "The federal tax credit for homeowners has ended. Can solar ads still work?", a: "The credit made the offer easy. Without it, the ad has to talk about the thing homeowners still feel every month, which is the power bill. We build the offer around that, and around backup power where outages matter." },
  { q: "Do you guarantee a number of installs?", a: "No. We control the offer, the ads, the funnel and the follow-up. Your price, your survey and your sales team decide who signs. On the call we look at your market and tell you what we think is realistic." },
  { q: "Will more questions reduce the number of leads?", a: "Some people will leave at the ownership or bill question. Those are mostly the calls your team does not want to make. In our Texas campaign the funnel still cost less per application than the short Meta form did per lead." },
  { q: "Do you work with commercial and farm solar?", a: "Yes. Our Cellsol Energy work in Pakistan includes an agricultural solar campaign. The questions change to load, land or roof area, and who signs off the project." },
  { q: "Do we need video footage?", a: "A phone and one of your installs are enough to start. We write the script, direct the shoot remotely, and edit the variations." },
  { q: "How long will you follow up with a lead?", a: "Until they book, reply or say no. Every email has an unsubscribe link that works immediately. For calls and texts, the form carries the consent wording that your lawyer approves." },
];
