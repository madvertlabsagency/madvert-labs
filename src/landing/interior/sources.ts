/**
 * Every outside figure on /interior-design, with the page it was read from (checked 22 Dec 2026).
 * Keep the wording on the page as narrow as the finding here.
 */
export const SOURCES = {
  houzzIndustry: {
    label: "Houzz, 2025 U.S. State of the Industry",
    url: "https://st.hzcdn.com/static/econ/2025_US_Houzz_State_of_the_Industry.pdf",
    note: "43% of interior designers named difficulty finding prospective customers as a top challenge, ahead of the economy (28%) and rising costs (23%).",
  },
  houzzHome: {
    label: "Houzz, 2024 U.S. Houzz & Home Study",
    url: "https://www.houzz.com/magazine/2024-u-s-houzz-and-home-study-renovation-trends-stsetivw-vs~174492310",
    note: "Average planning time was 9.6 months for kitchens and 8.1 months for living rooms, about twice as long as construction.",
  },
  hbr: {
    label: "Oldroyd, McElheran and Elkington, Harvard Business Review, 2011",
    url: "https://scholarsarchive.byu.edu/facpub/9711",
    note: "Companies that contacted an online lead within an hour were nearly 7 times as likely to qualify it as those that waited longer. In an audit of 2,241 U.S. companies, 23% never replied.",
  },
  ncs: {
    label: "NCSolutions, Five Keys to Advertising Effectiveness, 2023",
    url: "https://info.ncsolutions.com/hubfs/2023%20Five%20Keys%20to%20Advertising%20Effectiveness/NCS_Five_Keys_to_Advertising_Effectiveness_E-Book_08-23.pdf",
    note: "Creative drove 49% of the sales lift from advertising, against 11% for targeting. Based on nearly 450 consumer goods campaigns.",
  },
  retargeting: {
    label: "Sahni, Narayanan and Kalyanam, Journal of Marketing Research, 2019",
    url: "https://doi.org/10.1177/0022243718813987",
    note: "In a randomized field experiment with an online home improvement seller, retargeting brought 14.6% more visitors back to the website within four weeks.",
  },
  litmus: {
    label: "Litmus, State of Email 2025",
    url: "https://www.litmus.com/blog/infographic-the-roi-of-email-marketing",
    note: "35% of marketing leaders reported a return of $10 to $36 for every $1 spent on email. Another 30% reported $36 to $50.",
  },
  klaviyo: {
    label: "Klaviyo, 2026 email benchmarks",
    url: "https://klaviyo.com/products/email-marketing/benchmarks",
    note: "Automated flows had a 5.58% click rate against 1.69% for one-off campaigns. Klaviyo customers are mostly online stores.",
  },
  metaForms: {
    label: "Jon Loomer, A Guide to Instant Forms",
    url: "https://www.jonloomer.com/instant-forms/",
    note: "Meta's instant form is set to More Volume by default and pre-fills contact details from the person's profile. The Higher Intent option adds a review step to improve lead quality.",
  },
} as const;

export type SourceKey = keyof typeof SOURCES;
export const SOURCE_KEYS = Object.keys(SOURCES) as SourceKey[];
export const sourceNumber = (k: SourceKey) => SOURCE_KEYS.indexOf(k) + 1;

export const FAQS: { q: string; a: string }[] = [
  { q: "What do you count as a qualified inquiry?", a: "A person who has told you the property type, size, project scope, finish level and start date, and who sits inside the rules we agree with you before launch. For example, you may only want villas above a certain size, or full turnkey fit-outs." },
  { q: "Do you guarantee a number of projects?", a: "No. We control the offer, the ads, the funnel and the follow-up. Your pricing, your design and your sales meeting decide who signs. On the call we look at your market and tell you what we think is realistic." },
  { q: "Who pays for the ads?", a: "You do, directly to Meta or Google from your own ad account. You keep the account, the data and the audiences." },
  { q: "Do we need video footage?", a: "A phone and one of your sites are enough to start. We write the script, direct the shoot remotely or in person where we can, and edit the variations." },
  { q: "We already get leads from Instagram. Why change anything?", a: "If those leads are turning into projects, keep going. If your team spends the day replying to people who only ask for a price, the missing part is qualification and follow-up, and that is what we build." },
  { q: "Will more questions reduce the number of leads?", a: "Yes, and that is the point. Some people will leave at the size or budget question. Your designers then spend their time on people who finished it." },
  { q: "How long will you email a lead?", a: "Until they book, reply or say no. Everyone on the list gave you their details, and every email has an unsubscribe link that works immediately." },
  { q: "Do you work outside Dubai?", a: "Yes. The funnel is the same in the UAE, the USA, the UK or Saudi Arabia. The offer, the language, the property types and the price ranges change for each market." },
];
