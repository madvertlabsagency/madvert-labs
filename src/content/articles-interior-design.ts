/**
 * Guides for owners and marketing heads of interior design and fit-out firms. Every one leads to
 * /interior-design (through `landing`, the body and `related`). Same rules as articles.ts: no invented
 * statistics, results or prices; worked examples are labelled; external facts are attributed and
 * listed in `sources`. Casa Elegance figures are copied from the published case study. No em dashes.
 */
import type { Article } from "./articles";

const PUBLISHED = "2026-12-23";
const LANDING = "/interior-design";
const CASE = "/case-studies/dubai-interior-design";

const HOUZZ_INDUSTRY = { title: "2025 U.S. State of the Industry", publisher: "Houzz", url: "https://st.hzcdn.com/static/econ/2025_US_Houzz_State_of_the_Industry.pdf" };
const HOUZZ_HOME = { title: "2024 U.S. Houzz & Home Study: renovation trends", publisher: "Houzz", url: "https://www.houzz.com/magazine/2024-u-s-houzz-and-home-study-renovation-trends-stsetivw-vs~174492310" };
const HBR_LEADS = { title: "The Short Life of Online Sales Leads (Oldroyd, McElheran and Elkington, 2011)", publisher: "Harvard Business Review, via BYU ScholarsArchive", url: "https://scholarsarchive.byu.edu/facpub/9711" };
const NCS_CREATIVE = { title: "Five Keys to Advertising Effectiveness (2023)", publisher: "NCSolutions", url: "https://info.ncsolutions.com/hubfs/2023%20Five%20Keys%20to%20Advertising%20Effectiveness/NCS_Five_Keys_to_Advertising_Effectiveness_E-Book_08-23.pdf" };
const RETARGETING = { title: "Retargeting field experiment (Sahni, Narayanan and Kalyanam, 2019)", publisher: "Journal of Marketing Research", url: "https://doi.org/10.1177/0022243718813987" };
const INSTANT_FORMS = { title: "A Guide to Instant Forms", publisher: "Jon Loomer", url: "https://www.jonloomer.com/instant-forms/" };
const HOUZZ_QUESTIONS = { title: "17 questions to ask potential clients on the discovery call", publisher: "Houzz Pro", url: "https://pro.houzz.com/pro-learn/blog/17-questions-to-ask-potential-clients-on-the-discovery" };
const BOH_INTAKE = { title: "What's on your client intake form?", publisher: "Business of Home", url: "https://businessofhome.com/articles/what-s-on-your-client-intake-form.html" };
const GOOGLE_IMAGES = { title: "Google image SEO best practices", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/appearance/google-images" };
const GOOGLE_LOCAL = { title: "Tips to improve your local ranking on Google", publisher: "Google Business Profile Help", url: "https://support.google.com/business/answer/7091?hl=en" };
const GOOGLE_PROFILE = { title: "Guidelines for representing your business on Google", publisher: "Google Business Profile Help", url: "https://support.google.com/business/answer/3038177" };
const OPENAI_PUBLISHERS = { title: "Publishers and developers FAQ (ChatGPT search)", publisher: "OpenAI Help Center", url: "https://help.openai.com/en/articles/12627856-publishers-and-developers-faq" };

const landing: Article["landing"] = {
  href: LANDING,
  label: "See the Live Funnel",
  title: "Want inquiries that arrive with a brief?",
  body: "Madvert Labs builds the ads, the funnel and the follow up for interior design and fit-out firms. Try the live funnel yourself, or book a free call and we will look at your market with you.",
};

const landingCard = {
  href: LANDING,
  anchor: "Interior design leads for studios and fit-out firms",
  note: "The full system on one page, with a live funnel you can click through as a homeowner.",
};
const caseCard = {
  href: CASE,
  anchor: "Casa Elegance case study: 111 interior design inquiries in Dubai",
  note: "The ads, the six-step funnel and the figures behind the campaign.",
};

const proof: NonNullable<Article["proof"]> = {
  title: "What this looked like for a studio in Dubai",
  intro: `Casa Elegance Interiors ran video ads into a six-step website funnel. The [case study](${CASE}) counts inquiries. It does not state how many consultations or projects followed.`,
  items: [{ slug: "dubai-interior-design", metric: "Cost Per Inquiry", note: "111 qualified inquiries through a funnel that asks for property type, scope and finish level first." }],
};

export const interiorDesignArticles: Article[] = [
  /* ───────────────────────── Main guide ───────────────────────── */
  {
    category: "Interior design",
    slug: "how-to-get-interior-design-clients",
    title: "How to Get Interior Design Clients: A Plan for Studios and Fit-Out Firms",
    metaTitle: "How to Get Interior Design Clients for Your Studio",
    description: "A simple plan to get interior design clients: which channels to use, what to offer, how to filter inquiries and how to follow up until they book.",
    eyebrow: "Interior Design Guide",
    answer: [
      "To get interior design clients steadily, a studio needs four things working together: a clear offer for one type of project, a source of attention such as referrals, search or Meta ads, a page that asks about the property and scope before asking for a phone number, and follow up that continues for months.",
      "Most studios already have the first contact. What they lack is the filter and the follow up. Fix those before paying for more attention, because more traffic into a weak process only gives your designers more calls that go nowhere.",
    ],
    author: "founder",
    cover: { src: "/images/insights/how-to-get-interior-design-clients.webp", alt: "Luxury living room beside a project inquiry listing property, size, scope and finish" },
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    landing,
    sections: [
      {
        id: "why-hard",
        label: "The problem",
        title: "Why finding clients is hard for design firms",
        blocks: [
          { type: "p", text: "You are not alone in this. In the Houzz 2025 U.S. State of the Industry report, 43% of interior designers named difficulty finding prospective customers as a top challenge, ahead of the economy (28%) and rising costs (23%)." },
          { type: "p", text: "Three things make interior design different from most services:" },
          {
            type: "list",
            items: [
              "**The decision is slow.** Houzz found that U.S. homeowners spent an average of 9.6 months planning a kitchen and 8.1 months planning a living room, about twice as long as the building work took.",
              "**Everyone likes the pictures.** A beautiful post brings likes from people who will never renovate. Likes are not demand.",
              "**The price is a mystery.** People ask “how much?” because they have no idea, and many leave when nobody answers.",
            ],
          },
        ],
      },
      {
        id: "offer",
        label: "Step 1",
        title: "Pick one project and make one offer",
        blocks: [
          { type: "p", text: "“We do residential, commercial and hospitality design” gives nobody a reason to write to you today. Choose the project you most want more of, then offer a small, useful first step for exactly that person." },
          {
            type: "table",
            caption: "A general message against a clear offer",
            rowHeader: "You want",
            columns: ["Weak message", "Clear offer"],
            rows: [
              { label: "Villa renovations", cells: ["Luxury interior solutions", "Get an estimated cost for your villa renovation"] },
              { label: "New apartment handovers", cells: ["Contact us for a quote", "See three layout ideas for your floor plan"] },
              { label: "Office fit-outs", cells: ["End to end fit-out experts", "Get a fit-out timeline and budget range for your office size"] },
            ],
            note: "Example offers. Only promise what your team can deliver every time.",
          },
        ],
      },
      {
        id: "channels",
        label: "Step 2",
        title: "Choose where the attention comes from",
        blocks: [
          {
            type: "table",
            caption: "Channels for interior design leads",
            rowHeader: "Channel",
            columns: ["Good for", "Weak point"],
            rows: [
              { label: "Referrals", cells: ["Trust. The person already believes in you", "You cannot turn them up when the calendar is empty"] },
              { label: "Architects, brokers and developers", cells: ["Early access to people with new keys", "Takes time and regular contact"] },
              { label: "Instagram posts", cells: ["Showing taste and finished work", "Reach is unsteady and full of students and other designers"] },
              { label: "Meta ads", cells: ["Reaching homeowners before they search, in areas you choose", "Brings weak leads if the form asks nothing"] },
              { label: "Google Search and Maps", cells: ["People who are looking for a designer now", "Slower to build, or competitive if you pay per click"] },
            ],
          },
          { type: "p", text: "Start with referrals and one paid channel. Add search once your service and project pages are good. Our guides cover [Facebook and Instagram ads for interior designers](/insights/facebook-ads-for-interior-designers) and [SEO for interior designers](/insights/seo-for-interior-designers) in detail." },
        ],
      },
      {
        id: "filter",
        label: "Step 3",
        title: "Ask about the project before the phone number",
        blocks: [
          { type: "p", text: "A form with name, phone and email tells you nothing. Five short questions tell you if a designer should pick up the phone. They also make the homeowner think about the project, which makes the first call better for both sides." },
          {
            type: "diagram",
            label: "A simple project funnel",
            steps: [
              { name: "Property", text: "Villa, apartment, townhouse or office" },
              { name: "Size", text: "Area, bedrooms and bathrooms" },
              { name: "Scope", text: "Light upgrade, renovation or full turnkey" },
              { name: "Finish", text: "Essential, premium or signature" },
              { name: "Contact", text: "Review the answers and book a consultation" },
            ],
          },
          { type: "p", text: "Fewer people will finish. That is the point. The [Casa Elegance campaign in Dubai](/case-studies/dubai-interior-design) used this kind of funnel, and you can click through a working version on our [interior design page](/interior-design). For the exact questions, see [what to ask an interior design client](/insights/interior-design-client-questions)." },
        ],
      },
      {
        id: "follow-up",
        label: "Step 4",
        title: "Reply fast, then stay in touch for months",
        blocks: [
          { type: "p", text: "Speed matters on day one. A 2011 Harvard Business Review study found that companies contacting an online lead within an hour were nearly seven times as likely to qualify it as those that waited longer. In the same research, 23% of 2,241 U.S. companies never replied at all." },
          { type: "p", text: "Patience matters after that. If planning takes many months, a studio that calls twice and stops will miss most of the people who were going to buy." },
          {
            type: "checklist",
            label: "Follow up for a design firm",
            items: [
              { text: "First hour: a reply that mentions their property and scope.", detail: "It shows a person read the answers." },
              { text: "First week: two or three attempts by phone, WhatsApp and email.", detail: "Offer two real time slots, not “let us know”." },
              { text: "After that: one useful email every week or two.", detail: "A finished project, a mistake to avoid, a question about costs. Always with a way to unsubscribe." },
              { text: "All along: show ads of finished projects to people who visited.", detail: "In one field experiment with an online home improvement seller, retargeting brought 14.6% more visitors back within four weeks." },
            ],
          },
        ],
      },
      {
        id: "measure",
        label: "Step 5",
        title: "Count site visits and signed projects, not leads",
        blocks: [
          { type: "p", text: "Write down five numbers every month: inquiries, inquiries that fit, consultations held, proposals sent and projects signed. The biggest drop between two of them is your next job." },
          {
            type: "callout",
            label: "Example",
            text: ["A studio gets 60 inquiries, 20 fit, 15 meet, 12 receive a proposal and 1 signs. More ads will not help much here. The gap is between proposal and signature, so look at price, proposal and follow up first."],
          },
        ],
      },
    ],
    proof,
    faqs: [
      { q: "What is the fastest way to get interior design clients?", a: "Ask past clients and partners such as architects and property brokers for introductions this week. For steady volume, paid ads into a page that asks about the project are usually quicker to start than SEO, which takes months to build." },
      { q: "How do new interior designers get clients without a big portfolio?", a: "Choose one narrow project type, show two or three projects in depth with the problem and the plan, and use drawings or your own home if you must. Label concept work as concept work. One well explained project is more convincing than twenty photos." },
      { q: "Should an interior design firm buy leads from a directory?", a: "It can work as a test, but the same homeowner is often sent to several firms, so you compete on speed and price. Track signed projects from it separately before you renew." },
      { q: "How many leads does an interior design studio need?", a: "Work backwards from signed projects. If you want two projects a month and one in five consultations signs, you need ten consultations. Then use your own rate of inquiries that become consultations to find the number of inquiries." },
    ],
    sources: [HOUZZ_INDUSTRY, HOUZZ_HOME, HBR_LEADS, RETARGETING],
    related: [
      landingCard,
      caseCard,
      { href: "/insights/facebook-ads-for-interior-designers", anchor: "Facebook and Instagram ads for interior designers", note: "What to film, who to target and where to send the click." },
      { href: "/insights/interior-design-client-questions", anchor: "Questions to ask an interior design client", note: "The five for your form and the rest for the call." },
    ],
    cta: {
      title: "See How a Stranger on Instagram",
      accent: "Becomes a Site Visit",
      body: "Our interior design page shows the whole system: the ads, the live funnel, the emails and the Casa Elegance figures. You can try it as a homeowner before you talk to us.",
      label: "See the Live Funnel",
    },
  },

  /* ───────────────────────── Meta ads ───────────────────────── */
  {
    category: "Interior design",
    slug: "facebook-ads-for-interior-designers",
    title: "Facebook and Instagram Ads for Interior Designers: What Works",
    metaTitle: "Facebook and Instagram Ads for Interior Designers",
    description: "How interior design and fit-out firms can use Facebook and Instagram ads: the offer, the videos to film, targeting, the page after the click and tracking.",
    eyebrow: "Interior Design Guide",
    answer: [
      "Facebook and Instagram ads work for interior designers when the ad offers something a homeowner wants now, such as an estimated renovation cost, and the click leads to a page that asks about the property, scope and finish. Ads that only show pretty rooms and open a short contact form tend to bring people who are curious, not people with a project.",
      "Start with a designer talking to camera on a real site, one offer, one service area and one page. Judge the campaign by inquiries that fit and consultations held, not by cost per lead alone.",
    ],
    author: "founder",
    cover: { src: "/images/insights/facebook-ads-for-interior-designers.webp", alt: "Ad creatives from the Casa Elegance Interiors campaign showing a person in a hard hat on site" },
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    landing,
    sections: [
      {
        id: "offer",
        label: "The offer",
        title: "Start with what the homeowner gets",
        blocks: [
          { type: "p", text: "“Transform your space” is not an offer. A homeowner who is thinking about a renovation has simple questions: what will it cost, how long will it take, and can I trust you? Answer one of those in the ad." },
          {
            type: "list",
            items: [
              "**Cost:** “Get your interior design cost in 2 minutes.” This line was used in the [Casa Elegance ads](/case-studies/dubai-interior-design).",
              "**Plan:** “Send your floor plan and get a layout idea.”",
              "**Mistakes:** “Five things to decide before you hire a contractor.”",
            ],
          },
          { type: "p", text: "Pick the one your team can deliver quickly for every person who asks. A cost estimate must be a real estimate, with the limits written next to it. Our guide on [showing prices on a design website](/insights/should-interior-designers-show-prices) explains how." },
        ],
      },
      {
        id: "creative",
        label: "The ads",
        title: "What to film",
        blocks: [
          { type: "p", text: "The ad itself deserves most of your effort. NCSolutions studied nearly 450 consumer goods campaigns and found that creative drove 49% of the sales lift from advertising, against 11% for targeting. Interior design is a different market, but the lesson is useful: a better video usually beats a cleverer audience." },
          {
            type: "table",
            caption: "Five ads a studio can film with a phone",
            rowHeader: "Ad",
            columns: ["What happens", "First line to test"],
            rows: [
              { label: "Designer on site", cells: ["A designer stands in an unfinished room and explains one decision", "“Planning to renovate your villa? Start here.”"] },
              { label: "Before and after", cells: ["Same angle, old room then new room, with the scope written on screen", "“Same walls. New kitchen.”"] },
              { label: "Where the money goes", cells: ["Point at joinery, stone, lighting and labour and explain what changes the cost", "“Why do two kitchens of the same size cost so different?”"] },
              { label: "Client walk through", cells: ["The owner shows a favourite detail, with their permission", "“What I would tell anyone before they renovate.”"] },
              { label: "Funnel demo", cells: ["Screen recording of someone answering the questions", "“Six questions, then you see the estimate.”"] },
            ],
            note: "Example scripts. Use only your own projects, and get permission before showing a client's home.",
          },
          { type: "p", text: "Film the first three seconds several ways and keep the rest the same. That is the cheapest way to get many ads from one shoot." },
        ],
      },
      {
        id: "targeting",
        label: "Targeting",
        title: "Keep the audience simple",
        blocks: [
          {
            type: "list",
            items: [
              "**Location first.** Only the cities or areas your team can visit and wants to work in.",
              "**Let the ad choose.** “Villa owners in Dubai” in the first line filters better than a long list of interests.",
              "**Keep warm people separate.** Show finished projects and client stories to people who visited the page and did not finish.",
              "**Exclude current clients and open deals** so you do not pay to reach people you are already talking to.",
            ],
          },
        ],
      },
      {
        id: "after-click",
        label: "After the click",
        title: "Send people to a funnel, not a lead form",
        blocks: [
          { type: "p", text: "Meta offers its own instant form. By default it is set to More Volume and fills in the contact details from the person's profile, as [Jon Loomer's guide](https://www.jonloomer.com/instant-forms/) explains. A Higher Intent option adds a review step. Two taps and the form is sent, which is why so many people do not remember filling it in." },
          { type: "p", text: "For design projects we do not recommend it. A page of your own can show finished work, ask about the project one step at a time and give the estimate at the end." },
          {
            type: "table",
            caption: "Instant form and website funnel for a design firm",
            rowHeader: "Question",
            columns: ["Meta instant form", "Website funnel"],
            rows: [
              { label: "Effort for the homeowner", cells: ["Very low", "One to two minutes"] },
              { label: "What you know at the end", cells: ["Usually name and phone", "Property, size, scope, finish and contact"] },
              { label: "Can they see your work?", cells: ["Very little", "Yes, on the same page"] },
              { label: "Number of leads", cells: ["Usually higher", "Usually lower"] },
              { label: "Best use", cells: ["Quick tests, simple offers", "Projects that need a site visit"] },
            ],
          },
          { type: "p", text: "The general comparison is in [Facebook lead forms vs landing pages](/insights/facebook-lead-forms-vs-landing-pages). To see a funnel made for studios, open the [interior design page](/interior-design) and answer the questions as a homeowner." },
        ],
      },
      {
        id: "measure",
        label: "Measure",
        title: "Read the results in the right order",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "**Do people stop?** If nobody watches past three seconds, change the opening.",
              "**Do they click?** If they watch but do not click, change the offer.",
              "**Do they finish the funnel?** If they click and leave, fix the page, the speed or the first question.",
              "**Do they fit?** If they finish but do not fit, change the area, the first line or the questions.",
              "**Do they meet?** If they fit but do not meet, fix the speed of reply and the follow up.",
            ],
          },
          { type: "p", text: "Change one thing at a time. Use the [cost per qualified lead calculator](/tools/cost-per-qualified-lead-calculator) to compare campaigns on the inquiries your designers would accept." },
        ],
      },
    ],
    proof,
    faqs: [
      { q: "Do Facebook ads work for interior designers?", a: "They can. Casa Elegance Interiors in Dubai recorded 111 qualified inquiries at AED 93.02 each from Meta ads into a website funnel. Your result will depend on your city, offer, prices, videos and follow up." },
      { q: "How much should an interior designer spend on Facebook ads?", a: "Start from what a signed project is worth to you and how many consultations you need to sign one. Then choose a test budget you can afford to lose while learning, and keep it long enough to collect a useful number of qualified inquiries. There is no single right figure for every city." },
      { q: "Is Instagram or Facebook better for interior design?", a: "Run both in the same campaign and look at qualified inquiries from each. Instagram suits visual work, but homeowners use both, and your own numbers should decide." },
      { q: "Should I boost posts or run a campaign?", a: "Boosting is fine for showing a good post to more local people. To get project inquiries, set up a campaign in Ads Manager that optimises for a completed funnel or a booked consultation." },
    ],
    sources: [NCS_CREATIVE, INSTANT_FORMS],
    related: [
      landingCard,
      caseCard,
      { href: "/insights/how-to-get-interior-design-clients", anchor: "How to get interior design clients", note: "Where ads fit in the full plan." },
      { href: "/services/meta-ads", anchor: "Meta Ads lead generation", note: "What Madvert Labs handles in a Meta Ads campaign." },
    ],
    cta: {
      title: "See the Ads and the Funnel",
      accent: "Working Together",
      body: "The interior design page shows real campaign creatives, a live funnel and the reason we do not use Meta lead forms for design projects.",
      label: "See the Live Funnel",
    },
  },

  /* ───────────────────────── Client questions ───────────────────────── */
  {
    category: "Interior design",
    slug: "interior-design-client-questions",
    title: "Questions to Ask an Interior Design Client Before the First Consultation",
    metaTitle: "Questions to Ask Interior Design Clients First",
    description: "The questions an interior design firm should ask before the first consultation: five for the website form, the rest for the call, and how to use the answers.",
    eyebrow: "Interior Design Guide",
    answer: [
      "Before the first consultation, ask an interior design client five things: the type and location of the property, its size, the scope of work, the finish level or budget range, and when they want to start. Those answers tell you if the project fits your studio.",
      "Keep questions about taste, family life and working style for the call. They matter for the design, but they make a website form long, and they do not decide whether you should meet.",
    ],
    author: "organization",
    cover: { src: "/images/insights/interior-design-client-questions.webp", alt: "Funnel step asking a homeowner to choose light upgrade, standard renovation or full turnkey fit-out" },
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    landing,
    sections: [
      {
        id: "form",
        label: "On the form",
        title: "Five questions for your website",
        blocks: [
          {
            type: "table",
            caption: "The short form",
            rowHeader: "Question",
            columns: ["Answers to offer", "What it tells you"],
            rows: [
              { label: "What are you designing, and where?", cells: ["Villa, apartment, townhouse, office. Then the area", "Whether you do this work and can reach the site"] },
              { label: "How big is it?", cells: ["Area, or number of bedrooms and bathrooms", "The likely size of the job"] },
              { label: "What needs to be done?", cells: ["Light upgrade, renovation, full turnkey", "Design only, or design and build"] },
              { label: "What finish do you have in mind?", cells: ["Essential, premium, signature, with a short note on each", "Budget, without the fear of naming a number"] },
              { label: "When do you want to start?", cells: ["Now, in 1 to 3 months, later, only exploring", "Who to call today and who to email"] },
            ],
          },
          { type: "p", text: "Use buttons, not empty boxes. Show one question per screen, and ask for the name and phone number last. The funnel in our [Casa Elegance case study](/case-studies/dubai-interior-design) follows this order, and you can try a version of it on the [interior design page](/interior-design)." },
        ],
      },
      {
        id: "budget",
        label: "Budget",
        title: "How to ask about budget without scaring people",
        blocks: [
          { type: "p", text: "Many homeowners do not hide their budget. They simply do not know what things cost. So help them choose:" },
          {
            type: "list",
            items: [
              "**Offer levels, not a blank box.** Describe what each level includes, such as materials, joinery and furniture.",
              "**Say why you ask.** “This helps us suggest materials you can afford.”",
              "**Give your minimum if you have one.** It is kinder than a call that ends in two minutes.",
            ],
          },
          { type: "p", text: "Designers interviewed by Business of Home about their intake forms said much the same. Several ask for a budget range and the scope together, so they can see early if the two match." },
        ],
      },
      {
        id: "call",
        label: "On the call",
        title: "Questions to keep for the first conversation",
        blocks: [
          {
            type: "checklist",
            label: "First call",
            items: [
              { text: "What made you start thinking about this now?", detail: "New keys, a new baby, a sale or a leak. The reason sets the urgency." },
              { text: "Who else will decide?", detail: "Try to have both partners, or the owner and the office manager, in the meeting." },
              { text: "Is it your home or an investment?", detail: "Houzz Pro notes that investors often want a simple process, while homeowners want to be more involved." },
              { text: "Is there a date you cannot move?", detail: "A wedding, a lease end or a school term." },
              { text: "Have you worked with a designer or contractor before?", detail: "A bad experience explains many worries." },
              { text: "How involved do you want to be?", detail: "Some want to choose every handle. Some want the keys back when it is done." },
              { text: "What does not work in the space today?", detail: "Problems are easier to describe than styles." },
              { text: "Who lives in or uses the space?", detail: "Children, parents, staff, pets and guests change the plan." },
              { text: "Which of our projects made you contact us?", detail: "It tells you the taste and which work to show more often." },
            ],
          },
        ],
      },
      {
        id: "use",
        label: "Use the answers",
        title: "Decide what happens next before the leads arrive",
        blocks: [
          { type: "p", text: "Questions are only useful if the answers change what you do. Agree the rules once, write them down and set them up in your CRM." },
          {
            type: "table",
            caption: "Example routing for a studio that wants full villa projects",
            rowHeader: "The answers say",
            columns: ["What to do", "How fast"],
            rows: [
              { label: "Villa, full turnkey, starting within 3 months", cells: ["A senior designer calls and offers two visit times", "Within the hour"] },
              { label: "Villa, full turnkey, only exploring", cells: ["Send a similar project, then regular emails", "Same day"] },
              { label: "Apartment, light upgrade", cells: ["Offer a smaller package, or refer them to a partner", "Within a day"] },
              { label: "Outside your area", cells: ["A polite no with a useful guide", "Automatic reply"] },
            ],
            note: "Example only. Your own project types, areas and minimum decide the rules.",
          },
          { type: "p", text: "Give the answers to whoever makes the call. Asking a homeowner to repeat the size of their villa undoes the good work of the form." },
        ],
      },
      {
        id: "avoid",
        label: "Avoid",
        title: "Questions that do not belong on the form",
        blocks: [
          {
            type: "list",
            items: [
              "**“Describe your style.”** Most people cannot. Show pictures on the call instead.",
              "**“Tell us about your project.”** A large empty box makes people close the page.",
              "**Full address and documents.** Ask when a visit is agreed.",
              "**Anything nobody reads.** If no one uses the answer, delete the question.",
            ],
          },
        ],
      },
    ],
    proof,
    faqs: [
      { q: "How many questions should an interior design inquiry form have?", a: "Five questions about the project, then the contact details, is a good start. Remove any question whose answer does not change what your team does next." },
      { q: "Should I ask for the budget on the first form?", a: "Yes, but as levels or ranges with a short explanation, not as an empty box. If your studio has a minimum project size, say it on the page." },
      { q: "What should a client bring to the first consultation?", a: "A floor plan if they have one, photos or a short video of the space, a list of what must stay, a few pictures they like, and the other person who will make the decision." },
      { q: "Is an intake form the same as a design questionnaire?", a: "No. The intake form is short and decides whether to meet. The design questionnaire is longer, comes after the client agrees to go ahead, and covers lifestyle, storage, colours and routines." },
    ],
    sources: [HOUZZ_QUESTIONS, BOH_INTAKE],
    related: [
      landingCard,
      caseCard,
      { href: "/insights/should-interior-designers-show-prices", anchor: "Should interior designers show prices online?", note: "How to answer “how much?” before the call." },
      { href: "/insights/how-to-automate-lead-follow-up", anchor: "How to automate lead follow-up", note: "What to send after the form is finished." },
    ],
    cta: {
      title: "Answer These Questions",
      accent: "as a Homeowner",
      body: "The live funnel on our interior design page asks them one screen at a time. Go through it and see what your designers would receive.",
      label: "Try the Live Funnel",
    },
  },

  /* ───────────────────────── Prices ───────────────────────── */
  {
    category: "Interior design",
    slug: "should-interior-designers-show-prices",
    title: "Should Interior Designers Show Prices on Their Website?",
    metaTitle: "Should Interior Designers Show Prices Online?",
    description: "Should an interior design or fit-out firm publish prices? When to show a range, a starting price or an instant estimate, and how to word it safely.",
    eyebrow: "Interior Design Guide",
    answer: [
      "Yes, most interior design and fit-out firms should show some price information, but not a fixed price list. A range, a minimum project size or an estimate based on a few questions is enough. It answers the first thing homeowners ask and filters out projects you would refuse anyway.",
      "The safest format is an estimate the visitor builds by choosing property, size, scope and finish. You give a useful answer, and you learn about the project at the same time.",
    ],
    author: "founder",
    cover: { src: "/images/insights/should-interior-designers-show-prices.webp", alt: "Estimate review screen listing property type, area, scope and finish level" },
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    landing,
    sections: [
      {
        id: "why-hide",
        label: "The worry",
        title: "Why studios hide their prices",
        blocks: [
          { type: "p", text: "The reasons are fair. Every project is different, competitors are watching, and a number without a visit can come back to hurt you. But hiding everything has a cost too: the visitor asks another studio, or sends “price?” on Instagram and your team spends the day answering it." },
          {
            type: "table",
            caption: "Common worries and a practical answer",
            rowHeader: "The worry",
            columns: ["What you can do"],
            rows: [
              { label: "“Every project is different”", cells: ["Show a range and list what moves it up or down"] },
              { label: "“Competitors will see it”", cells: ["They can already ask as a customer. Explain your value next to the number"] },
              { label: "“We will scare people away”", cells: ["You will lose some who could not afford you, before a site visit instead of after"] },
              { label: "“They will hold us to it”", cells: ["Call it an estimate, date it and say what it leaves out"] },
            ],
          },
        ],
      },
      {
        id: "options",
        label: "Options",
        title: "Four ways to show a price",
        blocks: [
          {
            type: "table",
            caption: "Price formats for a design firm",
            rowHeader: "Format",
            columns: ["Best for", "Watch out for"],
            rows: [
              { label: "Minimum project size", cells: ["High-end studios with few projects a year", "Says nothing about a typical project"] },
              { label: "Range per project type", cells: ["Firms that repeat similar work, such as apartments", "A very wide range helps nobody"] },
              { label: "Fixed package", cells: ["Design only services, single rooms, consultations", "Needs a strict list of what is included"] },
              { label: "Estimate from a few questions", cells: ["Renovation and turnkey fit-out", "Needs honest rates behind it and regular updates"] },
            ],
          },
          { type: "p", text: "You can use more than one. A fixed fee for the first consultation and an estimate for the full project work well together." },
        ],
      },
      {
        id: "estimate",
        label: "Estimate flow",
        title: "How an estimate becomes a good inquiry",
        blocks: [
          {
            type: "diagram",
            label: "From question to consultation",
            steps: [
              { name: "Choose", text: "Property type, size, scope and finish" },
              { name: "Review", text: "Check the answers before the estimate" },
              { name: "Estimate", text: "A range, with what is and is not included" },
              { name: "Consultation", text: "Book a call or visit to make it exact" },
            ],
          },
          { type: "p", text: "Casa Elegance Interiors in Dubai used this idea. The ads offered an interior design cost in two minutes, and the funnel asked for the property, details, scope and finish before the estimate review and the free consultation. The [case study](/case-studies/dubai-interior-design) reports 111 qualified inquiries at AED 93.02 each. You can go through a sample of the flow on our [interior design page](/interior-design)." },
          {
            type: "callout",
            label: "Example",
            text: ["A homeowner picks a 3 bedroom apartment, standard renovation and premium finish. The page shows a range, says furniture and permits are not included, and offers two consultation times. The designer opens the call knowing all of this."],
          },
        ],
      },
      {
        id: "wording",
        label: "Wording",
        title: "Word it so nobody is surprised later",
        blocks: [
          {
            type: "checklist",
            label: "Next to every price",
            items: [
              { text: "The words “estimate” or “starting from”.", detail: "And only if projects really do start there." },
              { text: "What is included.", detail: "Design, drawings, materials, labour, furniture, project management." },
              { text: "What is not included.", detail: "Taxes, permits, structural work and appliances are common surprises." },
              { text: "What changes the price.", detail: "Size, condition of the space, stone and joinery, deadline, building rules." },
              { text: "The date you last updated it.", detail: "Check the rates every quarter, or when material costs move." },
            ],
          },
          { type: "p", text: "Never show a low number only to get the click. The homeowner finds out at the proposal, and you have paid for a site visit that was lost before it began." },
        ],
      },
      {
        id: "sales",
        label: "On the call",
        title: "Use the price to start the talk, not to end it",
        blocks: [
          { type: "p", text: "When someone has seen a range, the first call changes. You no longer defend a number. You ask which parts matter most and show where the money goes. If the budget is short, offer a smaller scope or do the work in stages, before you offer a discount." },
          { type: "p", text: "Our list of [questions to ask before the first consultation](/insights/interior-design-client-questions) helps you prepare that conversation." },
        ],
      },
    ],
    proof,
    faqs: [
      { q: "Do interior designers lose clients by showing prices?", a: "You may get fewer inquiries. Those you lose are mostly people whose budget does not fit. Watch consultations and signed projects for two or three months to see the effect on your studio." },
      { q: "Should I show the price per square foot or square metre?", a: "Only with a clear description of scope and finish. The same area can cost very different amounts depending on kitchens, bathrooms, joinery and stone, so a rate alone can mislead." },
      { q: "What should I reply when someone only asks “price?”", a: "Give a range or your minimum straight away, then ask one question: “Is it an apartment or a villa, and what size?” A link to your estimate page also answers it at any hour." },
      { q: "Is an online estimate a legal quote?", a: "Treat it as information, say clearly that it is an estimate, and confirm the final price in a written proposal after the visit. Rules differ by country, so ask a local adviser to check your wording." },
    ],
    related: [
      landingCard,
      caseCard,
      { href: "/insights/interior-design-client-questions", anchor: "Questions to ask an interior design client", note: "What the estimate form should ask." },
      { href: "/insights/how-to-get-interior-design-clients", anchor: "How to get interior design clients", note: "The full plan from offer to signed project." },
    ],
    cta: {
      title: "Give Homeowners an Estimate,",
      accent: "Get a Real Brief",
      body: "See how the estimate funnel works on our interior design page, then decide if your studio should have one.",
      label: "Try the Live Funnel",
    },
  },

  /* ───────────────────────── SEO ───────────────────────── */
  {
    category: "Interior design",
    slug: "seo-for-interior-designers",
    title: "SEO for Interior Designers: Google, Images, Maps and ChatGPT",
    metaTitle: "SEO for Interior Designers: Google, Maps and AI",
    description: "SEO for interior designers in plain words: the pages to build, how to prepare project photos, how to set up Google Maps and how to appear in AI answers.",
    eyebrow: "Interior Design Guide",
    answer: [
      "SEO for interior designers comes down to four jobs: one page for each service and area you really work in, project pages that explain the work in words as well as photos, a complete Google Business Profile with steady reviews, and clear facts about your firm that Google and AI assistants can read.",
      "The usual weak point is the portfolio. Search engines need text to understand a project, and most design websites show twenty photos and no words.",
    ],
    author: "founder",
    cover: { src: "/images/insights/seo-for-interior-designers.webp", alt: "Living room project photo beside the page details that help search engines understand it" },
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    landing,
    sections: [
      {
        id: "pages",
        label: "Pages",
        title: "Build a page for every search you want",
        blocks: [
          { type: "p", text: "A homepage that says “timeless spaces” cannot answer “villa renovation company in Dubai”. Make a page for each real service, and name the place where you do it." },
          {
            type: "table",
            caption: "Which page answers which search",
            rowHeader: "Someone searches",
            columns: ["They need", "Your page"],
            rows: [
              { label: "Interior designer near me", cells: ["A local firm they can trust", "Google Business Profile and homepage"] },
              { label: "Villa renovation company in your city", cells: ["Proof you do villas", "Villa renovation service page"] },
              { label: "Office fit-out cost", cells: ["A range and what changes it", "Cost guide or estimate page"] },
              { label: "Small apartment living room ideas", cells: ["Inspiration, no plan to hire yet", "Project page or article"] },
            ],
            note: "Example searches. Check real demand in your city with Search Console or a keyword tool.",
          },
          { type: "p", text: "Do not make copies of one page for cities where you have no team or projects. Thin pages like that help nobody." },
        ],
      },
      {
        id: "projects",
        label: "Portfolio",
        title: "Turn project photos into project pages",
        blocks: [
          { type: "p", text: "Give each of your best projects its own page with 200 to 400 honest words. You already say all of this in client meetings." },
          {
            type: "checklist",
            label: "What to write on a project page",
            items: [
              { text: "The property, area and size.", detail: "For example “4 bedroom villa, Sharjah”. Leave out the client's name and address unless they agree." },
              { text: "What was wrong before.", detail: "Dark kitchen, no storage, bad layout." },
              { text: "What you did.", detail: "Scope, materials, joinery, lighting, and who built it." },
              { text: "One hard decision and why you made it.", detail: "This is what makes you sound like an expert." },
              { text: "How long it took, and a client quote if you have one.", detail: "Use real words from a real client." },
              { text: "A link to the service page and a way to start a project.", detail: "Many portfolio pages end with nothing to click." },
            ],
          },
        ],
      },
      {
        id: "images",
        label: "Images",
        title: "Help Google understand your photos",
        blocks: [
          { type: "p", text: "People look for interiors in pictures, so image search matters more for you than for most firms. [Google's image guidance](https://developers.google.com/search/docs/appearance/google-images) is short and clear:" },
          {
            type: "list",
            items: [
              "**Write alt text for each photo.** Google calls it the most important attribute for describing an image. “Walnut kitchen island with brass lights in a Dubai villa” is good. A list of keywords is not.",
              "**Use short, descriptive file names.** “walnut-kitchen-island.jpg”, not “IMG_0023.jpg”.",
              "**Put photos next to the text about them.** Google uses the content of the page to understand the image.",
              "**Use normal image tags.** Google says it does not index images placed as CSS backgrounds, which many portfolio themes use.",
              "**Keep files light.** Large photos make the page slow on a phone.",
            ],
          },
        ],
      },
      {
        id: "maps",
        label: "Maps",
        title: "Set up Google Maps properly",
        blocks: [
          { type: "p", text: "Google says local results are mainly based on relevance, distance and popularity, and that more reviews and positive ratings can help local ranking. So:" },
          {
            type: "list",
            items: [
              "**Fill in the whole profile:** category, services, hours, phone, website and photos of real projects.",
              "**Be honest about the address.** If you have no office that clients visit, Google's guidelines tell service-area businesses to hide the address and set the area they serve.",
              "**Do not use an empty virtual office.** Google does not allow it unless your staff are there during business hours.",
              "**Ask for a review at handover,** when the client is happiest, and reply to every one.",
            ],
          },
        ],
      },
      {
        id: "ai",
        label: "AI answers",
        title: "Appear when people ask ChatGPT for a designer",
        blocks: [
          { type: "p", text: "Homeowners can now ask an assistant which firms to consider. Nobody can guarantee a mention, but you can make it easier:" },
          {
            type: "list",
            items: [
              "**State the facts in plain text:** what you do, for whom, where, your minimum project and how you work.",
              "**Keep the name, phone and services the same** on your website, Google, Instagram, Houzz and other profiles.",
              "**Do not block OAI-SearchBot.** OpenAI says it only includes content in ChatGPT search summaries when this crawler is not blocked.",
              "**Answer real questions** on cost, time, approvals and process, with the answer in the first two lines.",
            ],
          },
          { type: "p", text: "The longer version is in [how to optimize your website for ChatGPT](/insights/how-to-optimize-website-for-chatgpt)." },
        ],
      },
      {
        id: "convert",
        label: "Inquiries",
        title: "Give the visitor something better than a contact form",
        blocks: [
          { type: "p", text: "Ranking is half the work. When a homeowner lands on your page, offer a next step that suits the project, such as an estimate based on property, size, scope and finish. Our [interior design page](/interior-design) has a working example, and the [Casa Elegance case study](/case-studies/dubai-interior-design) shows the same kind of funnel behind paid ads." },
          { type: "p", text: "SEO takes months. If you need inquiries sooner, run [Facebook and Instagram ads](/insights/facebook-ads-for-interior-designers) to the same page while your rankings grow." },
        ],
      },
    ],
    proof: { ...proof, intro: `This campaign used paid ads, not SEO. It is here because the page after the click matters for both. The [case study](${CASE}) counts inquiries and does not state how many projects followed.` },
    faqs: [
      { q: "How long does SEO take for an interior design firm?", a: "Expect months, not weeks. It depends on your city, your competitors, the age of your website and how many useful pages you publish. The Google Business Profile and project pages are good places to begin." },
      { q: "Is Instagram enough, or do I need a website?", a: "Instagram shows taste, but you do not control who sees it, and it is a poor place to ask about property, size and scope. A small website with good project pages gives search engines and clients something to read." },
      { q: "What should interior designers blog about?", a: "Answer the questions clients ask before they hire: cost, time, approvals, what to do first and how to choose materials. Use your own projects as examples. Skip general trend lists that every website has." },
      { q: "Does Houzz or another directory help SEO?", a: "A complete, accurate profile can bring visitors and confirms your details. Treat it as support for your own website, not as a replacement." },
    ],
    sources: [GOOGLE_IMAGES, GOOGLE_LOCAL, GOOGLE_PROFILE, OPENAI_PUBLISHERS],
    related: [
      landingCard,
      caseCard,
      { href: "/insights/how-to-get-interior-design-clients", anchor: "How to get interior design clients", note: "Where search fits beside referrals and ads." },
      { href: "/services/seo", anchor: "SEO services", note: "What Madvert Labs does for search visibility." },
    ],
    cta: {
      title: "Turn Visitors Into",
      accent: "Project Briefs",
      body: "See the page and funnel we build for interior design and fit-out firms, and try it as a homeowner.",
      label: "See the Live Funnel",
    },
  },
];
