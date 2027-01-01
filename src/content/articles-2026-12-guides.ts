import type { Article } from "./articles";

/** Guides published together on 23 December 2026 (docs/seo/december-2026-campaign.csv). */
export const december2026Guides: Article[] = [
  {
    slug: "b2b-exporter-accepted-rfq-criteria",
    title: "What Should a B2B Exporter Count as an Accepted RFQ Before Paying an Agency?",
    metaTitle: "Accepted RFQ Criteria for B2B Exporters",
    description: "An acceptance sheet for exporters paying an agency per RFQ: required fields, rejection reasons, duplicates and a 48-hour review window agreed before launch.",
    eyebrow: "Buyer’s guide",
    category: "Lead generation",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Count an RFQ as accepted only when a reachable business buyer has asked for a price on something you make, with enough detail to quote: product, quantity, destination and timeline. Write those fields, the rejection reasons and the review window into the agreement before the first campaign runs, and pay only for records that pass.",
    ],
    sections: [
      {
        id: "definition",
        label: "Definition",
        title: "Separate an enquiry from a quotable request",
        blocks: [
          {
            type: "p",
            text: "An exporter receives many messages that look like demand: a catalogue request, a supplier pitch, a student project, a buyer asking for prices with no quantity. A [qualified RFQ](/glossary/qualified-rfq) is narrower. Your estimator can open it and start pricing without a discovery call.",
          },
          {
            type: "p",
            text: "Agree that definition in writing with the agency, using your own product lines. A garment exporter, a surgical instrument maker and a custom patch manufacturer will each need different minimum details. The test is simple: could your sales team send a quotation or a precise follow-up question within one working day?",
          },
        ],
      },
      {
        id: "acceptance-sheet",
        label: "Acceptance sheet",
        title: "The RFQ acceptance sheet",
        blocks: [
          {
            type: "p",
            text: "Copy this sheet into the agreement and into the CRM as required fields. Mark each line as required or optional for your business before launch, not after the first invoice.",
          },
          {
            type: "table",
            caption: "RFQ acceptance sheet (adapt the fields to your product lines)",
            rowHeader: "Field",
            columns: ["Accept when", "Reject or hold when"],
            rows: [
              {
                label: "Buyer identity",
                cells: [
                  "Named person with a business email, company website or verifiable company page",
                  "No name, a free email with no company trace, or a known competitor",
                ],
              },
              { label: "Product", cells: ["Matches a product line or capability you list", "Asks for something you do not make or source"] },
              {
                label: "Quantity",
                cells: ["A number or a range at or above your minimum order quantity", "No quantity, or below your minimum with no sample request agreed"],
              },
              {
                label: "Specification",
                cells: ["Size, material, finish or a reference file, as your line requires", "Too vague to price, after one clarification attempt"],
              },
              { label: "Destination", cells: ["Country and city, or delivery terms such as FOB or DDP", "Missing, when freight changes the price"] },
              { label: "Timeline", cells: ["A required delivery or decision date", "No timeline, if you have agreed it is required"] },
              {
                label: "Contactability",
                cells: ["Answers email, phone or WhatsApp within the review window", "Bounced email, wrong number or no reply after the agreed attempts"],
              },
              {
                label: "Uniqueness",
                cells: ["First record from this buyer for this product in the period", "Repeat submission or correction of an existing request"],
              },
            ],
          },
          {
            type: "p",
            text: "Keep the sheet short. Every extra required field lowers form completion, so only require what changes the price or the decision to quote. Specification can often be collected in the first reply rather than on the form.",
          },
        ],
      },
      {
        id: "billing-rules",
        label: "Billing rules",
        title: "Write the edge cases into the agreement",
        blocks: [
          { type: "p", text: "Most disputes come from records nobody discussed. Settle these before launch:" },
          {
            type: "checklist",
            label: "Clauses to agree",
            items: [
              {
                text: "Review window",
                detail: "The exporter accepts or rejects each record within an agreed period, for example 48 working hours. Records not reviewed in time count as accepted.",
              },
              { text: "Rejection reasons", detail: "Each rejection carries one reason from the sheet, so the agency can fix targeting or the form." },
              { text: "Duplicates", detail: "A correction or second submission from the same buyer attaches to the original record and is billed once." },
              {
                text: "Unreachable buyers",
                detail: "Agree the number of contact attempts and the channels before a record can be rejected as unreachable.",
              },
              { text: "Won and lost deals", detail: "Acceptance is about quotability, not the outcome. A lost quote is still an accepted RFQ." },
              { text: "Credits", detail: "State whether rejected records are credited against the next invoice or never billed." },
            ],
          },
          {
            type: "callout",
            label: "Why acceptance, not sales",
            text: [
              "An agency controls the targeting, offer and form. It does not control your pricing, lead time or follow-up. Paying on accepted RFQs keeps each side responsible for what it can change. Track quotes sent and orders won separately to judge the channel over time.",
            ],
          },
        ],
      },
      {
        id: "worked-example",
        label: "Worked example",
        title: "Reconcile one month of records",
        blocks: [
          { type: "p", text: "Illustrative month for a Sialkot exporter paying per accepted RFQ:" },
          {
            type: "table",
            caption: "Illustrative reconciliation, not a client result",
            rowHeader: "Stage",
            columns: ["Records", "Note"],
            rows: [
              { label: "Form submissions", cells: ["64", "Everything the campaign delivered"] },
              { label: "Duplicates merged", cells: ["6", "Corrections and repeat submissions"] },
              { label: "Rejected: out of scope", cells: ["9", "Products the factory does not make"] },
              { label: "Rejected: below minimum order", cells: ["7", "No sample order agreed"] },
              { label: "Rejected: unreachable", cells: ["4", "Three attempts over two days"] },
              { label: "Accepted RFQs", cells: ["38", "Billable at the agreed rate"] },
              { label: "Quotes sent", cells: ["31", "Seven accepted RFQs not yet quoted"] },
            ],
          },
          {
            type: "p",
            text: "Two decisions follow. The agency should address the 16 out-of-scope and below-minimum records, perhaps by stating the minimum order on the landing page. The exporter should ask why seven accepted RFQs have no quote before buying more volume. The [cost per qualified lead calculator](/tools/cost-per-qualified-lead-calculator) turns the same counts into cost per accepted RFQ and cost per order.",
          },
        ],
      },
      {
        id: "before-signing",
        label: "Before you sign",
        title: "Test the definition on sample records",
        blocks: [
          {
            type: "p",
            text: "Write five sample records, including one borderline case, and ask the agency and your sales lead to classify them separately. Where they disagree, tighten the sheet and repeat. If the agency also handles delivery into your CRM, use the checks in our guide to [white-label lead generation handoffs](/insights/white-label-lead-generation-handoff), which covers record identifiers, notifications and stage ownership.",
          },
          {
            type: "p",
            text: "When you compare providers, ask each one to fill in the same acceptance sheet and quote a price per accepted RFQ. Our [B2B lead generation service](/services/b2b-lead-generation) works this way, and the [agency lead generation case study](/case-studies/agency-lead-generation) shows how qualified applications were reported.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Should an exporter pay per RFQ or per order?",
        a: "Per accepted RFQ is usually fairer, because the agency cannot control pricing, lead time or follow-up. Track orders separately to judge the channel over several months.",
      },
      {
        q: "Who decides whether an RFQ is accepted?",
        a: "The exporter, using the written sheet and within the agreed review window. Each rejection should carry a reason the agency can act on.",
      },
      {
        q: "What about buyers who only want a sample?",
        a: "Decide in advance. Some exporters accept sample requests above a stated value; others treat them as a separate, lower-priced record type.",
      },
    ],
    related: [
      { href: "/services/b2b-lead-generation", anchor: "B2B lead generation", note: "How we price and report qualified RFQs." },
      { href: "/glossary/qualified-rfq", anchor: "What is a qualified RFQ?", note: "The short definition behind the acceptance sheet." },
      {
        href: "/insights/white-label-lead-generation-handoff",
        anchor: "White-label lead handoff",
        note: "Record delivery, notifications and stage ownership.",
      },
    ],
    cta: {
      title: "Agree your RFQ definition before launch",
      body: "Send us your product lines and minimum order quantities. We will draft an acceptance sheet your sales team can review.",
      label: "Book a Business Strategy Call",
    },
  },
  {
    slug: "missed-call-audit-before-lead-spend",
    title: "Should You Buy More Leads or Fix Missed Calls First?",
    metaTitle: "Audit Missed Calls Before Raising Lead Spend",
    description: "Use last week's call log to work out how many paid enquiries went unanswered, and decide whether to raise ad spend or improve callback coverage first.",
    eyebrow: "Buyer’s guide",
    category: "Lead generation",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Pull last week's inbound calls and count how many were answered live, returned within an hour, returned later or never returned. If more than about one in ten paid calls had no answer and no callback, fix coverage before you raise spend, because extra budget will buy more calls that meet the same gap.",
    ],
    sections: [
      {
        id: "data",
        label: "Step 1",
        title: "Collect one week of call data",
        blocks: [
          {
            type: "p",
            text: "You need four numbers per day: calls received, calls answered live, missed calls returned within one hour, and missed calls returned later or not at all. Your phone system, PBX or call-tracking report usually has the first two. The callback columns may need a manual check of outgoing calls against missed numbers.",
          },
          {
            type: "p",
            text: "If calls come from Google Ads, the [call reporting in Google Ads](https://support.google.com/google-ads/answer/6095882) shows call start time, duration and whether a call was missed, when a Google forwarding number is used. Add WhatsApp calls and messages to the sheet if your ads offer that route, since they wait in the same queue.",
          },
        ],
      },
      {
        id: "worksheet",
        label: "Step 2",
        title: "Fill in the missed-call worksheet",
        blocks: [
          {
            type: "table",
            caption: "Missed-call worksheet, with an illustrative week filled in",
            rowHeader: "Line",
            columns: ["How to get it", "Illustrative week"],
            rows: [
              { label: "A. Calls received", cells: ["Phone system or call report", "140"] },
              { label: "B. Answered live", cells: ["Phone system", "98"] },
              { label: "C. Missed, returned within 1 hour", cells: ["Outgoing calls matched to missed numbers", "18"] },
              { label: "D. Missed, returned after 1 hour", cells: ["Same check", "9"] },
              { label: "E. Missed, never returned", cells: ["A − B − C − D", "15"] },
              { label: "F. Unanswered share", cells: ["E ÷ A", "10.7%"] },
              { label: "G. Late or no response share", cells: ["(D + E) ÷ A", "17.1%"] },
              { label: "H. Ad cost for the week", cells: ["Ads accounts", "PKR 210,000"] },
              { label: "I. Cost per call", cells: ["H ÷ A", "PKR 1,500"] },
              { label: "J. Spend on calls nobody returned", cells: ["E × I", "PKR 22,500"] },
            ],
          },
          {
            type: "p",
            text: "Line J is the number owners usually find persuasive: in this illustrative week, about PKR 22,500 of ad spend bought calls that nobody ever returned. Calls returned after an hour (line D) are not lost, but in many service categories the caller has already contacted the next business by then.",
          },
        ],
      },
      {
        id: "decision",
        label: "Step 3",
        title: "Decide: more spend or better coverage",
        blocks: [
          {
            type: "diagram",
            label: "Decision path",
            steps: [
              { name: "Unanswered share above 10%?", text: "Fix coverage first. Hold spend steady until it falls." },
              { name: "Late or no response above 20%?", text: "Add a callback rule and an owner for each shift before scaling." },
              { name: "Both below the line?", text: "Coverage is not the bottleneck. Judge spend on cost per qualified enquiry." },
              { name: "Misses bunched in hours?", text: "Change ad scheduling or staffing for those hours, not the whole budget." },
            ],
          },
          {
            type: "p",
            text: "The 10% and 20% lines are starting thresholds, not industry standards. Set your own based on what a missed caller is worth. A clinic booking appointments and an exporter taking RFQs will tolerate different gaps.",
          },
          {
            type: "p",
            text: "Look at when the misses happen. If most fall during lunch, after 6 pm or on Fridays, the fix might be a shift change or an ad schedule that pauses call-only ads outside staffed hours. Google Ads lets you show [call assets](https://support.google.com/google-ads/answer/2453991) only when your business can answer.",
          },
        ],
      },
      {
        id: "fixes",
        label: "Step 4",
        title: "Coverage fixes, cheapest first",
        blocks: [
          {
            type: "checklist",
            label: "Fixes to try before raising spend",
            items: [
              { text: "Name an owner per shift", detail: "One person is responsible for returning every missed call in that period." },
              { text: "Set a callback rule", detail: "For example, every missed call is returned within 15 minutes during working hours." },
              {
                text: "Send an instant text or WhatsApp reply",
                detail: "Acknowledge the missed call and offer a time. Follow WhatsApp Business messaging rules.",
              },
              { text: "Match ad hours to staffed hours", detail: "Schedule call-focused ads for the hours someone can answer." },
              { text: "Log the outcome of every call", detail: "Qualified, not a fit, spam or wrong number, so the ads can be judged on quality." },
            ],
          },
          {
            type: "p",
            text: "If callbacks keep slipping, automation helps: missed-call alerts, an instant reply and a task in the CRM. Our guide on [how to automate lead follow-up](/insights/how-to-automate-lead-follow-up) explains the setup, and a [revenue response system](/glossary/revenue-response-system) describes the full loop from enquiry to booked appointment.",
          },
        ],
      },
      {
        id: "measure",
        label: "Step 5",
        title: "Re-run the worksheet after two weeks",
        blocks: [
          {
            type: "p",
            text: "Repeat the worksheet with the same definitions. If the unanswered share falls and spend is unchanged, the extra conversations came from better coverage, not from more budget. Only then test a spend increase, and judge it on qualified calls rather than total calls.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What if my phone system does not show missed calls?",
        a: "Use a call-tracking number or a Google forwarding number for ad traffic, or ask the receptionist to log missed calls by hand for one week. One honest week is enough to decide.",
      },
      { q: "Does a voicemail count as answered?", a: "No. Count it as missed until someone returns the call, and record when they did." },
      {
        q: "Should I stop ads when no one can answer?",
        a: "For call-focused campaigns, usually yes. Form and WhatsApp campaigns can keep running if someone replies first thing next morning.",
      },
    ],
    related: [
      {
        href: "/services/automation-revenue-systems",
        anchor: "CRM and follow-up automation",
        note: "Missed-call alerts, instant replies and callback tasks.",
      },
      { href: "/insights/how-to-automate-lead-follow-up", anchor: "Automate lead follow-up", note: "The steps behind a reliable first response." },
      { href: "/services/ai-agents", anchor: "AI lead response agents", note: "Out-of-hours replies on WhatsApp and website chat." },
    ],
    sources: [
      { title: "Measure calls from ads", publisher: "Google Ads Help", url: "https://support.google.com/google-ads/answer/6095882" },
      { title: "About call assets", publisher: "Google Ads Help", url: "https://support.google.com/google-ads/answer/2453991" },
    ],
    cta: {
      title: "Bring last week's call log",
      body: "We will fill in the worksheet with you and show whether your next rupee should go to ads or to callback coverage.",
      label: "Book a Business Strategy Call",
    },
  },
  {
    slug: "compare-lead-sources-different-sales-cycles",
    title: "How Can a Sales Manager Compare Two Lead Sources with Different Closing Times?",
    metaTitle: "Compare Lead Sources with Different Sales Cycles",
    description: "Compare lead sources fairly when one closes in days and another in months: monthly cohorts, a fixed observation window and cost per won deal at the same age.",
    eyebrow: "Buyer’s guide",
    category: "Measurement",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Group leads by the month they arrived, then compare each source at the same age, for example 30, 60 and 90 days after arrival. Judge them on cost per qualified lead early and cost per won deal once both cohorts have had the same time to close, rather than on whichever source closes first.",
    ],
    sections: [
      {
        id: "problem",
        label: "The problem",
        title: "Why this month's report favours the fast source",
        blocks: [
          {
            type: "p",
            text: "Suppose Meta lead forms close in about two weeks and Google Search enquiries for larger projects close in about two months. A report on deals won this month counts most of Meta's recent leads and almost none of Google's. The slow source looks worse even if its leads are worth more.",
          },
          {
            type: "p",
            text: "Ad platforms face the same issue. Google Ads only credits a conversion within its [conversion window](https://support.google.com/google-ads/answer/3123169), so a sale that closes after the window is not counted unless the window is long enough. Your CRM report should not repeat that mistake.",
          },
        ],
      },
      {
        id: "cohorts",
        label: "Method",
        title: "Build a cohort table",
        blocks: [
          {
            type: "p",
            text: "Export leads with three fields: source, date created and date won (blank if open). Group by source and month created. Then count, for each cohort, how many were won within 30, 60 and 90 days of arrival.",
          },
          {
            type: "table",
            caption: "Illustrative September cohorts, not client results",
            rowHeader: "Measure",
            columns: ["Source A: Meta lead forms", "Source B: Google Search"],
            rows: [
              { label: "Ad spend", cells: ["PKR 300,000", "PKR 300,000"] },
              { label: "Leads", cells: ["200", "60"] },
              { label: "Qualified leads", cells: ["50", "36"] },
              { label: "Cost per qualified lead", cells: ["PKR 6,000", "PKR 8,333"] },
              { label: "Won by day 30", cells: ["6", "2"] },
              { label: "Won by day 60", cells: ["8", "7"] },
              { label: "Won by day 90", cells: ["8", "10"] },
              { label: "Cost per won deal at day 90", cells: ["PKR 37,500", "PKR 30,000"] },
              { label: "Average deal value", cells: ["PKR 90,000", "PKR 160,000"] },
            ],
          },
          {
            type: "p",
            text: "At day 30, Source A looks three times better. At day 90, Source B has won more deals for the same spend, at a higher average value. Neither number is wrong; they answer different questions. Day-30 figures tell you about cash flow. Day-90 figures tell you which source builds more revenue.",
          },
        ],
      },
      {
        id: "window",
        label: "Observation window",
        title: "Pick the window from your own sales data",
        blocks: [
          {
            type: "p",
            text: "Look at deals won last quarter and find how many days most of them took from first enquiry to signature. Choose a window that covers most of them, perhaps 60 or 90 days. Compare sources only on cohorts old enough to have completed that window.",
          },
          {
            type: "checklist",
            label: "Rules that keep the comparison fair",
            items: [
              { text: "Same qualification rule for both sources", detail: "Write it down. See [what a qualified lead means](/glossary/qualified-lead)." },
              { text: "Same follow-up speed", detail: "A source that waits two days for a callback will close less, whatever its quality." },
              { text: "Same cost basis", detail: "Include agency fees and creative costs for both, or for neither." },
              { text: "Only compare mature cohorts", detail: "Mark open cohorts as provisional in the report." },
            ],
          },
        ],
      },
      {
        id: "decision",
        label: "Decision",
        title: "Turn the cohort table into a budget decision",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "While cohorts mature, judge both sources on cost per qualified lead and the share of qualified leads booked into a meeting.",
              "Once a cohort completes the window, compare cost per won deal and revenue per rupee spent.",
              "Move budget gradually towards the better mature result, and keep the faster source if you need near-term cash flow.",
              "Feed won deals back to the ad platforms. Google Ads supports [offline conversion imports](https://support.google.com/google-ads/answer/7012522), so bidding can learn from closed revenue rather than form fills.",
            ],
          },
          {
            type: "p",
            text: "The [cost per qualified lead calculator](/tools/cost-per-qualified-lead-calculator) works out cost per qualified lead and cost per closed deal for each source. For the wider choice between platforms, read [Meta Ads vs Google Ads for lead generation](/insights/meta-ads-vs-google-ads-lead-generation).",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "How many leads does a cohort need?",
        a: "Enough that one extra won deal does not swing the result. With fewer than about five won deals per source, treat the comparison as a direction, not a verdict.",
      },
      {
        q: "What if a lead touches both sources?",
        a: "Pick one rule, such as first touch or the source on the lead form, and apply it to both cohorts. Changing the rule mid-comparison breaks the table.",
      },
      {
        q: "Can the agency produce this report?",
        a: "Yes, if it has read access to the CRM stages and won dates. Ask for the cohort table monthly, with open cohorts marked provisional.",
      },
    ],
    related: [
      { href: "/tools/cost-per-qualified-lead-calculator", anchor: "CPL and CPQL calculator", note: "Cost per qualified lead and per closed deal." },
      {
        href: "/insights/meta-ads-vs-google-ads-lead-generation",
        anchor: "Meta Ads vs Google Ads",
        note: "How the two platforms differ for lead generation.",
      },
      { href: "/services/client-acquisition", anchor: "Client acquisition", note: "Campaigns judged on qualified leads and revenue." },
    ],
    sources: [
      { title: "About conversion windows", publisher: "Google Ads Help", url: "https://support.google.com/google-ads/answer/3123169" },
      {
        title: "Set up offline conversions using Google Click ID (GCLID)",
        publisher: "Google Ads Help",
        url: "https://support.google.com/google-ads/answer/7012522",
      },
    ],
    cta: {
      title: "Compare your sources on the same clock",
      body: "Share an export of last quarter's leads. We will build the cohort table and show which source earns more at the same age.",
      label: "Book a Business Strategy Call",
    },
  },
  {
    slug: "seo-services-karachi-what-to-expect",
    title: "What Should SEO Services in Karachi Include in the First 90 Days?",
    metaTitle: "SEO Services in Karachi: The First 90 Days",
    description: "A month-by-month plan for the first 90 days of SEO in Karachi: what should be delivered, what you must supply, and which results are too early to judge.",
    category: "SEO & AI search",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "In the first 90 days, expect three things: technical and Google Business Profile problems fixed, your main service pages rewritten around what Karachi buyers search, and a measurement setup you can open yourself. Expect early movement in impressions, not a full pipeline. A provider who promises page one by a date is promising something Google does not sell.",
    ],
    sections: [
      {
        id: "month-one",
        label: "Month one",
        title: "Fix what stops the site being found",
        blocks: [
          {
            type: "p",
            text: "Work starts with access: Search Console, analytics, the website and the Google Business Profile, all under accounts your business owns. The provider should then hand over a short list of faults ranked by effect on enquiries, not a 90-page export from a crawler.",
          },
          {
            type: "checklist",
            label: "Month one",
            items: [
              { text: "Indexing", detail: "Every service page you sell from is indexed, or there is a written reason why not." },
              { text: "Business Profile", detail: "Name, address, phone, hours and categories match the website and the sign on your door." },
              { text: "Baseline", detail: "Clicks, impressions, calls and form enquiries for the previous 28 days, saved before anything changes." },
            ],
          },
        ],
      },
      {
        id: "months-two-and-three",
        label: "Months two and three",
        title: "Months two and three: build pages people can buy from",
        blocks: [
          {
            type: "p",
            text: "A Karachi clinic, contractor or law firm usually has one page listing everything it does. Splitting that into one strong page per service gives Google something specific to rank and gives the visitor a reason to call. Each page should say who the service is for, the areas served, how the work is priced and what happens after an enquiry.",
          },
          {
            type: "table",
            caption: "What to expect by when",
            rowHeader: "Period",
            columns: ["You should receive", "Too early to judge"],
            rows: [
              { label: "Days 1 to 30", cells: ["Access, baseline, fault list, first fixes live", "Rankings for competitive terms"] },
              { label: "Days 31 to 60", cells: ["Two to four rewritten service pages, profile updated", "Cost per enquiry"] },
              {
                label: "Days 61 to 90",
                cells: ["More pages, first local mentions or reviews, a review of queries gained", "Return on the whole retainer"],
              },
            ],
          },
        ],
      },
      {
        id: "your-side",
        label: "Your side",
        title: "What the provider cannot do without you",
        blocks: [
          {
            type: "p",
            text: "Projects stall because nobody at the business answers questions. Name one person who can supply job photos, prices or price ranges, common objections and approval within two working days. If the pages say nothing a competitor could not also say, the missing ingredient is usually your knowledge, not more keywords.",
          },
        ],
      },
      {
        id: "the-day-90-meeting",
        label: "The day-90 meeting",
        title: "The day-90 meeting: decide whether to continue",
        blocks: [
          {
            type: "p",
            text: "Open Search Console together. Are the new pages indexed? Are they gaining impressions for searches a buyer would make, such as a service plus an area? Did the fixes ship? If the answers are yes, keep going and start judging enquiries. If the work list is still open, the problem is delivery, and another quarter will not fix it.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Can SEO bring enquiries within 90 days?",
        a: "Sometimes, mainly from Business Profile fixes and low-competition local searches. Treat it as a bonus. Competitive city-wide terms usually need longer.",
      },
      {
        q: "Do I need a Karachi-based SEO provider?",
        a: "Not strictly. Local knowledge helps with areas, languages and photos, but access, proof of work and clear reporting matter more.",
      },
    ],
    related: [
      { href: "/services/seo", anchor: "SEO services", note: "What we deliver and how we report it." },
      { href: "/digital-marketing-agency-karachi", anchor: "Digital marketing agency in Karachi", note: "Our office and services in Karachi." },
      {
        href: "/insights/seo-audit-deliverables",
        anchor: "What to Ask an SEO Audit Agency to Deliver",
        note: "What the opening audit should hand over.",
      },
    ],
    sources: [
      {
        title: "Tips to improve your local ranking on Google",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/7091",
      },
    ],
    cta: {
      title: "Want a 90-day plan for your site?",
      body: "Bring your website and three services you most want to sell. We will show you what we would fix first.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "seo-company-pakistan-proposal-checklist",
    title: "How Do You Choose an SEO Company in Pakistan? A Proposal Checklist",
    metaTitle: "Choosing an SEO Company in Pakistan: Checklist",
    description: "Score SEO proposals from Pakistani companies on ownership, named work, proof and reporting, and learn which promises should end the conversation early.",
    category: "SEO & AI search",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Ask every SEO company for the same five things: the pages they will change first, who does the work, a live client they can show in Search Console, what you own if you leave, and how enquiries will be counted. Choose the proposal that answers all five in plain language. Price only becomes comparable after that.",
    ],
    sections: [
      {
        id: "same-brief",
        label: "Same brief",
        title: "Same brief: make the proposals comparable",
        blocks: [
          {
            type: "p",
            text: "Send each company an identical one-page brief: your website, the two services with the best margin, the cities you serve and the number of enquiries you handle now. Proposals built on different assumptions cannot be compared, and a company that quotes without asking about any of this is quoting a package.",
          },
        ],
      },
      {
        id: "scorecard",
        label: "Scorecard",
        title: "Score what is written, not what is said on the call",
        blocks: [
          {
            type: "table",
            caption: "SEO proposal scorecard",
            rowHeader: "Question",
            columns: ["Strong answer", "Weak answer"],
            rows: [
              { label: "First 30 days", cells: ["Names pages and faults on your site", "“On-page and off-page optimisation”"] },
              { label: "People", cells: ["Names who writes, who fixes and who reports", "“Our expert team”"] },
              { label: "Proof", cells: ["Live Search Console view with the client’s permission", "Screenshot with the domain hidden"] },
              { label: "Links", cells: ["Explains where mentions come from and why they fit", "A monthly quantity"] },
              { label: "Ownership", cells: ["All accounts and content stay in your name", "Assets are transferred on request"] },
              { label: "Measure", cells: ["Enquiries by page, plus rankings as context", "Rankings for 20 chosen keywords"] },
            ],
          },
          { type: "p", text: "Give each row 0, 1 or 2. Anything that scores zero on ownership should be fixed in the contract before you go further." },
        ],
      },
      {
        id: "walk-away",
        label: "Walk away",
        title: "Walk away: three promises that settle the question",
        blocks: [
          {
            type: "list",
            items: [
              "**Guaranteed first position.** Google says nobody can guarantee a number one ranking, and its own [guide to hiring an SEO](https://developers.google.com/search/docs/fundamentals/do-i-need-seo) warns about it.",
              "**A special relationship with Google.** There is no priority submission for search results.",
              "**Secret methods.** If they cannot explain it, you cannot assess the risk to your domain.",
            ],
          },
        ],
      },
      {
        id: "reference-call",
        label: "Reference call",
        title: "Reference call: two questions for a past client",
        blocks: [
          {
            type: "p",
            text: "Ask, “What did they do in a month when nothing improved?” and “What happened when you wanted something changed?” Those answers tell you more than a testimonial. A client who left is an even better reference if you can find one, because you will hear how the handover went.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "How much do SEO companies in Pakistan charge?",
        a: "It varies with the number of pages, the competition and whether content and development are included. Ask for hours or deliverables behind the fee, so two quotes can be compared on the same work.",
      },
      {
        q: "Should I choose a company that ranks for “SEO company in Pakistan”?",
        a: "It is one signal. Directories and older domains often hold those positions. Proof on a client site like yours is more useful.",
      },
    ],
    related: [
      { href: "/services/seo", anchor: "SEO services", note: "Scope, process and reporting for our SEO work." },
      {
        href: "/insights/seo-agency-backlink-proposal",
        anchor: "Should You Approve the Backlink Package in Your SEO Proposal?",
        note: "How to read the link-building line.",
      },
      {
        href: "/insights/seo-pricing-pakistan-retainer-vs-project",
        anchor: "SEO in Pakistan: Monthly Retainer or Fixed Project?",
        note: "Which billing model fits which job.",
      },
    ],
    sources: [
      { title: "Do you need an SEO?", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/do-i-need-seo" },
      {
        title: "Spam policies for Google web search",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials/spam-policies",
      },
    ],
    cta: {
      title: "Put our proposal through this scorecard",
      body: "Send the same brief you send everyone else. We will answer each row in writing.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "seo-near-me-local-pack-checklist",
    title: "Why Does a Competitor Show Up in “Near Me” Searches and You Do Not?",
    metaTitle: "Not Showing in Near Me Searches? Check These First",
    description: "Google ranks local results on relevance, distance and prominence. Use this checklist to find which one is holding your business back in near me searches.",
    category: "SEO & AI search",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Google bases local results mainly on relevance, distance and prominence. You cannot change how far you are from the person searching, so check the other two: does your profile clearly say you do this service, and does the web show that people know and review you? Most gaps we would look for first sit in the primary category, incomplete services and a thin review history.",
    ],
    sections: [
      {
        id: "test-it-properly",
        label: "Test it properly",
        title: "Test it properly: search from where the customer stands",
        blocks: [
          {
            type: "p",
            text: "Searching your own service from your own office tells you very little, because distance is on your side. Ask someone in two or three areas you serve to run the same search on their phone and send a screenshot. If you appear nearby and vanish 5 km away, distance and competition explain much of it. If you do not appear even next door, look at the profile.",
          },
        ],
      },
      {
        id: "relevance",
        label: "Relevance",
        title: "Make the profile say what you do",
        blocks: [
          {
            type: "checklist",
            label: "Relevance",
            items: [
              {
                text: "Primary category",
                detail: "Choose the most specific one that is true. “Marketing agency” and “Internet marketing service” compete in different searches.",
              },
              { text: "Services", detail: "List each service in the words customers use, with a short description." },
              { text: "Website page", detail: "Link to a page that covers the service and the area, not a homepage slider." },
              { text: "Hours and phone", detail: "Wrong hours lead to missed visits and poor reviews." },
            ],
          },
        ],
      },
      {
        id: "prominence",
        label: "Prominence",
        title: "Prominence: give Google and buyers evidence",
        blocks: [
          {
            type: "p",
            text: "Google states that more reviews and positive ratings can help local ranking, and that there is no way to pay for a better position. Ask every completed customer, reply to what they write and keep your name, address and phone identical wherever they appear.",
          },
        ],
      },
      {
        id: "tactics-to-refuse",
        label: "Tactics to refuse",
        title: "Tactics to refuse: what gets profiles suspended",
        blocks: [
          {
            type: "p",
            text: "Adding “best plumber Karachi” to a business name that does not include those words, renting an address nobody works from, or buying reviews can all lead to removal. A competitor may be doing exactly this. You can suggest an edit or report the profile, but do not copy it.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "How do I rank for “near me” without being near the customer?",
        a: "Usually you cannot, because distance is part of the result. A strong service page can still appear in the normal results below the map, and ads can cover areas where the profile does not show.",
      },
      { q: "Should I write “near me” on my website?", a: "No. Google understands it as the searcher’s location. Write the real area names you serve." },
    ],
    related: [
      { href: "/services/seo", anchor: "SEO services", note: "Local and service-page SEO." },
      {
        href: "/insights/google-business-profile-reviews-local-pack",
        anchor: "How Many Google Reviews Do You Need to Compete?",
        note: "Working out how many reviews you need.",
      },
      {
        href: "/insights/second-location-google-business-profile",
        anchor: "Should Your Local SEO Agency Create a Second Google Business Profile?",
        note: "When a second profile is allowed.",
      },
    ],
    sources: [
      {
        title: "Tips to improve your local ranking on Google",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/7091",
      },
      {
        title: "Guidelines for representing your business on Google",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3038177",
      },
    ],
    cta: {
      title: "Find out why the map skips you",
      body: "Bring your profile link and two areas you want to appear in. We will check the gaps with you.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "google-business-profile-reviews-local-pack",
    title: "How Many Google Reviews Do You Need to Compete in the Map Results?",
    metaTitle: "How Many Google Reviews Do You Need to Compete?",
    description: "There is no fixed number of Google reviews for the map results. Use this ten-minute count of your three visible competitors to set a realistic target.",
    category: "SEO & AI search",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "There is no magic number. The useful target is relative: enough recent, genuine reviews that you do not look like the risky choice beside the three businesses shown above you. Count theirs, note how many arrived in the last 90 days, and set a monthly target your completed jobs can support.",
    ],
    sections: [
      {
        id: "count-first",
        label: "Count first",
        title: "Count first: build the comparison in ten minutes",
        blocks: [
          {
            type: "p",
            text: "Search your main service in the area that matters, then record the businesses in the map results. Total reviews show history. Recent reviews show whether customers are still coming.",
          },
          {
            type: "table",
            caption: "Illustrative comparison for one service and area",
            rowHeader: "Business",
            columns: ["Total reviews", "Last 90 days", "Rating"],
            rows: [
              { label: "Competitor A", cells: ["212", "9", "4.6"] },
              { label: "Competitor B", cells: ["74", "14", "4.8"] },
              { label: "Competitor C", cells: ["58", "2", "4.3"] },
              { label: "You", cells: ["19", "1", "4.9"] },
            ],
          },
          {
            type: "p",
            text: "In this example, chasing 212 is the wrong goal. Competitor B’s pace is what a buyer notices. Five genuine reviews a month would pass Competitor C’s total in about eight months, and would beat its recent pace in the first.",
          },
        ],
      },
      {
        id: "capacity",
        label: "Capacity",
        title: "Capacity: turn completed jobs into a target",
        blocks: [
          {
            type: "p",
            text: "If you finish 25 jobs a month and one customer in five responds to a personal request, five reviews a month is realistic. If you finish six jobs, plan for one or two and invest in better photos and service descriptions as well. A target above your job count can only be met by breaking the rules.",
          },
        ],
      },
      {
        id: "what-to-say",
        label: "What to say",
        title: "What to say: ask for detail without scripting it",
        blocks: [
          {
            type: "p",
            text: "Send the link within a day of finishing, from the person who did the work. “Would you mention what we did and which area you are in?” is a fair request. Offering a discount for a review, asking only happy customers, or writing it for them is not.",
          },
        ],
      },
      {
        id: "replies",
        label: "Replies",
        title: "Treat every answer as public sales copy",
        blocks: [
          {
            type: "p",
            text: "Future customers read how you handle the two-star review. State what happened, what you did about it and how to reach a named person. Leave private details out.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Do reviews directly improve ranking?",
        a: "Google says more reviews and positive ratings can help local ranking. They are one part of prominence, alongside relevance and distance.",
      },
      {
        q: "Is a perfect 5.0 better than 4.7?",
        a: "Not necessarily. A believable spread with thoughtful replies can be more convincing than a small number of perfect scores.",
      },
    ],
    related: [
      {
        href: "/insights/google-review-request-agency-scope",
        anchor: "What Should a Local SEO Agency Deliver for Google Review Requests?",
        note: "What an agency should deliver for review requests.",
      },
      {
        href: "/insights/seo-near-me-local-pack-checklist",
        anchor: "Not Showing in Near Me Searches? Check These First",
        note: "The other causes of a missing map listing.",
      },
      { href: "/services/seo", anchor: "SEO services", note: "Local SEO work." },
    ],
    sources: [
      {
        title: "Tips to improve your local ranking on Google",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/7091",
      },
      {
        title: "Prohibited and restricted content: Maps user-generated content policy",
        publisher: "Google Maps Help",
        url: "https://support.google.com/contributionpolicy/answer/7400114",
      },
    ],
    cta: {
      title: "Set a review target you can reach",
      body: "Tell us your monthly job count and main area. We will compare it with the businesses above you.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "seo-agency-monthly-report-what-to-ask",
    title: "What Should a Monthly SEO Report Show a Business Owner?",
    metaTitle: "Monthly SEO Report: What Owners Should Ask For",
    description: "A one-page SEO report should show enquiries, the pages that earned them, work completed and the next decision. Use these questions in your next review call.",
    category: "SEO & AI search",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "A useful SEO report fits on one page and answers four questions: how many enquiries came from search, which pages brought them, what was done this month, and what decision is needed from you. Rankings and charts belong in an appendix. If you finish reading and do not know what to do next, ask for a different report.",
    ],
    sections: [
      {
        id: "one-page",
        label: "One page",
        title: "The report we would want to receive",
        blocks: [
          {
            type: "table",
            caption: "One-page SEO report",
            rowHeader: "Block",
            columns: ["What it contains", "Why it matters"],
            rows: [
              {
                label: "Enquiries",
                cells: ["Calls, forms and WhatsApp chats from organic search, with accepted ones separated", "Connects the fee to sales"],
              },
              { label: "Pages", cells: ["Top five pages by enquiry and the change in clicks", "Shows what to repeat"] },
              { label: "Work shipped", cells: ["Links to pages and fixes that went live", "Proves delivery"] },
              { label: "Problems", cells: ["What got worse and the likely cause", "Builds trust and speeds fixes"] },
              { label: "Next decision", cells: ["One thing you need to approve or supply", "Keeps work moving"] },
            ],
          },
        ],
      },
      {
        id: "fair-comparison",
        label: "Fair comparison",
        title: "Fair comparison: compare the right months",
        blocks: [
          {
            type: "p",
            text: "A solar installer’s March should be compared with last March where the data exists, because demand is seasonal. Month against month is fine for spotting a sudden break. Always ask whether a rise came from people searching your brand name. That is good news, but often it was earned by your ads or your reputation rather than by SEO.",
          },
        ],
      },
      {
        id: "questions",
        label: "Questions",
        title: "Questions: five to ask on the call",
        blocks: [
          {
            type: "list",
            items: [
              "Which published page are you least happy with, and why?",
              "Which enquiries did our sales team reject, and what did those people search?",
              "What did we agree last month that did not happen?",
              "If we cut the budget by a third, what would you stop?",
              "What do you see in Search Console that is not in this report?",
            ],
            ordered: true,
          },
        ],
      },
      {
        id: "access",
        label: "Access",
        title: "Access: keep the source open",
        blocks: [
          {
            type: "p",
            text: "Ask for the figures to be traceable to your own Search Console and analytics. You do not need to check them monthly. Knowing that you could is what keeps the summary honest.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Are keyword rankings useless?",
        a: "No. They help explain a change in clicks. They become misleading when they are the headline, because positions differ by person, place and device.",
      },
      {
        q: "How often should SEO be reported?",
        a: "Monthly suits most businesses. Weekly numbers move too much to act on, unless a migration or a technical fault is under way.",
      },
    ],
    related: [
      {
        href: "/insights/search-console-weekly-owner-review",
        anchor: "Search Console for Owners: A 10-Minute Weekly Check",
        note: "A ten-minute check you can do yourself.",
      },
      {
        href: "/insights/agency-report-red-flags",
        anchor: "Agency Report Red Flags: Numbers to Question",
        note: "Warning signs in any marketing report.",
      },
      { href: "/services/seo", anchor: "SEO services", note: "How our reporting works." },
    ],
    sources: [{ title: "Performance report (Search results)", publisher: "Search Console Help", url: "https://support.google.com/webmasters/answer/7576553" }],
    cta: {
      title: "Bring your last SEO report",
      body: "We will read it with you and say what is missing, whoever wrote it.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "seo-pricing-pakistan-retainer-vs-project",
    title: "Should You Buy SEO as a Monthly Retainer or a Fixed Project?",
    metaTitle: "SEO in Pakistan: Monthly Retainer or Fixed Project?",
    description: "Choose between an SEO retainer and a fixed project by looking at what is broken, how fast rivals move and who will keep publishing once the work is done.",
    category: "SEO & AI search",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Buy a fixed project when the job has an end: an audit with fixes, a migration, or rebuilding ten service pages. Buy a retainer when the work repeats: publishing, earning mentions, improving pages from new data. Many businesses do best with a project first and a smaller retainer only if the results justify it.",
    ],
    sections: [
      {
        id: "diagnose",
        label: "Diagnose",
        title: "Diagnose: match the model to the problem",
        blocks: [
          {
            type: "table",
            caption: "Which SEO model fits",
            rowHeader: "Situation",
            columns: ["Better fit", "Reason"],
            rows: [
              { label: "Site is blocked, slow or badly structured", cells: ["Project", "The faults can be listed and finished"] },
              { label: "New website launching", cells: ["Project", "There is a clear deadline and sign-off"] },
              { label: "Good pages, few of them, active competitors", cells: ["Retainer", "Progress depends on steady output"] },
              { label: "One city, few services, little competition", cells: ["Project, then quarterly review", "Monthly work would soon run out"] },
              { label: "Nobody inside can write or publish", cells: ["Retainer", "You are buying capacity as well as advice"] },
            ],
          },
        ],
      },
      {
        id: "read-the-retainer",
        label: "Read the retainer",
        title: "Read the retainer: price the output, not the calendar",
        blocks: [
          {
            type: "p",
            text: "Illustrative quote: PKR 120,000 a month for “complete SEO”. Ask for the hours or deliverables. If the reply is two new pages, one technical fix cycle and a review call, you can judge whether each is worth buying. If the reply is a list of activities such as “directory submissions”, you are paying for motion.",
          },
          {
            type: "p",
            text: "A project quote needs the same care. “Fix all SEO errors” has no finish line. “Rewrite these eight pages, redirect these 31 URLs and confirm indexing after four weeks” does.",
          },
        ],
      },
      {
        id: "terms",
        label: "Terms",
        title: "Terms: protect yourself in either model",
        blocks: [
          {
            type: "checklist",
            label: "Terms",
            items: [
              { text: "Notice period", detail: "Thirty days is common. A twelve-month lock-in needs a strong reason." },
              { text: "Ownership", detail: "Content, accounts and data are yours from the day they are created, not at the end." },
              { text: "Pause rule", detail: "Agree what happens if you cannot supply approvals for a month." },
              { text: "Review date", detail: "Set a meeting at day 90 with the measures already chosen." },
            ],
          },
        ],
      },
      {
        id: "hybrid",
        label: "Hybrid",
        title: "Hybrid: A sensible first purchase",
        blocks: [
          {
            type: "p",
            text: "Start with a paid audit and the first round of fixes. You learn how the company works, and you own something useful if you stop there. If the relationship is good, the next stage is scoped from evidence rather than a price list.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is a cheap monthly SEO package worth it?",
        a: "Ask what gets produced for the money. A low fee that covers one well-made page a month can be fair. A low fee that covers hundreds of links is a risk to your domain.",
      },
      {
        q: "Does SEO stop working if I cancel the retainer?",
        a: "Good pages keep earning visits. They tend to lose ground gradually as competitors improve and facts go out of date.",
      },
    ],
    related: [
      { href: "/services/seo", anchor: "SEO services", note: "How we scope SEO work." },
      {
        href: "/insights/seo-company-pakistan-proposal-checklist",
        anchor: "Choosing an SEO Company in Pakistan: Checklist",
        note: "Score the proposals side by side.",
      },
      {
        href: "/insights/seo-services-karachi-what-to-expect",
        anchor: "SEO Services in Karachi: The First 90 Days",
        note: "What the first 90 days look like.",
      },
    ],
    sources: [{ title: "Do you need an SEO?", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/do-i-need-seo" }],
    cta: {
      title: "Not sure which model you need?",
      body: "Show us the site and any quote you have. We will tell you if a one-off project is enough.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "service-page-vs-blog-post-for-leads",
    title: "Should a Service Business Write Blog Posts or Service Pages First?",
    metaTitle: "Service Pages or Blog Posts First? A Simple Order",
    description: "Service pages answer people ready to hire and blog posts answer people still deciding. See which to build first and how to link them so readers enquire.",
    category: "SEO & AI search",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Write service pages first. Someone searching for “office interior contractor Karachi” wants to hire; someone searching for “how to plan an office layout” may be months away or doing it alone. Once every service you want to sell has a strong page, write articles that answer the questions buyers ask before they choose you.",
    ],
    sections: [
      {
        id: "the-gap-test",
        label: "The gap test",
        title: "The gap test: find the page you are missing",
        blocks: [
          {
            type: "p",
            text: "List the services that bring in most of your profit. Next to each, write the URL where a buyer could read about it and enquire. Any blank, or any line that says “homepage”, is your next page. Most small service sites have more blanks than they expect.",
          },
        ],
      },
      {
        id: "different-jobs",
        label: "Different jobs",
        title: "Different jobs: what each page has to do",
        blocks: [
          {
            type: "table",
            caption: "Service page and article compared",
            rowHeader: "Point",
            columns: ["Service page", "Article"],
            rows: [
              { label: "Reader", cells: ["Has the problem and is choosing a provider", "Is working out the problem or the options"] },
              { label: "Opening", cells: ["What you do, for whom and where", "A direct answer to the question"] },
              { label: "Proof", cells: ["Projects, process, price guidance", "Examples, numbers, sources"] },
              { label: "Next step", cells: ["Call, form or WhatsApp", "A related service page or a useful download"] },
            ],
          },
        ],
      },
      {
        id: "choosing-articles",
        label: "Choosing articles",
        title: "Choosing articles: take topics from the sales inbox",
        blocks: [
          {
            type: "p",
            text: "The best first ten articles are already in your sent messages. Look for questions that you have answered at least three times: how long it takes, what affects the price, what happens if something goes wrong. An answer that helps a hesitant buyer also gives your sales team a link to send.",
          },
          {
            type: "p",
            text: "Skip topics that bring readers who can never buy. A Karachi accounting firm can get traffic with “what is a balance sheet” and receive nothing but students.",
          },
        ],
      },
      {
        id: "connect-them",
        label: "Connect them",
        title: "Connect them: give every article a job",
        blocks: [
          {
            type: "p",
            text: "Each article should link to the one service it supports, inside a sentence where the link is useful. Each service page should link to the two or three articles that remove doubt. If you cannot name the service an article supports, do not publish it.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "How many blog posts does a service business need?",
        a: "There is no required number. Ten that answer real buying questions will usually do more than a hundred written to fill a calendar.",
      },
      {
        q: "Can one page target both?",
        a: "A service page can include short answers to common questions. When an answer needs a full explanation, give it its own article and link the two.",
      },
    ],
    related: [
      {
        href: "/insights/location-pages-without-thin-content",
        anchor: "How Many City Pages Should You Publish?",
        note: "Deciding how many city pages to publish.",
      },
      {
        href: "/insights/content-for-service-business-funnel",
        anchor: "Content for Service Businesses, Stage by Stage",
        note: "What content each buying stage needs.",
      },
      { href: "/services/seo", anchor: "SEO services", note: "Service-page and content work." },
    ],
    sources: [
      {
        title: "Creating helpful, reliable, people-first content",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
      },
    ],
    cta: {
      title: "Find your missing pages",
      body: "Send us your five most profitable services. We will check whether each one has a page that can win work.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "location-pages-without-thin-content",
    title: "How Many City Pages Should a Service Business Publish?",
    metaTitle: "How Many City Pages Should You Publish?",
    description: "Publish a city page only where you have something local to prove. Use this test to choose locations and avoid the doorway pages Google calls spam.",
    category: "SEO & AI search",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Publish one page for each city where you can show something true and local: an office, a team, completed jobs, local pricing or rules. For many businesses that means one to three pages. Copying one page thirty times and swapping the city name creates doorway pages, which Google’s spam policies name directly.",
    ],
    sections: [
      {
        id: "the-proof-test",
        label: "The proof test",
        title: "The proof test: three facts or no page",
        blocks: [
          {
            type: "p",
            text: "Before writing, list three facts that would be wrong if you changed the city name. For a solar installer in Hyderabad they might be a completed rooftop in Qasimabad, the local distribution company’s net-metering steps and the time a crew takes to arrive. If you cannot find three, cover the city in one line on your main service page.",
          },
        ],
      },
      {
        id: "scoring-cities",
        label: "Scoring cities",
        title: "Scoring cities: decide with evidence",
        blocks: [
          {
            type: "table",
            caption: "City page decision",
            rowHeader: "Evidence",
            columns: ["Hyderabad", "Lahore", "Dubai"],
            rows: [
              { label: "Staffed office", cells: ["Yes", "No", "No"] },
              { label: "Completed jobs you can show", cells: ["14", "2", "0"] },
              { label: "Enquiries in the last six months", cells: ["22", "9", "1"] },
              { label: "Decision", cells: ["Publish", "Wait for more proof", "Do not publish"] },
            ],
          },
          { type: "p", text: "The figures are illustrative. Use your own records, and revisit the table twice a year." },
        ],
      },
      {
        id: "what-goes-on-the-page",
        label: "What goes on the page",
        title: "What goes on the page: make it worth landing on",
        blocks: [
          {
            type: "checklist",
            label: "What goes on the page",
            items: [
              { text: "Real work", detail: "Photos and short descriptions of jobs in that city, with permission." },
              { text: "Practical details", detail: "Areas covered, travel charges, response time, languages spoken." },
              { text: "A local contact", detail: "A named person or a number that someone answers." },
              { text: "Differences", detail: "Anything about price, rules or timing that is not true in your other cities." },
            ],
          },
        ],
      },
      {
        id: "existing-pages",
        label: "Existing pages",
        title: "Existing pages: clean up what is already there",
        blocks: [
          {
            type: "p",
            text: "If a previous agency left you with dozens of near-identical city pages, check Search Console for each. Improve the ones that earn enquiries and have real proof behind them. Merge the rest into your main service page with redirects, so that visitors and links are not lost.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need an office to have a city page?",
        a: "No, but you need a real service there and something to show for it. You do need to follow Google’s separate rules for a Business Profile.",
      },
      {
        q: "Will removing thin pages hurt my traffic?",
        a: "Pages that bring no clicks and no enquiries have little to lose. Redirect them to the closest useful page and keep a list, so that a mistake can be reversed.",
      },
    ],
    related: [
      {
        href: "/digital-marketing-agency-karachi",
        anchor: "Digital marketing agency in Karachi",
        note: "Our one location page, backed by a real office.",
      },
      {
        href: "/insights/second-location-google-business-profile",
        anchor: "Should Your Local SEO Agency Create a Second Google Business Profile?",
        note: "Rules for a second profile.",
      },
      {
        href: "/insights/service-page-vs-blog-post-for-leads",
        anchor: "Service Pages or Blog Posts First? A Simple Order",
        note: "What to build after locations.",
      },
    ],
    sources: [
      {
        title: "Spam policies for Google web search",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials/spam-policies",
      },
    ],
    cta: {
      title: "Unsure which cities deserve a page?",
      body: "Bring your job list by city. We will sort it into publish, wait and skip.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "ai-overviews-lost-clicks-what-to-measure",
    title: "Your Clicks Fell After AI Overviews: What Should You Measure?",
    metaTitle: "Clicks Down After AI Overviews? What to Measure",
    description: "Separate lost clicks from lost enquiries after AI Overviews. Use Search Console’s generative AI report, a query split and a lead count before you react.",
    category: "SEO & AI search",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Measure enquiries before clicks. AI answers often absorb visits from people who wanted a definition, and those visits rarely became customers. Check which pages lost clicks, whether those pages ever produced leads, and what Search Console’s generative AI report shows for them. Only then decide whether to rewrite, refocus or leave them alone.",
    ],
    sections: [
      {
        id: "find-the-loss",
        label: "Find the loss",
        title: "Split pages by the job they do",
        blocks: [
          {
            type: "p",
            text: "Export page clicks from Search Console for two matching 28-day periods. Mark each page as informational, comparison or service. A drop concentrated in “what is” articles is a different problem from a drop on the page that sells your main service.",
          },
          {
            type: "table",
            caption: "Illustrative split of a click decline",
            rowHeader: "Page type",
            columns: ["Clicks before", "Clicks after", "Enquiries before", "Enquiries after"],
            rows: [
              { label: "Definitions", cells: ["1,900", "1,150", "2", "2"] },
              { label: "Comparisons", cells: ["640", "560", "9", "8"] },
              { label: "Service pages", cells: ["410", "420", "21", "23"] },
            ],
          },
          {
            type: "p",
            text: "Total clicks fell by about 28%, yet enquiries rose by one. This business should protect its service and comparison pages, not panic about definitions.",
          },
        ],
      },
      {
        id: "use-the-right-report",
        label: "Use the right report",
        title: "Use the right report: look at generative AI separately",
        blocks: [
          {
            type: "p",
            text: "Search Console now has a [generative AI performance report](https://support.google.com/webmasters/answer/16984139) that covers AI Overviews and AI Mode, with clicks, impressions and CTR by page, country, date and device. It may be missing on properties with very few AI impressions. If your impressions there are rising while clicks stay flat, people are seeing you as a source without visiting.",
          },
        ],
      },
      {
        id: "rule-out-other-causes",
        label: "Rule out other causes",
        title: "Rule out other causes: check before blaming AI",
        blocks: [
          {
            type: "checklist",
            label: "Rule out other causes",
            items: [
              { text: "Position", detail: "If average position fell too, a competitor or an update may be the reason." },
              { text: "Season", detail: "Compare with the same weeks last year where you can." },
              { text: "Technical faults", detail: "Look for pages that were blocked, redirected or removed." },
              { text: "Brand demand", detail: "Fewer brand searches usually means less advertising or publicity, not AI." },
            ],
          },
        ],
      },
      {
        id: "respond",
        label: "Respond",
        title: "Put effort where a visit is still needed",
        blocks: [
          {
            type: "p",
            text: "People still click when they need a price, a tool, a photo, a local provider or proof. Add those to the pages that matter. For definitions, keep the answer clear and make sure your business is named accurately, because being quoted has value even without the visit.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Can I stop Google using my page in AI Overviews?",
        a: "Google’s preview controls can limit what it shows, but they can also affect your normal listing. Weigh that carefully for pages that bring enquiries.",
      },
      {
        q: "Are AI clicks included in the normal performance report?",
        a: "AI features have been counted within Search Console’s web search data. The separate generative AI report lets you look at them on their own.",
      },
    ],
    related: [
      {
        href: "/insights/google-ai-overviews-visibility",
        anchor: "How to Appear in Google AI Overviews and AI Mode",
        note: "How to be eligible for AI Overviews.",
      },
      { href: "/services/ai-seo-aeo", anchor: "AI SEO and AEO services", note: "AI search visibility work." },
      {
        href: "/insights/search-console-weekly-owner-review",
        anchor: "Search Console for Owners: A 10-Minute Weekly Check",
        note: "A weekly check for owners.",
      },
    ],
    sources: [
      {
        title: "Generative AI performance report (Search)",
        publisher: "Search Console Help",
        url: "https://support.google.com/webmasters/answer/16984139",
      },
      {
        title: "AI features and your website",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/appearance/ai-features",
      },
    ],
    cta: {
      title: "Worried about falling clicks?",
      body: "Bring two Search Console exports and your lead count. We will tell you if you have a real problem.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "chatgpt-recommends-competitor-what-to-fix",
    title: "Why Does ChatGPT Recommend a Competitor Instead of You?",
    metaTitle: "Why ChatGPT Recommends Your Competitor, Not You",
    description: "Trace why ChatGPT names a competitor: the sources it cites, what they say about you, and the four gaps a business can fix without tricks or guarantees.",
    category: "SEO & AI search",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Usually because the pages ChatGPT can find say more about your competitor than about you. Ask it the buyer’s question with search on, open every source it cites, and note where your competitor appears and you do not. That list of missing pages, profiles and reviews is your work plan. Nobody can guarantee a mention.",
    ],
    sections: [
      {
        id: "run-the-test",
        label: "Run the test",
        title: "Run the test: ask like a buyer, five times",
        blocks: [
          {
            type: "p",
            text: "Use a fresh chat and a real question, such as “Which agencies in Karachi handle lead generation for solar companies?” Answers vary, so run it five times on different days. Record who is named, which links are cited and whether anything said about you is wrong. A single screenshot proves nothing.",
          },
        ],
      },
      {
        id: "read-the-sources",
        label: "Read the sources",
        title: "Read the sources: find where the answer came from",
        blocks: [
          {
            type: "table",
            caption: "Common sources and what to do",
            rowHeader: "Source cited",
            columns: ["What it tells you", "Your next step"],
            rows: [
              { label: "Directory or “top 10” list", cells: ["You are missing or thin there", "Claim the profile and complete it"] },
              { label: "Competitor’s service page", cells: ["Their page answers the question directly", "Write a clearer page of your own"] },
              { label: "Review site", cells: ["They have recent, detailed reviews", "Ask your finished clients"] },
              { label: "News or community thread", cells: ["People discuss them by name", "Do something worth mentioning"] },
            ],
          },
        ],
      },
      {
        id: "fix-the-site",
        label: "Fix the site",
        title: "Make your own facts easy to repeat",
        blocks: [
          {
            type: "checklist",
            label: "Fix the site",
            items: [
              { text: "Access", detail: "OAI-SearchBot must not be blocked by robots.txt or a firewall." },
              { text: "One plain sentence", detail: "State what you do, for whom and where, near the top of the page." },
              { text: "Specifics", detail: "Named services, areas, industries, and case studies with figures you can support." },
              { text: "Consistency", detail: "The same company name, address and description everywhere." },
            ],
          },
        ],
      },
      {
        id: "expectations",
        label: "Expectations",
        title: "Expectations: what improvement looks like",
        blocks: [
          {
            type: "p",
            text: "You are trying to move from absent to sometimes mentioned, then to described correctly. Repeat the same prompts monthly and count. Also watch for visits from chatgpt.com in analytics and add “How did you hear about us?” to your form, because many people will read the answer and then search your name.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Can I pay ChatGPT to recommend my business?",
        a: "Advertising in ChatGPT is separate from its answers. A paid placement does not buy an organic recommendation.",
      },
      {
        q: "What if ChatGPT says something false about my company?",
        a: "Correct the source first. Update your site and any profile that carries the wrong fact, then use the feedback option on the answer.",
      },
    ],
    related: [
      {
        href: "/insights/how-to-optimize-website-for-chatgpt",
        anchor: "How to Optimize Your Website for ChatGPT Search",
        note: "The full access and content guide.",
      },
      {
        href: "/insights/directory-profiles-worth-claiming",
        anchor: "Business Directories Worth Claiming for Services Firms",
        note: "Which profiles deserve your time.",
      },
      { href: "/services/ai-seo-aeo", anchor: "AI SEO and AEO services", note: "AI search work we do for clients." },
    ],
    sources: [
      {
        title: "Publishers and developers FAQ (ChatGPT search)",
        publisher: "OpenAI Help Center",
        url: "https://help.openai.com/en/articles/12627856-publishers-and-developers-faq",
      },
      { title: "Overview of OpenAI crawlers", publisher: "OpenAI", url: "https://developers.openai.com/docs/bots" },
    ],
    cta: {
      title: "See who AI recommends in your market",
      body: "Send us the question your buyers ask. We will test it and show you the sources behind the answer.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "directory-profiles-worth-claiming",
    title: "Which Business Directories Are Worth Claiming for a Services Company?",
    metaTitle: "Business Directories Worth Claiming for Services Firms",
    description: "Pick directories by whether buyers use them, whether they rank for your service and whether AI tools cite them. Ignore bulk listing packages and stay consistent.",
    category: "SEO & AI search",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Claim your Google Business Profile, Bing Places, LinkedIn and Facebook pages first. Then add only the directories that appear when you search your own service, or that AI tools cite when asked for a provider. For an agency that often means Clutch, DesignRush or GoodFirms. Six complete profiles beat 200 copied listings.",
    ],
    sections: [
      {
        id: "selection-test",
        label: "Selection test",
        title: "Selection test: let the search results choose",
        blocks: [
          {
            type: "p",
            text: "Search “[your service] in [your city]” and “best [your service] company Pakistan”. Write down every directory on the first two pages. Ask ChatGPT and Google’s AI Mode the same thing and note the sites they cite. Anything that shows up twice is worth an hour. Anything that never shows up is not.",
          },
        ],
      },
      {
        id: "priority",
        label: "Priority",
        title: "An order that suits most service firms",
        blocks: [
          {
            type: "table",
            caption: "Directory priority",
            rowHeader: "Group",
            columns: ["Examples", "Why"],
            rows: [
              { label: "Core identity", cells: ["Google Business Profile, Bing Places, LinkedIn, Facebook", "Customers check these before calling"] },
              { label: "Industry", cells: ["Clutch or GoodFirms for agencies, property portals for real estate", "Buyers compare providers there"] },
              { label: "Local", cells: ["Chamber of commerce, trade association member lists", "Hard to fake, so more believable"] },
              { label: "Bulk lists", cells: ["Packages of 100 or more sites", "Little use to buyers; skip"] },
            ],
          },
        ],
      },
      {
        id: "one-fact-sheet",
        label: "One fact sheet",
        title: "One fact sheet: copy from a single source",
        blocks: [
          {
            type: "p",
            text: "Before opening any form, fix one document with your exact name, address, phone, website, founding year, short description, long description and logo. Wrong details spread: one old phone number copied to fifteen sites takes far longer to correct than to prevent. We keep ours public on our [company facts page](/about/facts).",
          },
        ],
      },
      {
        id: "maintenance",
        label: "Maintenance",
        title: "Maintenance: give profiles an owner",
        blocks: [
          {
            type: "p",
            text: "Record each login, the email used and the date last checked. Review them twice a year and whenever you move, rebrand or change number. Profiles created by a former employee’s personal email are a common reason that businesses cannot fix wrong information.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Do directory listings help SEO?",
        a: "A few relevant ones help people and search engines confirm who you are. Mass submissions to low-quality sites add little and can look like link spam.",
      },
      {
        q: "Should I pay for a premium listing?",
        a: "Only after the free profile has brought an enquiry. Ask the directory for visits to your category, not just total site traffic.",
      },
    ],
    related: [
      { href: "/about/facts", anchor: "Company facts", note: "How we publish one consistent set of company facts." },
      {
        href: "/insights/clutch-review-request-process",
        anchor: "How to Ask Clients for Verified Clutch Reviews",
        note: "Getting verified client reviews.",
      },
      {
        href: "/insights/chatgpt-recommends-competitor-what-to-fix",
        anchor: "Why ChatGPT Recommends Your Competitor, Not You",
        note: "Why listings affect AI answers.",
      },
    ],
    sources: [
      {
        title: "Tips to improve your local ranking on Google",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/7091",
      },
      {
        title: "Spam policies for Google web search",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials/spam-policies",
      },
    ],
    cta: {
      title: "Want a short list for your industry?",
      body: "Tell us your service and city. We will name the profiles worth your time.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "clutch-review-request-process",
    title: "How Should an Agency Ask Clients for Verified Reviews?",
    metaTitle: "How to Ask Clients for Verified Clutch Reviews",
    description: "Ask at the right moment, tell clients what verification involves and never write the review for them. A simple request process with a message to adapt.",
    category: "Marketing strategy",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Ask one client at a time, just after a result they have acknowledged, and tell them exactly what the review involves. On Clutch the reviewer signs in, describes the project, and may need a company email so their identity can be checked. Never write, edit or pay for the review.",
    ],
    sections: [
      {
        id: "timing",
        label: "Timing",
        title: "Timing: ask when the value is fresh",
        blocks: [
          {
            type: "p",
            text: "Good moments are a completed launch, a renewed contract, or a message that says “this worked”. Poor moments are the day an invoice is sent or the week after a missed deadline. If you cannot think of a recent moment worth asking about, that is a delivery problem, not a review problem.",
          },
        ],
      },
      {
        id: "prepare-the-client",
        label: "Prepare the client",
        title: "Prepare the client: remove the surprises",
        blocks: [
          {
            type: "p",
            text: "Clutch says it checks each reviewer’s identity and work history from the details provided and from online research, and may email them for more. A review it cannot verify may still be published without the Verified badge, and does not count towards the score. So tell your client in advance:",
          },
          {
            type: "list",
            items: [
              "They will sign in with Google, LinkedIn or a Clutch account.",
              "A company email makes verification easier.",
              "They can ask for some details to stay private.",
              "It should describe the real project, including anything that could have gone better.",
            ],
          },
        ],
      },
      {
        id: "the-message",
        label: "The message",
        title: "The message: short, personal and easy to refuse",
        blocks: [
          {
            type: "callout",
            label: "Request you can adapt",
            text: [
              "Hi Ayesha, you mentioned the new enquiry form cut the time your team spends sorting leads. Would you be willing to write a short review of the project on Clutch? They will verify that you are a real client, so please use your work email. Honest is better than glowing. If now is a bad time, no problem at all.",
            ],
          },
          { type: "p", text: "Send one reminder after a week and then stop. Log the request, so that two colleagues do not chase the same person." },
        ],
      },
      {
        id: "use-the-feedback",
        label: "Use the feedback",
        title: "Use the feedback: look for the repeated sentence",
        blocks: [
          {
            type: "p",
            text: "After five reviews, read them together. The phrase clients keep using, such as “they answered quickly”, is probably your real selling point. Put it on your website in place of the slogan you wrote yourself. The repeated complaint belongs at the top of next month’s task list.",
          },
        ],
      },
    ],
    faqs: [
      { q: "Can we offer a discount for a review?", a: "Do not. Incentives make reviews unreliable and commonly break platform rules." },
      {
        q: "What if a client wants us to draft it?",
        a: "Offer them prompts instead: what was the goal, what was done, what changed, what could improve. The words should be theirs.",
      },
    ],
    related: [
      {
        href: "/insights/google-review-request-agency-scope",
        anchor: "What Should a Local SEO Agency Deliver for Google Review Requests?",
        note: "The Google version of this process.",
      },
      {
        href: "/insights/agency-case-study-verification",
        anchor: "How to Check an Agency’s Case Studies",
        note: "How buyers check the claims you publish.",
      },
      { href: "/services/branding-marketing", anchor: "Branding and creative", note: "Turning proof into positioning." },
    ],
    sources: [
      {
        title: "How does Clutch verify reviews?",
        publisher: "Clutch Help Center",
        url: "https://help.clutch.co/en/knowledge/how-clutch-verifies-reviews",
      },
    ],
    cta: {
      title: "Turn client proof into new business",
      body: "Bring your best three client results. We will help you present them so buyers believe them.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "technical-seo-ticket-developer-handoff",
    title: "How Should SEO Fixes Be Handed to a Developer?",
    metaTitle: "SEO Tickets Developers Can Actually Finish",
    description: "Write SEO tickets with one fault, the affected URLs, the expected result and a test. Includes a sample ticket and a way to rank the queue by business value.",
    category: "SEO & AI search",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Give the developer one fault per ticket, with the affected URLs, what should happen instead, why it matters and how you will test it. “Improve site speed” will sit in the queue for months. “The hero image on these six pages is 3 MB; serve it under 200 KB at the same size” can be finished today.",
    ],
    sections: [
      {
        id: "sample-ticket",
        label: "Sample ticket",
        title: "Sample ticket: what a finished one looks like",
        blocks: [
          {
            type: "table",
            caption: "Example SEO ticket",
            rowHeader: "Field",
            columns: ["Entry"],
            rows: [
              { label: "Title", cells: ["Old service URLs return 404 instead of redirecting"] },
              { label: "Pages", cells: ["14 URLs in the attached sheet, each with its new address"] },
              { label: "Now", cells: ["Visitors and Google reach a “not found” page"] },
              { label: "Expected", cells: ["Each old URL sends a permanent (301 or 308) redirect to its match"] },
              { label: "Why", cells: ["Three of these pages still receive enquiries from old links"] },
              { label: "Test", cells: ["Open every old URL; it lands on the matching page in one step"] },
              { label: "Out of scope", cells: ["No design or copy changes"] },
            ],
          },
        ],
      },
      {
        id: "order-the-queue",
        label: "Order the queue",
        title: "Order the queue: rank by money, then effort",
        blocks: [
          {
            type: "p",
            text: "An audit tool will flag hundreds of items with equal alarm. Sort them into three groups. First, anything that stops a page that sells from being found or used. Second, faults repeated across a template, where one change fixes many pages. Third, everything else, which can wait. Missing alt text on a decorative image should never sit above a broken enquiry form.",
          },
        ],
      },
      {
        id: "the-conversation",
        label: "The conversation",
        title: "The conversation: ask before you prescribe",
        blocks: [
          {
            type: "p",
            text: "Describe the outcome and let the developer choose the method. They may know that the “simple” change touches the checkout, or that one template edit solves four of your tickets. Agree on a time estimate for the top five and leave the rest unestimated.",
          },
        ],
      },
      {
        id: "release-check",
        label: "Release check",
        title: "Release check: close tickets with evidence",
        blocks: [
          {
            type: "p",
            text: "Test on staging, then again on the live site, because caching and firewalls behave differently there. Someone other than the developer should run the test written in the ticket. Paste the result into the ticket before closing it. Put a check in the calendar for four weeks later to see whether Google has recrawled the pages.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Who should write SEO tickets?",
        a: "Whoever found the fault, using the format above. If an outside agency writes them, have the developer review the first three so the format suits both sides.",
      },
      {
        q: "How many should go into one sprint?",
        a: "Fewer than you want. Three finished fixes with proof are worth more than twenty that are “in progress”.",
      },
    ],
    related: [
      {
        href: "/insights/core-web-vitals-agency-sign-off",
        anchor: "What Should You Accept as Proof of a Website Speed Fix?",
        note: "Accepting a speed fix.",
      },
      {
        href: "/insights/website-migration-seo-sign-off",
        anchor: "What should your SEO agency sign off before a website migration?",
        note: "Checks for a site move.",
      },
      { href: "/services/web-development", anchor: "Web development", note: "Development that ships SEO fixes." },
    ],
    sources: [
      {
        title: "Redirects and Google Search",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/crawling-indexing/301-redirects",
      },
    ],
    cta: {
      title: "Audit sitting unread?",
      body: "Send us the report. We will turn the five items that matter into tickets your developer can finish.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "search-console-weekly-owner-review",
    title: "What Should an Owner Check in Search Console Each Week?",
    metaTitle: "Search Console for Owners: A 10-Minute Weekly Check",
    description: "A ten-minute Search Console routine for business owners: messages, enquiry pages, new queries and indexing, with clear rules for when to act or ignore.",
    category: "SEO & AI search",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Spend ten minutes on four things: messages from Google, clicks to the pages that bring enquiries, new queries people used to find you, and pages that dropped out of the index. Ignore small weekly ups and downs. The aim is to catch a break early and spot one useful idea.",
    ],
    sections: [
      {
        id: "the-routine",
        label: "The routine",
        title: "The routine: four checks, in this order",
        blocks: [
          {
            type: "list",
            items: [
              "**Messages and security (1 minute).** A manual action or a security issue goes to your developer or agency the same day.",
              "**Money pages (3 minutes).** Filter the performance report to your three most valuable pages and compare the last 28 days with the previous 28.",
              "**New queries (4 minutes).** On one of those pages, sort queries by impressions. Look for a question the page does not answer.",
              "**Indexing (2 minutes).** Check that no important page has moved to “not indexed”.",
            ],
            ordered: true,
          },
        ],
      },
      {
        id: "when-to-react",
        label: "When to react",
        title: "Set the rule before you see the number",
        blocks: [
          {
            type: "table",
            caption: "What the change probably means",
            rowHeader: "You see",
            columns: ["Likely meaning", "Do this"],
            rows: [
              { label: "One page down 10%", cells: ["Normal movement", "Nothing"] },
              { label: "One page down 50% for two weeks", cells: ["Something changed on the page or in the results", "Search the query and look"] },
              { label: "Every page down overnight", cells: ["Tracking, access or a site fault", "Call the developer today"] },
              { label: "Impressions up, clicks flat", cells: ["You are showing for wider searches", "Read the queries, then improve the title"] },
            ],
          },
        ],
      },
      {
        id: "find-ideas",
        label: "Find ideas",
        title: "Find ideas: use the customer’s own words",
        blocks: [
          {
            type: "p",
            text: "A furniture maker might find that the “office tables” page appears for “conference table for 12 people price”. That is a customer telling you the size, the use and the worry. Adding a short section on 12-seat tables and what affects their price is better than any keyword tool suggestion.",
          },
        ],
      },
      {
        id: "limits",
        label: "Limits",
        title: "Limits: what it will not tell you",
        blocks: [
          {
            type: "p",
            text: "Search Console covers Google Search only. It does not show who called you, and it hides some rare queries for privacy. Put the weekly click figure beside your actual enquiry count in one small sheet. After three months, that sheet will be more useful than either source alone.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is Search Console free?",
        a: "Yes. Verify that you own the site and Google starts collecting data. Set it up under a company account, not an agency’s.",
      },
      {
        q: "Why do the numbers differ from analytics?",
        a: "They count different things. Search Console counts clicks in Google results, while analytics counts visits it could record after consent and page load.",
      },
    ],
    related: [
      {
        href: "/insights/seo-agency-monthly-report-what-to-ask",
        anchor: "Monthly SEO Report: What Owners Should Ask For",
        note: "What your agency should add to this.",
      },
      {
        href: "/insights/ai-overviews-lost-clicks-what-to-measure",
        anchor: "Clicks Down After AI Overviews? What to Measure",
        note: "Reading a drop linked to AI answers.",
      },
      { href: "/services/seo", anchor: "SEO services", note: "How we approach SEO." },
    ],
    sources: [{ title: "Performance report (Search results)", publisher: "Search Console Help", url: "https://support.google.com/webmasters/answer/7576553" }],
    cta: {
      title: "Want someone to look with you?",
      body: "Share your Search Console screen on a call. We will show you the first page to improve.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "ecommerce-product-page-seo-pakistan",
    title: "What Should a Pakistani Store’s Product Page Include to Rank and Sell?",
    metaTitle: "Product Page SEO for Pakistani Online Stores",
    description: "Product page essentials for Pakistani stores: own descriptions, real photos, delivery and COD details, reviews and product schema, with a before and after.",
    category: "Ecommerce",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Include what a careful buyer would ask on WhatsApp: exact size, material, real photos, price in rupees, delivery time to their city, cash on delivery terms and how returns work. Write it yourself rather than pasting the supplier’s text. Then add product structured data so search engines can read the price and stock.",
    ],
    sections: [
      {
        id: "start-with-whatsapp",
        label: "Start with WhatsApp",
        title: "Start with WhatsApp: your inbox is the brief",
        blocks: [
          {
            type: "p",
            text: "Read the last 50 product questions your team answered. If “is this real leather?” and “how many days to Multan?” keep appearing, the page is failing. Each answer you add saves a message and removes a reason to leave.",
          },
        ],
      },
      {
        id: "before-and-after",
        label: "Before and after",
        title: "Before and after: the same product, described twice",
        blocks: [
          {
            type: "table",
            caption: "Illustrative product description",
            rowHeader: "Element",
            columns: ["Copied from the supplier", "Written for the buyer"],
            rows: [
              { label: "Title", cells: ["Men Wallet Premium Quality", "Men’s brown cow-leather wallet, 8 card slots"] },
              { label: "Description", cells: ["Best quality, stylish design", "Full-grain cow leather, 11 x 9 cm, holds Rs 5,000 notes with one fold"] },
              { label: "Photos", cells: ["White background only", "In hand, open with cards, stitching close-up"] },
              { label: "Delivery", cells: ["Fast delivery", "Karachi 1 to 2 days, other cities 3 to 5"] },
              { label: "Returns", cells: ["Not mentioned", "Exchange within 7 days; customer pays return courier"] },
            ],
          },
        ],
      },
      {
        id: "search-basics",
        label: "Search basics",
        title: "Search basics: what helps the page get found",
        blocks: [
          {
            type: "checklist",
            label: "Search basics",
            items: [
              { text: "One product, one main URL", detail: "Colours and sizes should not create dozens of near-identical pages." },
              { text: "Category links", detail: "A buyer and a crawler should reach it from a category, not only from search." },
              { text: "Product structured data", detail: "Price, currency, availability and genuine reviews, matching the visible page." },
              { text: "Image file size", detail: "Compress photos; most of your buyers are on phones." },
            ],
          },
        ],
      },
      {
        id: "trust",
        label: "Trust",
        title: "Trust: show the parts people worry about",
        blocks: [
          {
            type: "p",
            text: "Put the COD terms, a working phone number and the exchange policy near the button, not only in the footer. If you have reviews with customer photos, show those above your own claims. Never add invented reviews. Buyers recognise them, and marking them up breaks Google’s rules.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "How long should a product description be?",
        a: "Long enough to answer the questions buyers ask. For a wallet that may be 80 words and a size table. For an inverter it could be 400 words and a datasheet.",
      },
      {
        q: "Should I write in English, Urdu or Roman Urdu?",
        a: "Use the language your customers search and message in. Many stores keep English pages with short Roman Urdu answers to common questions.",
      },
    ],
    related: [
      { href: "/industries/ecommerce", anchor: "E-commerce marketing", note: "E-commerce growth work." },
      {
        href: "/insights/product-variant-url-seo-scope",
        anchor: "Should You Pay an SEO Agency for a Page per Product Variant?",
        note: "When a variant needs its own page.",
      },
      {
        href: "/insights/cod-return-rate-reduction-checklist",
        anchor: "Reduce COD Returns Before Shipping: A Checklist",
        note: "Clearer pages also reduce returns.",
      },
    ],
    sources: [
      {
        title: "Product structured data",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/appearance/structured-data/product",
      },
    ],
    cta: { title: "Send us one product page", body: "We will show you what a buyer still has to ask before ordering.", label: "Book a Free Strategy Call" },
  },
  {
    slug: "export-website-seo-international-buyers",
    title: "How Should an Exporter’s Website Target International Buyers?",
    metaTitle: "Exporter Website SEO: Reaching Overseas Buyers",
    description: "Help overseas buyers find and trust your factory: product pages by specification, export proof, clear terms and when to build separate country pages.",
    category: "SEO & AI search",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Build pages around what a purchasing manager searches: product, material, standard, minimum order and “manufacturer”. Then prove that you can export, with certificates, shipping terms, sample process and photos of your own factory. Create separate country pages only if the product, price or rules truly differ there.",
    ],
    sections: [
      {
        id: "how-they-search",
        label: "How they search",
        title: "How they search: buyers use specifications",
        blocks: [
          {
            type: "p",
            text: "A UK workwear buyer is more likely to type “hi vis vest manufacturer EN ISO 20471” than “best garments company in Pakistan”. Give every product family its own page with sizes, materials, tolerances, applicable standards, MOQ and lead time. A single “Our Products” gallery gives neither Google nor the buyer anything to match.",
          },
        ],
      },
      {
        id: "proof-details",
        label: "Proof",
        title: "Proof: answer the risk question early",
        blocks: [
          {
            type: "checklist",
            label: "Proof",
            items: [
              { text: "Certificates", detail: "Show the number, scope and expiry, and let the buyer verify it." },
              { text: "Factory photos", detail: "Your machines and people, not stock images." },
              { text: "Export experience", detail: "Countries shipped to and usual terms such as FOB or DDP." },
              { text: "Samples", detail: "Cost, time and whether the fee is credited to the first order." },
              { text: "A named contact", detail: "With time zone and the languages they speak." },
            ],
          },
        ],
      },
      {
        id: "country-pages",
        label: "Country pages",
        title: "Country pages: decide before you translate",
        blocks: [
          {
            type: "table",
            caption: "Do you need a separate country page?",
            rowHeader: "Situation",
            columns: ["Answer"],
            rows: [
              { label: "Same product, same terms, English-speaking buyers", cells: ["No. One strong page is enough"] },
              { label: "Different standard or label rules", cells: ["Yes. Explain the difference"] },
              { label: "German buyers and a German-speaking salesperson", cells: ["Yes, translated and checked by a person, with hreflang tags"] },
              { label: "Machine translation and nobody to reply", cells: ["No. You will lose the buyer at the first email"] },
            ],
          },
        ],
      },
      {
        id: "enquiry-form",
        label: "Enquiry form",
        title: "Ask for what you need to quote",
        blocks: [
          {
            type: "p",
            text: "Product, quantity, destination and required date are enough to start. Allow a file upload but do not demand one. Promise a reply time that you can keep, and confirm by email at once, because the buyer has probably contacted four other factories in the same hour.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need a .co.uk or .com domain for each market?",
        a: "Usually not. One .com with clear pages is easier to maintain. Country domains make sense when you have a local entity or team.",
      },
      {
        q: "Are B2B marketplaces better than my own site?",
        a: "They bring volume and price comparison. Your own site lets a serious buyer check you properly. Many exporters use both.",
      },
    ],
    related: [
      { href: "/services/b2b-lead-generation", anchor: "B2B lead generation", note: "Finding and qualifying overseas buyers." },
      {
        href: "/insights/rfq-to-quote-turnaround-exporter",
        anchor: "RFQ to Quote: How Fast Should an Exporter Reply?",
        note: "Replying before other factories do.",
      },
      { href: "/insights/b2b-exporter-accepted-rfq-criteria", anchor: "Accepted RFQ criteria for exporters", note: "Deciding which RFQs count." },
    ],
    sources: [
      {
        title: "Localized versions of your pages",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/specialty/international/localized-versions",
      },
    ],
    cta: {
      title: "Selling from Pakistan to the world?",
      body: "Show us your product range and target market. We will map the pages a buyer needs to see.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "schema-markup-service-business-priorities",
    title: "Which Schema Markup Matters for a Service Business?",
    metaTitle: "Schema Markup for Service Businesses: What Matters",
    description: "Prioritise Organization or LocalBusiness, breadcrumbs and article markup. See what each does, why FAQ rich results ended and which schema to leave alone.",
    category: "SEO & AI search",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Start with LocalBusiness or Organization markup that states your name, address, phone and official profiles. Add breadcrumbs, and Article markup for guides. That covers most service businesses. Schema helps machines confirm facts already visible on the page; it does not lift a weak page, and Google stopped showing FAQ rich results in May 2026.",
    ],
    sections: [
      {
        id: "priorities",
        label: "Priorities",
        title: "Priorities: what to add, in order",
        blocks: [
          {
            type: "table",
            caption: "Schema priorities for a service business",
            rowHeader: "Type",
            columns: ["Use it on", "What it gives you"],
            rows: [
              { label: "LocalBusiness or Organization", cells: ["Whole site or homepage", "A clear identity: name, address, phone, profiles"] },
              { label: "BreadcrumbList", cells: ["Every inner page", "Page position in the site; can show in results"] },
              { label: "Article", cells: ["Guides and news", "Author, dates and headline"] },
              { label: "Service", cells: ["Service pages", "A description for machines; no special Google display"] },
              { label: "VideoObject", cells: ["Pages with a main video", "Eligibility for video features"] },
            ],
          },
        ],
      },
      {
        id: "faq-schema",
        label: "FAQ schema",
        title: "FAQ schema: keep the questions, drop the expectation",
        blocks: [
          {
            type: "p",
            text: "Many proposals still sell FAQ schema for the expandable questions it once produced in Google. Google’s documentation records that those results stopped appearing from 7 May 2026. Questions and answers on the page still help readers. The markup is harmless when it matches visible text, but nobody should charge you for a feature that no longer exists.",
          },
        ],
      },
      {
        id: "rules",
        label: "Rules",
        title: "Rules: mistakes that cause trouble",
        blocks: [
          {
            type: "list",
            items: [
              "Marking up reviews you wrote yourself, or ratings that are not shown on the page.",
              "Giving an address you do not operate from.",
              "Several plugins each adding their own version of your company.",
              "Prices or hours in the code that differ from the page.",
            ],
          },
        ],
      },
      {
        id: "check-it",
        label: "Check it",
        title: "Check it: validate, then move on",
        blocks: [
          {
            type: "p",
            text: "Test one page of each template with Google’s Rich Results Test and the Schema.org validator. Fix errors, read warnings and ignore optional fields that do not apply. Recheck after a redesign, because templates often lose their markup. This is an afternoon of work for most sites, not a monthly service.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Does schema help with ChatGPT or AI Overviews?",
        a: "Google says no special schema is needed for its AI features. Consistent, visible facts matter more. Markup can help confirm them.",
      },
      { q: "Do I need a plugin?", a: "Not always. Many themes and SEO plugins cover the basics. Check what already exists before adding another." },
    ],
    related: [
      { href: "/services/ai-seo-aeo", anchor: "AI SEO and AEO services", note: "Structured data as part of AI search work." },
      { href: "/insights/seo-audit-deliverables", anchor: "What to Ask an SEO Audit Agency to Deliver", note: "What an audit should say about markup." },
      { href: "/glossary/aeo", anchor: "What is AEO?", note: "How answer engines use clear facts." },
    ],
    sources: [
      { title: "Latest Google Search documentation updates", publisher: "Google Search Central", url: "https://developers.google.com/search/updates" },
      {
        title: "General structured data guidelines",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/appearance/structured-data/sd-policies",
      },
      {
        title: "AI features and your website",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/appearance/ai-features",
      },
    ],
    cta: {
      title: "Check your markup in one call",
      body: "Send your URL. We will tell you what is there, what is wrong and what you can ignore.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "google-ads-budget-small-business-pakistan",
    title: "How Much Should a Small Business in Pakistan Spend to Test Google Ads?",
    metaTitle: "Google Ads Test Budget for Small Pakistani Firms",
    description: "Work out a Google Ads test budget from your own click price, enquiry rate and job value instead of copying a round number. Includes a worked PKR example.",
    category: "Paid advertising",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Spend enough to buy a fair number of enquiries, not a fair number of days. Take the click price Keyword Planner shows for your searches, divide it by the share of visitors you expect to enquire, and multiply by about 20 enquiries. If that total is more than you can afford to lose, narrow the test to one service and one area.",
    ],
    sections: [
      {
        id: "the-sum",
        label: "The sum",
        title: "The sum: build the figure from four numbers",
        blocks: [
          {
            type: "table",
            caption: "Illustrative test budget, one service in one city",
            rowHeader: "Input",
            columns: ["Figure", "Where it comes from"],
            rows: [
              { label: "Expected click price", cells: ["PKR 60", "Keyword Planner range for your terms"] },
              { label: "Visitors who enquire", cells: ["5%", "A cautious guess until you have data"] },
              { label: "Cost per enquiry", cells: ["PKR 1,200", "60 divided by 0.05"] },
              { label: "Enquiries needed to judge", cells: ["20", "Enough to see a pattern"] },
              { label: "Test budget", cells: ["PKR 24,000", "1,200 multiplied by 20"] },
            ],
          },
          {
            type: "p",
            text: "These numbers are made up to show the method. A law firm’s click may cost several times more and a tailor’s far less. Replace each line with your own before deciding.",
          },
        ],
      },
      {
        id: "affordability",
        label: "Affordability",
        title: "Compare it with what a customer is worth",
        blocks: [
          {
            type: "p",
            text: "If one enquiry in five becomes a job, 20 enquiries give four jobs, so each job costs PKR 6,000 in ads. A solar installer would accept that gladly. A phone repair shop earning PKR 1,500 per job would not, and should try the map listing and repeat customers first.",
          },
        ],
      },
      {
        id: "make-it-smaller",
        label: "Make it smaller",
        title: "Narrow the test, never thin it out",
        blocks: [
          {
            type: "p",
            text: "Spreading PKR 24,000 over five services and four cities gives each combination almost nothing, so you learn nothing. Choose the service with the best margin, the area you serve fastest and the searches with clear intent to hire. Run ads during the hours when somebody can answer the phone.",
          },
        ],
      },
      {
        id: "before-you-spend",
        label: "Before you spend",
        title: "The test only counts if these work",
        blocks: [
          {
            type: "checklist",
            label: "Before you spend",
            items: [
              { text: "Calls, forms and WhatsApp taps are recorded", detail: "Make a test enquiry yourself through each." },
              { text: "The landing page covers this one service", detail: "With price guidance and a phone number visible on mobile." },
              { text: "Someone owns replies", detail: "A lead answered the next day is a different test." },
              { text: "A stop rule", detail: "For example, pause and review if the first PKR 12,000 brings no genuine enquiry." },
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is there a minimum budget for Google Ads?",
        a: "Google does not require a large one. The practical minimum is whatever buys enough clicks to learn something.",
      },
      {
        q: "How long should the test last?",
        a: "Until you reach the planned enquiries or the stop rule, and at least two full weeks so that weekdays and weekends both count.",
      },
    ],
    related: [
      { href: "/services/google-ads", anchor: "Google Ads management", note: "How we plan and run Search campaigns." },
      { href: "/tools/cost-per-qualified-lead-calculator", anchor: "Cost per qualified lead calculator", note: "Put your own numbers in." },
      {
        href: "/insights/google-ads-management-fee-models",
        anchor: "Google Ads Management Fees: Percentage or Flat?",
        note: "Add the management fee to the sum.",
      },
    ],
    sources: [{ title: "Use Keyword Planner", publisher: "Google Ads Help", url: "https://support.google.com/google-ads/answer/7337243" }],
    cta: {
      title: "Get a test budget for your service",
      body: "Tell us the service, the area and what a customer is worth. We will build the sum with you.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "google-ads-conversion-tracking-audit",
    title: "How Do You Check That Google Ads Is Counting the Right Conversions?",
    metaTitle: "Google Ads Conversion Tracking: A 30-Minute Audit",
    description: "Audit Google Ads conversions in 30 minutes: match counts to real enquiries, find duplicates and page-view goals, and test every form, call and WhatsApp tap.",
    category: "Paid advertising",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Compare one week of conversions in Google Ads with the enquiries your team actually received. If the ads show 60 and the inbox shows 22, find out what the other 38 were. Common causes are page views counted as leads, one person counted twice, and button clicks that never became a message.",
    ],
    sections: [
      {
        id: "reconcile",
        label: "Reconcile",
        title: "Reconcile: start with last week, by hand",
        blocks: [
          {
            type: "table",
            caption: "Illustrative reconciliation for one week",
            rowHeader: "Conversion action",
            columns: ["In Google Ads", "Really received"],
            rows: [
              { label: "Contact form submitted", cells: ["14", "13"] },
              { label: "WhatsApp button click", cells: ["31", "7 chats started"] },
              { label: "Visit to contact page", cells: ["15", "0 enquiries"] },
              { label: "Total", cells: ["60", "20"] },
            ],
          },
          {
            type: "p",
            text: "Here the campaign has been told that looking at the contact page is as good as sending the form. Automated bidding will go and find more people who look at contact pages.",
          },
        ],
      },
      {
        id: "settings",
        label: "Settings",
        title: "Five things to open in the account",
        blocks: [
          {
            type: "checklist",
            label: "Settings",
            items: [
              { text: "Primary or secondary", detail: "Only real enquiries should be primary. Keep softer signals as secondary, for information." },
              { text: "Count", detail: "“One” per click suits leads. “Every” suits purchases." },
              { text: "Source", detail: "The same form tracked by both an Analytics import and a Google tag is counted twice." },
              { text: "Value", detail: "If values are used, they should reflect something real." },
              { text: "Window", detail: "Long-sale services may need longer than the default." },
            ],
          },
        ],
      },
      {
        id: "live-test",
        label: "Live test",
        title: "Live test: become a lead yourself",
        blocks: [
          {
            type: "p",
            text: "Search for your own ad on a phone, using a term with little traffic, and click it once. Send the form, tap the WhatsApp button and call the number. Note the times. Check that each one appears once within a day or so, under the right name. Repeat this after every website change, because a redesigned form is the usual reason that tracking stops.",
          },
        ],
      },
      {
        id: "after-the-fix",
        label: "After the fix",
        title: "After the fix: expect the numbers to look worse",
        blocks: [
          {
            type: "p",
            text: "Removing false conversions raises your reported cost per lead overnight. Nothing got worse; you stopped counting visitors. Tell everyone who reads the report before you make the change, note the date in the account and give automated bidding a couple of weeks to adjust before judging it.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Should a WhatsApp click be a conversion?",
        a: "Treat it as secondary unless you can confirm that a chat began. Many taps never turn into a message.",
      },
      {
        q: "Why does Google Ads show part conversions, such as 3.4?",
        a: "Credit can be shared between several ad clicks that led to one enquiry. The total still represents whole people.",
      },
    ],
    related: [
      {
        href: "/insights/google-ads-primary-conversion-goal",
        anchor: "Which Conversion Should Your Google Ads Agency Bid On?",
        note: "Choosing the one action to bid on.",
      },
      {
        href: "/insights/google-ads-offline-conversion-import-crm",
        anchor: "Import CRM Deals Into Google Ads: A Plain Guide",
        note: "Sending real sales back to Google.",
      },
      { href: "/services/google-ads", anchor: "Google Ads management", note: "Tracking is part of our setup." },
    ],
    sources: [
      {
        title: "About primary and secondary conversion actions",
        publisher: "Google Ads Help",
        url: "https://support.google.com/google-ads/answer/11461796",
      },
    ],
    cta: {
      title: "Do your numbers match your inbox?",
      body: "Bring one week of enquiries and account access. We will reconcile them with you on the call.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "performance-max-lead-quality",
    title: "Is Performance Max Sending You Low-Quality Leads? How to Fix It",
    metaTitle: "Performance Max Lead Quality: Causes and Fixes",
    description: "Performance Max optimises for whatever you call a lead. Fix spam and poor enquiries with qualified conversions, form checks, negatives and channel reports.",
    category: "Paid advertising",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Performance Max finds more of whatever you count as a conversion. If you count every form, it will find the cheapest people willing to fill in forms, including bots. Send back which leads were qualified, protect the form, add negative keywords and check the channel report. If you cannot do the first of those, a Search campaign is usually the safer choice.",
    ],
    sections: [
      {
        id: "diagnose",
        label: "Diagnose",
        title: "Diagnose: sort 50 leads before changing anything",
        blocks: [
          {
            type: "table",
            caption: "What bad leads tell you",
            rowHeader: "What you see",
            columns: ["Likely cause", "Fix"],
            rows: [
              { label: "Fake names, dead numbers", cells: ["Bots or form spam", "reCAPTCHA and server-side checks"] },
              { label: "Real people wanting something else", cells: ["Loose matching or a vague page", "Negative keywords and clearer copy"] },
              { label: "Right need, wrong city", cells: ["Location settings", "Target presence, not interest"] },
              { label: "Right need, no budget", cells: ["The offer attracts everyone", "Show a starting price"] },
            ],
          },
        ],
      },
      {
        id: "teach-it",
        label: "Teach it",
        title: "Teach it: send back the leads you wanted",
        blocks: [
          {
            type: "p",
            text: "Google’s own [lead generation advice for Performance Max](https://support.google.com/google-ads/answer/13775965) is to optimise for deeper steps such as a qualified or converted lead, add qualifying questions, use reCAPTCHA and validate submissions on the server. The first is the one that changes the campaign’s behaviour. Mark each lead as qualified or not in your CRM and import that result.",
          },
        ],
      },
      {
        id: "look-inside",
        label: "Look inside",
        title: "Look inside: use the channel report",
        blocks: [
          {
            type: "p",
            text: "Performance Max spreads spend across Search, YouTube, Display, Discover, Gmail and Maps. The channel performance report shows where results came from. If most of the poor leads trace back to one channel, change the assets or the conversion goal. You cannot control every placement, which is a fair reason to prefer Search for a small budget.",
          },
        ],
      },
      {
        id: "fair-comparison",
        label: "Fair comparison",
        title: "Fair comparison: when to turn it off",
        blocks: [
          {
            type: "p",
            text: "Give the changes about four weeks, or 30 qualified leads if that comes sooner. Then compare cost per qualified lead with your Search campaign. Exclude your own brand name from Performance Max for the comparison, or it may take credit for people who were already looking for you.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Should a local service business use Performance Max?",
        a: "It can work once you have reliable data on qualified leads. As a first campaign, Search is easier to read and control.",
      },
      {
        q: "How many conversions does it need?",
        a: "More is better, and a handful per month gives it very little to learn from. If qualified leads are rare, use an earlier step that still filters people, such as a booked call.",
      },
    ],
    related: [
      { href: "/services/google-ads", anchor: "Google Ads management", note: "Search and Performance Max management." },
      {
        href: "/insights/google-ads-offline-conversion-import-crm",
        anchor: "Import CRM Deals Into Google Ads: A Plain Guide",
        note: "How to import qualified leads.",
      },
      {
        href: "/insights/lead-quality-feedback-loop-agency",
        anchor: "Lead Quality Feedback Your Agency Can Use",
        note: "A simple way for sales to grade leads.",
      },
    ],
    sources: [
      {
        title: "Performance Max best practices for lead generation",
        publisher: "Google Ads Help",
        url: "https://support.google.com/google-ads/answer/13775965",
      },
      { title: "About the channel performance report", publisher: "Google Ads Help", url: "https://support.google.com/google-ads/answer/16260130" },
    ],
    cta: {
      title: "Drowning in bad leads?",
      body: "Bring your last 50. We will sort them with you and name the likely cause.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "google-ads-call-only-vs-landing-page",
    title: "Call Ads or a Landing Page: Which Should a Service Business Use Now?",
    metaTitle: "Call Ads vs Landing Pages for Service Businesses",
    description: "Google is ending call-only ads in 2027. See when to push for phone calls, when a landing page wins and how to switch to call assets before it matters.",
    category: "Paid advertising",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Use responsive search ads with a call asset and a good landing page, and let urgency decide which gets the emphasis. Google stopped new call-only ads in February 2026 and existing ones stop showing in February 2027, so do not build a plan around them. Emergency jobs should push the call. Considered purchases need the page.",
    ],
    sections: [
      {
        id: "the-deadline",
        label: "The deadline",
        title: "The deadline: what is changing",
        blocks: [
          {
            type: "p",
            text: "Google’s notice says that existing [call ads stop receiving impressions in February 2027](https://support.google.com/google-ads/answer/16598240), and that responsive search ads with call assets replace them. If your account still depends on call ads, build the replacement now and run both for a few weeks while you can still compare.",
          },
        ],
      },
      {
        id: "choose-by-urgency",
        label: "Choose by urgency",
        title: "Choose by urgency: how the customer wants to buy",
        blocks: [
          {
            type: "table",
            caption: "Call or page?",
            rowHeader: "Situation",
            columns: ["Lead with", "Why"],
            rows: [
              { label: "Burst pipe, locked car, AC failure", cells: ["Call", "Nobody compares options in an emergency"] },
              { label: "Dentist or physiotherapist", cells: ["Both", "Some book by phone, others after clinic hours"] },
              { label: "Interior design, solar, software", cells: ["Page", "Buyers want examples and prices first"] },
              { label: "High-value B2B order", cells: ["Page with a form", "The enquiry needs details"] },
            ],
          },
        ],
      },
      {
        id: "call-side",
        label: "Call side",
        title: "Call side: make each call count",
        blocks: [
          {
            type: "checklist",
            label: "Call side",
            items: [
              { text: "Schedule the call asset", detail: "Show it only when someone will answer." },
              {
                text: "Set a minimum call length",
                detail: "A ten-second call is probably a wrong number. Pick a duration that matches a real conversation.",
              },
              { text: "Log the outcome", detail: "Booked, quoted, wrong service or no answer." },
              { text: "Track missed calls", detail: "Paying for a call that rings out is worse than paying for nothing." },
            ],
          },
        ],
      },
      {
        id: "page-side",
        label: "Page side",
        title: "Page side: do not hide the phone",
        blocks: [
          {
            type: "p",
            text: "The page should show the number at the top on mobile, tap to call. Under it, put the service, the area, a price guide and proof. Offer a short form for people who are at work and cannot talk. After a month, compare booked jobs, not calls against forms, because the two bring different customers.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Do I still pay if someone taps the call button and hangs up?",
        a: "You pay for the tap, as with any ad click. That is why the call schedule and the wording of the ad matter.",
      },
      {
        q: "Can I use WhatsApp instead of a call?",
        a: "Yes, many Pakistani customers prefer it. Put it beside the phone number on the page and record chats that actually start.",
      },
    ],
    related: [
      {
        href: "/insights/after-hours-search-ads-call-schedule",
        anchor: "Should Your Google Ads Agency Turn Off Search Ads After Hours?",
        note: "Setting hours for calls.",
      },
      { href: "/insights/missed-call-audit-before-lead-spend", anchor: "Missed-call audit", note: "Measuring calls you fail to answer." },
      { href: "/services/google-ads", anchor: "Google Ads management", note: "Search campaigns for service firms." },
    ],
    sources: [{ title: "Transition from call ads to call assets", publisher: "Google Ads Help", url: "https://support.google.com/google-ads/answer/16598240" }],
    cta: {
      title: "Still running call ads?",
      body: "We will check what has to change before February 2027 and what to test first.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "google-ads-offline-conversion-import-crm",
    title: "How Do You Send Closed Deals From Your CRM Back to Google Ads?",
    metaTitle: "Import CRM Deals Into Google Ads: A Plain Guide",
    description: "Send qualified leads and closed deals from your CRM back to Google Ads so bidding learns from sales. What to capture, map and test before switching goals.",
    category: "Paid advertising",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Save the ad click ID and the customer’s email or phone with every lead, mark the lead’s progress in your CRM, and send that progress back to Google Ads. Google can then learn from people who bought rather than people who filled in a form. The current route is enhanced conversions for leads, connected through Google Ads Data Manager.",
    ],
    sections: [
      {
        id: "the-flow",
        label: "The flow",
        title: "The flow: four steps from click to sale",
        blocks: [
          {
            type: "list",
            items: [
              "**Click.** The visitor arrives and the page address contains a click ID (GCLID).",
              "**Lead.** Your form saves that ID in a hidden field, and the Google tag captures a scrambled (hashed) email or phone.",
              "**CRM.** Sales moves the lead to qualified, then to won, with a value.",
              "**Import.** Those stages go back to Google Ads and are matched to the original click.",
            ],
            ordered: true,
          },
          {
            type: "p",
            text: "Google describes [enhanced conversions for leads](https://support.google.com/google-ads/answer/15713840) as an upgraded form of offline import, and still advises including click IDs where you have them. Uploads by developers moved to the Data Manager API in June 2026, so ask your provider which connection they use.",
          },
        ],
      },
      {
        id: "what-to-send",
        label: "What to send",
        title: "What to send: choose stages that happen often enough",
        blocks: [
          {
            type: "table",
            caption: "Which stage to send back",
            rowHeader: "Stage",
            columns: ["Illustrative count per month", "Use it for bidding?"],
            rows: [
              { label: "Form submitted", cells: ["120", "Only if nothing better exists"] },
              { label: "Qualified by sales", cells: ["45", "Yes, a good balance"] },
              { label: "Quote sent", cells: ["22", "Possibly"] },
              { label: "Won", cells: ["6", "Import for value and reporting; too few to steer bids"] },
            ],
          },
        ],
      },
      {
        id: "prepare-the-crm",
        label: "Prepare the CRM",
        title: "Prepare the CRM: most failures are here",
        blocks: [
          {
            type: "checklist",
            label: "Prepare the CRM",
            items: [
              { text: "Every form saves the click ID", detail: "Including pop-ups and forms on old pages." },
              { text: "Stages mean the same to everyone", detail: "“Qualified” has a written definition." },
              { text: "Sales updates weekly", detail: "A deal marked won three months late teaches nothing." },
              { text: "Consent", detail: "Your privacy notice tells people how their details are used." },
            ],
          },
        ],
      },
      {
        id: "switch-carefully",
        label: "Switch carefully",
        title: "Switch carefully: import first, bid later",
        blocks: [
          {
            type: "p",
            text: "Send the data for about a month as a secondary conversion. Compare the numbers with your CRM and fix the gaps. Only then make “qualified” the primary goal. Expect a short dip while bidding adjusts, and avoid changing budgets or ads in the same fortnight.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Does it work for leads who call or use WhatsApp?",
        a: "Partly. If you save a phone number or a click ID with the enquiry, it can be matched. Direct calls need call reporting or a manual process.",
      },
      {
        q: "Do I need a developer?",
        a: "Often only for the hidden field and the tag. Many CRMs have a ready connection to Google Ads, and Data Manager can read a Google Sheet.",
      },
    ],
    related: [
      { href: "/services/automation-revenue-systems", anchor: "CRM and marketing automation", note: "CRM setup and connections." },
      {
        href: "/insights/google-ads-primary-conversion-goal",
        anchor: "Which Conversion Should Your Google Ads Agency Bid On?",
        note: "Picking the goal to bid on.",
      },
      { href: "/insights/crm-pipeline-stages-service-business", anchor: "CRM Pipeline Stages for a Service Business", note: "Stages worth importing." },
    ],
    sources: [{ title: "About enhanced conversions for leads", publisher: "Google Ads Help", url: "https://support.google.com/google-ads/answer/15713840" }],
    cta: {
      title: "Teach Google what a good lead looks like",
      body: "Tell us your CRM and form. We will outline the connection and the first test.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "google-ads-competitor-brand-bidding",
    title: "Should You Bid on Competitor Brand Names in Google Ads?",
    metaTitle: "Bidding on Competitor Names in Google Ads",
    description: "Google allows competitor names as keywords, but restricts them in ad text. See when it pays, what it costs, how to write the ad and when to leave it alone.",
    category: "Paid advertising",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Only if you have a clear reason for someone to switch and money left after covering your own service searches. Google does not restrict trademarks as keywords, though it can restrict a competitor’s name in your ad text. Clicks tend to be dearer and less willing, because the person was looking for someone else.",
    ],
    sections: [
      {
        id: "the-rules",
        label: "The rules",
        title: "The rules: keyword and ad text are different",
        blocks: [
          {
            type: "p",
            text: "Under Google’s [trademark policy](https://support.google.com/adspolicy/answer/6118), using a trademark as a keyword is allowed. Using it in the ad can be restricted, particularly by a direct competitor or in a way that confuses people. Local law can be stricter than Google, so take legal advice before you name a rival in an ad or on a comparison page.",
          },
        ],
      },
      {
        id: "is-it-worth-it",
        label: "Is it worth it?",
        title: "Is it worth it? Think about who is searching",
        blocks: [
          {
            type: "table",
            caption: "Who searches a competitor’s name",
            rowHeader: "Searcher",
            columns: ["Chance of switching", "What would change their mind"],
            rows: [
              { label: "Existing customer looking for the login or phone", cells: ["Almost none", "Nothing; you pay for the click"] },
              { label: "Buyer with one quote in hand", cells: ["Fair", "A comparison, a faster start, a clearer price"] },
              { label: "Unhappy customer", cells: ["Good", "Help with moving over"] },
            ],
          },
          {
            type: "p",
            text: "You pay for all three. Keywords such as “[competitor] alternative” or “[competitor] price” reach the second and third groups and skip most of the first.",
          },
        ],
      },
      {
        id: "if-you-test",
        label: "If you test",
        title: "If you test: keep it separate and honest",
        blocks: [
          {
            type: "checklist",
            label: "If you test",
            items: [
              { text: "Its own campaign and budget", detail: "So that it cannot take money from searches for your service." },
              { text: "Your own name in the headline", detail: "Never look like the competitor." },
              { text: "A page that compares fairly", detail: "Say where they are a better fit. It makes the rest believable." },
              { text: "A limit", detail: "Stop if cost per qualified lead is over an agreed multiple of your normal figure after 100 clicks." },
            ],
          },
        ],
      },
      {
        id: "expect-a-reply",
        label: "Expect a reply",
        title: "Expect a reply: they can do it back",
        blocks: [
          {
            type: "p",
            text: "A competitor may start bidding on your name, and both of you will pay more for people who already knew who they wanted. In a small market where everyone knows each other, that alone can be reason enough to leave it.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Can I stop competitors bidding on my name?",
        a: "Not through Google if they only use it as a keyword. You can complain about its use in ad text, and you can bid on your own name so that you appear first.",
      },
      {
        q: "Will my ad have a poor Quality Score?",
        a: "Often, because your ad and page are not what the person searched for. That is part of why such clicks cost more.",
      },
    ],
    related: [
      {
        href: "/insights/branded-search-ads-incrementality-test",
        anchor: "Are branded Google Search ads bringing you additional orders?",
        note: "Testing ads on your own name.",
      },
      {
        href: "/insights/google-ads-meta-ads-branded-search",
        anchor: "Running Meta Ads? How Much Google Ads You Need",
        note: "Protecting demand your social ads create.",
      },
      { href: "/services/google-ads", anchor: "Google Ads management", note: "Search campaign planning." },
    ],
    sources: [{ title: "Trademarks", publisher: "Google Advertising Policies Help", url: "https://support.google.com/adspolicy/answer/6118" }],
    cta: {
      title: "Thinking of targeting a rival?",
      body: "Bring the name and your best reason to switch. We will tell you if the test is worth running.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "google-ads-management-fee-models",
    title: "Percentage of Spend or Flat Fee: Which Google Ads Pricing Is Fairer?",
    metaTitle: "Google Ads Management Fees: Percentage or Flat?",
    description: "Compare percentage, flat, hybrid and per-lead Google Ads fees at three budget levels, and see which model rewards your agency for the results you want.",
    category: "Paid advertising",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "For small budgets a flat fee is usually fairer, because the work does not shrink with the spend. For large and changing budgets a percentage with a cap can suit both sides. Whichever you choose, ask what happens to the fee when the right advice is to spend less.",
    ],
    sections: [
      {
        id: "same-work-three-budgets",
        label: "Same work, three budgets",
        title: "Same work, three budgets: see what each model costs",
        blocks: [
          {
            type: "table",
            caption: "Illustrative monthly fee at three budgets (PKR)",
            rowHeader: "Model",
            columns: ["Spend 100,000", "Spend 500,000", "Spend 2,000,000"],
            rows: [
              { label: "20% of spend", cells: ["20,000", "100,000", "400,000"] },
              { label: "Flat fee", cells: ["60,000", "60,000", "60,000"] },
              { label: "40,000 plus 8%", cells: ["48,000", "80,000", "200,000"] },
            ],
          },
          {
            type: "p",
            text: "At PKR 100,000 a 20% fee buys the agency perhaps a few hours, so expect little attention. At PKR 2 million the same percentage may pay far more than the work requires. Both ends produce unhappy clients for different reasons.",
          },
        ],
      },
      {
        id: "incentives",
        label: "Incentives",
        title: "Incentives: ask what each model rewards",
        blocks: [
          {
            type: "list",
            items: [
              "**Percentage** rewards a bigger budget. Good if growth is profitable, awkward if the best move is to cut waste.",
              "**Flat** rewards doing less. Protect yourself with a written list of work.",
              "**Per lead** rewards volume. It only works with a strict definition of an accepted lead.",
              "**Hybrid** softens each problem but needs clear arithmetic in the contract.",
            ],
          },
        ],
      },
      {
        id: "what-is-inside",
        label: "What is inside",
        title: "What is inside: compare hours and tasks",
        blocks: [
          {
            type: "checklist",
            label: "What is inside",
            items: [
              { text: "Setup", detail: "Is tracking included, or charged separately?" },
              { text: "Landing pages", detail: "Who builds and edits them?" },
              { text: "Creative", detail: "Are images and video included?" },
              { text: "Meetings", detail: "How often, and with the person doing the work?" },
              { text: "Ad spend", detail: "You should pay Google directly, from an account you own." },
            ],
          },
        ],
      },
      {
        id: "contract-terms",
        label: "Contract terms",
        title: "Contract terms: agree the awkward moments now",
        blocks: [
          {
            type: "p",
            text: "Write down what the fee becomes if spend doubles, halves or pauses for Ramadan or a stock shortage. Set a review every six months. Ask for the fee and ad spend as separate lines on every invoice, because one combined figure makes it impossible to see what you paid for advertising.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What is a normal Google Ads management fee?",
        a: "There is no standard. Compare the work included and the hours behind it. A very low fee usually means a very quick look each month.",
      },
      {
        q: "Should I pay a performance bonus?",
        a: "It can work if it is tied to something you both trust, such as accepted leads or gross profit, and is capped.",
      },
    ],
    related: [
      {
        href: "/insights/compare-google-ads-management-proposals",
        anchor: "How to Compare Google Ads Management Proposals",
        note: "Comparing the whole proposal.",
      },
      {
        href: "/insights/performance-agency-new-customer-commission",
        anchor: "Should Your Performance Agency Earn Commission on Repeat Orders?",
        note: "Commission on new and repeat orders.",
      },
      { href: "/services/google-ads", anchor: "Google Ads management", note: "Our Google Ads service." },
    ],
    cta: {
      title: "Compare a fee you have been quoted",
      body: "Send the proposal and your monthly budget. We will work out what the fee really buys.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "google-shopping-feed-pakistan-store",
    title: "Can a Pakistani Store Run Google Shopping Ads?",
    metaTitle: "Google Shopping Ads for Pakistani Stores: Options",
    description: "Pakistan is not on Google Merchant Center’s list of supported countries. See what a local store can run instead and how to sell to the UAE, UK or USA.",
    category: "Ecommerce",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Not for shoppers in Pakistan, as far as Google’s current lists show. When we checked in December 2026, neither Pakistan nor the rupee appeared in Merchant Center’s table of supported countries and currencies, nor on its beta list. A Pakistani store can use Shopping ads for supported countries it really ships to, such as the UAE, UK or USA.",
    ],
    sections: [
      {
        id: "at-home",
        label: "At home",
        title: "At home: what to run in Pakistan instead",
        blocks: [
          {
            type: "checklist",
            label: "At home",
            items: [
              { text: "Search ads", detail: "For people typing a product and “price in Pakistan”." },
              { text: "Meta catalogue ads", detail: "These show products with images and prices and reach most of the same buyers." },
              { text: "Product pages with structured data", detail: "They can still win unpaid visits from Google." },
              { text: "Demand Gen or YouTube", detail: "Useful once your product videos work elsewhere." },
            ],
          },
          {
            type: "p",
            text: "Check Google’s [country and currency table](https://support.google.com/merchants/answer/160637) before you plan. The list grows, so an answer from last year may be out of date.",
          },
        ],
      },
      {
        id: "selling-abroad",
        label: "Selling abroad",
        title: "Selling abroad: what the feed must get right",
        blocks: [
          {
            type: "table",
            caption: "Requirements for a UAE, UK or US feed",
            rowHeader: "Item",
            columns: ["What Google and the buyer expect"],
            rows: [
              { label: "Price", cells: ["In the target country’s currency, the same as on the page"] },
              { label: "Shipping", cells: ["Real cost and time from Pakistan or a local warehouse"] },
              { label: "Returns", cells: ["A policy a foreign customer can actually use"] },
              { label: "Product ID", cells: ["GTIN if the maker assigned one; do not invent it"] },
              { label: "Business details", cells: ["Verified site, contact information and working checkout"] },
            ],
          },
        ],
      },
      {
        id: "the-profit-test",
        label: "The profit test",
        title: "Work it out before building the feed",
        blocks: [
          {
            type: "p",
            text: "Illustrative order: a leather bag sells for $80. Product and packing cost $28, courier $22, payment fees $4 and returns allowance $5. That leaves $21 to pay for ads and profit. If each sale costs $25 in ads, more volume only grows the loss. A higher-priced bundle or a warehouse in the target country may fix it.",
          },
        ],
      },
      {
        id: "order-of-work",
        label: "Order of work",
        title: "Order of work: avoid building twice",
        blocks: [
          {
            type: "p",
            text: "Prove that you can deliver and accept returns with ten manual orders first. Then set up currency and shipping, submit 20 bestsellers and fix disapprovals before adding the full catalogue. Suspensions for “misrepresentation” often come from missing contact or return details, so complete those pages early.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Can I set up Merchant Center with a Pakistani business address?",
        a: "Registration and target country are separate matters. Google sets the current requirements for each, so check them before paying anyone for setup.",
      },
      { q: "Are free listings available in Pakistan?", a: "The same supported-country lists apply. Check them again when you plan a campaign." },
    ],
    related: [
      { href: "/industries/ecommerce", anchor: "E-commerce marketing", note: "E-commerce campaigns in Pakistan and abroad." },
      {
        href: "/insights/merchant-feed-price-mismatch-repair",
        anchor: "What Should a Shopping Feed Agency Fix When Google Flags the Wrong Price?",
        note: "Fixing price errors in a feed.",
      },
      {
        href: "/insights/ecommerce-contribution-margin-ad-budget",
        anchor: "How Much Can Your Store Pay per Order in Ads?",
        note: "How much you can pay per order.",
      },
    ],
    sources: [
      {
        title: "Supported languages and currencies",
        publisher: "Google Merchant Center Help",
        url: "https://support.google.com/merchants/answer/160637",
      },
      {
        title: "About beta countries for Shopping ads and free listings",
        publisher: "Google Merchant Center Help",
        url: "https://support.google.com/merchants/answer/7101265",
      },
    ],
    cta: {
      title: "Planning to sell outside Pakistan?",
      body: "Bring one product, its cost and your courier rate. We will test the numbers before you build a feed.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "youtube-ads-lead-generation-when",
    title: "When Are YouTube Ads Worth Testing for Lead Generation?",
    metaTitle: "YouTube Ads for Lead Generation: When to Test",
    description: "Test YouTube for leads after search demand is covered, a video already works and your offer needs explaining. Readiness checks, a test plan and stop rules.",
    category: "Paid advertising",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Test YouTube when three things are true: you already cover the people searching for your service, your offer needs a minute of explaining, and you have at least one video that has brought leads elsewhere. If you cannot yet answer the enquiries that Search brings, YouTube will only add cheaper, colder ones.",
    ],
    sections: [
      {
        id: "fit",
        label: "Fit",
        title: "Fit: which businesses gain from it",
        blocks: [
          {
            type: "table",
            caption: "Is YouTube a sensible next test?",
            rowHeader: "Business",
            columns: ["Verdict", "Reason"],
            rows: [
              { label: "Solar for farms and factories", cells: ["Yes", "Savings need to be shown and explained"] },
              { label: "Property project for overseas buyers", cells: ["Yes", "People want to see the site"] },
              { label: "Training or consultancy", cells: ["Yes", "The presenter is the product"] },
              { label: "Emergency plumber", cells: ["No", "People search when the pipe bursts"] },
              { label: "B2B part with 200 possible buyers", cells: ["Rarely", "The audience is too small"] },
            ],
          },
        ],
      },
      {
        id: "the-campaign-type",
        label: "The campaign type",
        title: "The campaign type: demand Gen has replaced Video Action",
        blocks: [
          {
            type: "p",
            text: "Google moved its lead-focused YouTube format, Video Action campaigns, [into Demand Gen](https://support.google.com/google-ads/answer/15110871). Demand Gen can also show on Discover, Gmail and the Display network, with controls over channels. For a clean YouTube test, limit the channels so you know what you are measuring.",
          },
        ],
      },
      {
        id: "the-video",
        label: "The video",
        title: "Say who it is for in five seconds",
        blocks: [
          {
            type: "p",
            text: "Open with the situation, not your logo: “If your factory pays more than PKR 10 lakh a month for electricity, this is worth 60 seconds.” Show the thing itself, make one claim that you can prove, and say what happens after the click. People who are not your customer should skip. That is a good result, not a failure.",
          },
        ],
      },
      {
        id: "the-test",
        label: "The test",
        title: "The test: one audience, one offer, one decision",
        blocks: [
          {
            type: "list",
            items: [
              "Start with people who visited your website or watched your videos.",
              "Add an audience built from searches for your service.",
              "Send both to a page with the same video message and a short form.",
              "Judge on qualified leads and on searches for your brand name.",
            ],
            ordered: true,
          },
          {
            type: "p",
            text: "Stop if you have spent three times your normal cost per qualified lead without getting one. Review the video first, then the audience.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Are YouTube leads lower quality?",
        a: "They are usually earlier in the decision. Expect more questions and slower sales than from Search, and plan the follow-up to match.",
      },
      {
        q: "Do I need expensive production?",
        a: "No. Clear sound, a real location and a person who knows the subject beat a polished video with nothing to say.",
      },
    ],
    related: [
      { href: "/services/performance-marketing", anchor: "Performance marketing", note: "Choosing the next channel." },
      { href: "/studios", anchor: "Madvert Studios", note: "Video and ad creative." },
      { href: "/insights/incrementality-test-small-budget", anchor: "Do Your Ads Add Sales? A Small-Budget Test", note: "Checking that ads add sales." },
    ],
    sources: [
      {
        title: "Video Action Campaigns are being upgraded to Demand Gen",
        publisher: "Google Ads Help",
        url: "https://support.google.com/google-ads/answer/15110871",
      },
    ],
    cta: {
      title: "Is YouTube your next channel or a distraction?",
      body: "Bring your current lead cost and one video. We will give you a straight answer.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "google-ads-quality-score-owner-guide",
    title: "Should a Business Owner Care About Google Ads Quality Score?",
    metaTitle: "Google Ads Quality Score: What Owners Should Know",
    description: "Quality Score is a warning light, not a target. Learn what its three parts say about your ads and page, when to act and when to ignore a low number.",
    category: "Paid advertising",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Care about it as a warning light, not as a goal. Google itself says that Quality Score is a diagnostic tool, is not a key performance indicator and is not an input in the ad auction. A keyword scoring 4 that brings profitable customers is doing its job. A low score on an expensive keyword with no sales is worth investigating.",
    ],
    sections: [
      {
        id: "three-parts",
        label: "Three parts",
        title: "Three parts: what each one is telling you",
        blocks: [
          {
            type: "table",
            caption: "Reading the three ratings",
            rowHeader: "Rating",
            columns: ["If it is “below average”, ask", "Who fixes it"],
            rows: [
              { label: "Expected click-through rate", cells: ["Would I click this ad over the ones beside it?", "Whoever writes the ads"] },
              { label: "Ad relevance", cells: ["Does the ad mention what the person searched for?", "Whoever builds the campaign"] },
              { label: "Landing page experience", cells: ["Does the page deliver what the ad promised, fast, on a phone?", "Your web team"] },
            ],
          },
          {
            type: "p",
            text: "Google rates each part [against other advertisers](https://support.google.com/google-ads/answer/6167118) shown for the same search over the last 90 days.",
          },
        ],
      },
      {
        id: "when-to-act",
        label: "When to act",
        title: "When to act: sort by money first",
        blocks: [
          {
            type: "p",
            text: "List your ten most expensive keywords. Put their scores beside cost and qualified leads. Work on a keyword only when it has a low score, high cost and poor results together. For the rest, leave it. An afternoon spent raising a score from 6 to 8 on a keyword that costs PKR 900 a month is wasted.",
          },
        ],
      },
      {
        id: "usual-fix",
        label: "Usual fix",
        title: "Usual fix: split what does not belong together",
        blocks: [
          {
            type: "p",
            text: "Many low scores come from one ad group holding “office cleaning”, “sofa cleaning” and “water tank cleaning”, all pointing to the homepage. Three ad groups with three matching pages improve relevance for the buyer as well as the score. That is the point: the fix that helps the customer is the fix that moves the number.",
          },
        ],
      },
      {
        id: "in-reports",
        label: "In reports",
        title: "In reports: questions for your agency",
        blocks: [
          {
            type: "p",
            text: "If a report leads with average Quality Score, ask what happened to cost per qualified lead in the same period. If they paused good keywords to lift the average, the report improved and your business did not. A score with a dash simply means there is not enough data.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What is a good Quality Score?",
        a: "The scale runs from 1 to 10. Seven or more generally means no part needs urgent attention, but results decide whether that matters.",
      },
      {
        q: "Does a higher score make clicks cheaper?",
        a: "Better ads and pages can lower what you pay, because ad quality is assessed at each auction. The 1 to 10 number is a summary of that, not the cause.",
      },
    ],
    related: [
      { href: "/services/google-ads", anchor: "Google Ads management", note: "How we structure campaigns." },
      { href: "/insights/landing-page-vs-homepage-ads", anchor: "Homepage or Landing Page for Ads? How to Choose", note: "Matching the page to the ad." },
      {
        href: "/insights/google-ads-search-terms-agency-review",
        anchor: "Which Search Terms Should Your Google Ads Agency Exclude?",
        note: "A more useful regular review.",
      },
    ],
    sources: [{ title: "About Quality Score for Search campaigns", publisher: "Google Ads Help", url: "https://support.google.com/google-ads/answer/6167118" }],
    cta: {
      title: "Expensive keywords with poor results?",
      body: "Share the top ten by cost. We will show you which are worth fixing and which to stop.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "google-ads-meta-ads-branded-search",
    title: "If You Run Meta Ads, How Much Do You Need Google Ads?",
    metaTitle: "Running Meta Ads? How Much Google Ads You Need",
    description: "People see your Meta ad, then search your name on Google. See how to protect that branded search, what it should cost and when to spend beyond it.",
    category: "Paid advertising",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "At minimum, enough to be found when someone sees your Meta ad and then searches your name. That often costs little, because few people compete for your exact brand. Go beyond it only when people also search for your service without knowing you. Meta creates interest; Google catches the people who act on it.",
    ],
    sections: [
      {
        id: "what-really-happens",
        label: "What really happens",
        title: "What really happens: the journey your report misses",
        blocks: [
          {
            type: "p",
            text: "A homeowner in Lahore sees your solar video on Instagram during lunch. They do not click. That night they search your company name plus “price” or “reviews”. If the first result is a competitor’s ad, a directory page or an old complaint, you paid to send them there. Meta’s report shows an ad with no result, and Google shows a visitor from nowhere.",
          },
        ],
      },
      {
        id: "search-yourself-first",
        label: "Search yourself first",
        title: "Search yourself first: you may not need to pay",
        blocks: [
          {
            type: "checklist",
            label: "Search yourself first",
            items: [
              { text: "Your exact name", detail: "Is your website first, with a sensible title and description?" },
              { text: "Name plus “reviews” and “price”", detail: "Do you own a page that answers each?" },
              { text: "Business Profile", detail: "Is it complete, with a correct phone number and recent photos?" },
              { text: "Ads above you", detail: "Is anybody else bidding on your name?" },
            ],
          },
          {
            type: "p",
            text: "If you hold the top and nobody advertises there, a brand campaign may only be buying clicks you would have had. If rivals appear, or your name is a common word, it is cheap protection.",
          },
        ],
      },
      {
        id: "layers",
        label: "Layers",
        title: "Layers: add spend in this order",
        blocks: [
          {
            type: "table",
            caption: "How far to go with Google Ads",
            rowHeader: "Layer",
            columns: ["Covers", "Add it when"],
            rows: [
              { label: "1. Brand", cells: ["Your name, spellings, name plus service", "You run Meta ads and others show on your name"] },
              {
                label: "2. High intent",
                cells: ["“solar company Lahore”, “interior designer DHA”", "Buyers search for the service and you can answer quickly"],
              },
              { label: "3. Research", cells: ["“solar panel price 2027”", "You have a strong guide and email follow-up"] },
              { label: "4. Competitors", cells: ["Rivals’ names", "You have a real reason to switch"] },
            ],
          },
        ],
      },
      {
        id: "measure-the-link",
        label: "Measure the link",
        title: "Measure the link: look for searches rising with spend",
        blocks: [
          {
            type: "p",
            text: "Plot weekly Meta spend beside weekly brand searches from Search Console. If brand searches rise a few days after spend does, Meta is doing more than its own report shows. Keep brand and non-brand results apart in every report, because brand leads always look cheap and can hide weak performance elsewhere.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What percentage should go to Google?",
        a: "There is no correct split. Fund brand protection first, then test high-intent searches with enough budget to judge, and move money by cost per qualified lead.",
      },
      {
        q: "Can SEO do this job instead?",
        a: "Often, for your own name. A clear homepage, a reviews page and a full Business Profile may be all you need unless others bid on you.",
      },
    ],
    related: [
      {
        href: "/insights/branded-search-ads-incrementality-test",
        anchor: "Are branded Google Search ads bringing you additional orders?",
        note: "Testing whether brand ads add orders.",
      },
      {
        href: "/insights/meta-ads-vs-google-ads-lead-generation",
        anchor: "Meta Ads vs Google Ads for Lead Generation (Including B2B)",
        note: "Comparing the two channels.",
      },
      { href: "/services/google-ads", anchor: "Google Ads management", note: "Google Ads management." },
    ],
    sources: [{ title: "Performance report (Search results)", publisher: "Search Console Help", url: "https://support.google.com/webmasters/answer/7576553" }],
    cta: {
      title: "Who appears when people search your name?",
      body: "We will check it with you live and tell you if you need to pay for protection.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "meta-ads-creative-testing-budget",
    title: "How Many Ad Creatives Should You Test, and With What Budget?",
    metaTitle: "Meta Ad Creative Testing: How Many, What Budget?",
    description: "Set a Meta creative test from your cost per result: how many ideas to run, how much each needs, when to stop and why ten versions of one idea teach little.",
    category: "Paid advertising",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Test as many different ideas as your budget can give a fair chance, which for most small advertisers is three or four at a time. Allow each roughly two to three times your normal cost per lead before judging it. With PKR 60,000 and leads at PKR 800, eight ads on PKR 7,500 each is too many to learn from; four is reasonable.",
    ],
    sections: [
      {
        id: "ideas-not-versions",
        label: "Ideas, not versions",
        title: "Ideas, not versions: change the reason to buy",
        blocks: [
          { type: "p", text: "Ten ads with different background colours are one idea. Vary the argument instead:" },
          {
            type: "list",
            items: [
              "**Problem:** “Your summer electricity bill, explained in 30 seconds.”",
              "**Proof:** a site visit to a finished job, with the owner speaking.",
              "**Offer:** a free roof survey this week in two named areas.",
              "**Objection:** “What happens to solar panels in a hailstorm?”",
            ],
          },
          { type: "p", text: "When one wins, make versions of that one." },
        ],
      },
      {
        id: "the-sum",
        label: "The sum",
        title: "The sum: give every idea a fair chance",
        blocks: [
          {
            type: "table",
            caption: "Illustrative four-idea test",
            rowHeader: "Item",
            columns: ["Figure"],
            rows: [
              { label: "Normal cost per lead", cells: ["PKR 800"] },
              { label: "Leads wanted per idea", cells: ["15"] },
              { label: "Spend per idea", cells: ["PKR 12,000"] },
              { label: "Ideas", cells: ["4"] },
              { label: "Total test", cells: ["PKR 48,000"] },
            ],
          },
          {
            type: "p",
            text: "Fifteen leads will not prove a small difference. It will show you a creative that costs three times more, which is the decision you need.",
          },
        ],
      },
      {
        id: "fair-conditions",
        label: "Fair conditions",
        title: "Fair conditions: stop Meta choosing too early",
        blocks: [
          {
            type: "p",
            text: "In a normal campaign Meta quickly moves spend to the ad it expects to win, and the others may barely run. That is fine for results and poor for learning. Use Meta’s [A/B test tool](https://www.facebook.com/business/help/1738164643098669) when you need each idea to get its own audience and budget. Keep the page, form and offer the same.",
          },
        ],
      },
      {
        id: "reading-results",
        label: "Reading results",
        title: "Reading results: follow the lead, not the click",
        blocks: [
          {
            type: "p",
            text: "Rank ideas by cost per qualified lead. A funny video may win on clicks and lose on people who can afford you. Write a sentence for each test: “Owners’ stories brought fewer leads but twice as many site visits.” After six tests, those sentences become your creative brief.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "How often should I launch new ads?",
        a: "When results are slipping or you have a new idea to try. For a small local audience every few weeks is common; for a large one, less often.",
      },
      {
        q: "When should I stop an ad?",
        a: "When it has spent about three times your target cost per lead with nothing to show, or earlier if the leads are clearly the wrong people.",
      },
    ],
    related: [
      { href: "/studios", anchor: "Madvert Studios", note: "Ad concepts and production." },
      { href: "/services/meta-ads", anchor: "Meta Ads management", note: "Testing and media buying." },
      { href: "/insights/meta-ads-cpl-rising-diagnosis", anchor: "Meta Cost Per Lead Doubled? Check This First", note: "When a good ad stops working." },
    ],
    sources: [
      { title: "About A/B testing for Meta Ads", publisher: "Meta Business Help Center", url: "https://www.facebook.com/business/help/1738164643098669" },
    ],
    cta: {
      title: "Not sure what to test next?",
      body: "Bring your last three ads and their results. We will suggest the next ideas.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "meta-lead-form-qualifying-questions",
    title: "Which Qualifying Questions Belong on a Meta Lead Form?",
    metaTitle: "Meta Lead Form Questions That Filter Bad Leads",
    description: "Choose two or three Meta lead form questions that change what sales does next. Ready examples for solar, property, interiors and B2B, plus ones to avoid.",
    category: "Paid advertising",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Ask only questions whose answers change what you do next, usually two or three: what they need, where, and when or with what budget. Use multiple choice so it stays quick, and use the higher-intent form type with its review step. If sales would call everybody regardless of the answer, the question is only costing you leads.",
    ],
    sections: [
      {
        id: "the-test",
        label: "The test",
        title: "The test: what would you do differently?",
        blocks: [
          {
            type: "p",
            text: "For each question, finish this sentence: “If they answer X, we will...” A solar company that asks for the monthly bill can send small homes a package price by WhatsApp and book a survey for a factory. A company that asks “How did you hear about us?” learns nothing, because the person is looking at your ad.",
          },
        ],
      },
      {
        id: "examples",
        label: "Examples",
        title: "Examples: questions to adapt",
        blocks: [
          {
            type: "table",
            caption: "Lead form questions by business",
            rowHeader: "Business",
            columns: ["Question 1", "Question 2"],
            rows: [
              { label: "Solar", cells: ["Average monthly bill: under 25k, 25k to 75k, over 75k", "Do you own the property?"] },
              { label: "Real estate", cells: ["Budget range", "Buying to live in, or to invest?"] },
              { label: "Interior design", cells: ["Type of space and approximate size", "When do you want work to start?"] },
              { label: "B2B manufacturing", cells: ["Quantity needed", "Delivery country"] },
              { label: "Clinic", cells: ["Treatment needed", "Preferred day"] },
            ],
          },
        ],
      },
      {
        id: "careful-wording",
        label: "Careful wording",
        title: "Careful wording: get honest answers",
        blocks: [
          {
            type: "p",
            text: "“What is your budget?” makes people guess low or leave. Ranges with a “not sure yet” option do better, and “not sure” is useful to know. Avoid personal questions that are not needed for the first call, especially about health, religion or finances, which Meta may also reject.",
          },
        ],
      },
      {
        id: "after-the-form",
        label: "After the form",
        title: "After the form: use the answer within minutes",
        blocks: [
          {
            type: "checklist",
            label: "After the form",
            items: [
              { text: "Route it", detail: "Large jobs go to your senior person, the rest to a standard reply." },
              { text: "Mention it", detail: "“You said the bill is above 75k” proves that a person read the form." },
              { text: "Track it", detail: "Compare answers with closed sales after 60 days and drop questions that predict nothing." },
            ],
          },
          {
            type: "p",
            text: "Every added question tends to reduce volume. That is acceptable when cost per qualified lead falls, and a mistake when only the total falls.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Should I use the “more volume” or “higher intent” form?",
        a: "Start with higher intent for services with a real sales conversation. It adds a review step that removes some accidental submissions.",
      },
      {
        q: "Is a website form better than a Meta form?",
        a: "Often for complex or costly services, because people read about you first. The comparison is in our guide to lead forms and landing pages.",
      },
    ],
    related: [
      {
        href: "/insights/facebook-lead-forms-vs-landing-pages",
        anchor: "Facebook Lead Forms vs Landing Pages: Which Gets Better Leads?",
        note: "When to use a page instead.",
      },
      {
        href: "/insights/lead-scoring-simple-model",
        anchor: "Simple Lead Scoring You Can Run in a Spreadsheet",
        note: "Turning answers into a priority.",
      },
      { href: "/services/meta-ads", anchor: "Meta Ads management", note: "Lead campaigns on Facebook and Instagram." },
    ],
    cta: { title: "Bring us your current form", body: "We will mark each question as keep, change or remove.", label: "Book a Free Strategy Call" },
  },
  {
    slug: "click-to-whatsapp-ads-follow-up",
    title: "How Should a Team Handle Leads From Click-to-WhatsApp Ads?",
    metaTitle: "Click-to-WhatsApp Ads: How to Handle the Chats",
    description: "Turn click-to-WhatsApp chats into bookings with a first-reply script, three qualifying questions, labels, a timed follow-up and one owner for each chat.",
    category: "Lead generation",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Reply within minutes with a named person, ask one easy question at a time, and move towards a booking within the first six messages. Label every chat, give it one owner and follow up twice before closing it. Most lost WhatsApp leads are not rejected. They are answered late, asked too much at once or simply forgotten.",
    ],
    sections: [
      {
        id: "first-reply",
        label: "First reply",
        title: "First reply: earn the second message",
        blocks: [
          {
            type: "callout",
            label: "Weak",
            text: ["“Hello sir how can we help you? Please share your name, location, budget, requirement and contact number.”"],
          },
          {
            type: "callout",
            label: "Better",
            text: [
              "“Assalam o Alaikum, this is Bilal from the design team. Thanks for asking about the kitchen offer. Is it for a new house or a renovation?”",
            ],
          },
          {
            type: "p",
            text: "The second is one tap to answer. It also shows that a person is there. Prepare it as a quick reply, but let staff change it.",
          },
        ],
      },
      {
        id: "the-first-ten-minutes",
        label: "The first ten minutes",
        title: "The first ten minutes: A path to a booking",
        blocks: [
          {
            type: "list",
            items: [
              "Need: “New house or renovation?”",
              "Place: “Which area is it in?”",
              "Timing: “When do you hope to start?”",
              "Offer the next step: “I can send two examples like yours, or our designer can visit on Thursday at 4. Which is better?”",
            ],
            ordered: true,
          },
          { type: "p", text: "Send prices as a range with what changes it. A bare PDF price list usually ends the conversation." },
        ],
      },
      {
        id: "labels",
        label: "Labels",
        title: "Labels: see the queue at a glance",
        blocks: [
          {
            type: "table",
            caption: "WhatsApp labels for a small team",
            rowHeader: "Label",
            columns: ["Meaning", "Next action"],
            rows: [
              { label: "New", cells: ["No human reply yet", "Reply in 10 minutes in working hours"] },
              { label: "Talking", cells: ["Questions in progress", "Ask or answer today"] },
              { label: "Booked", cells: ["Visit or call agreed", "Remind the day before"] },
              { label: "Quoted", cells: ["Price sent", "Follow up after 2 days"] },
              { label: "Quiet", cells: ["No answer", "Two follow-ups, then close"] },
            ],
          },
        ],
      },
      {
        id: "timing-rules",
        label: "Timing rules",
        title: "Timing rules: know the 24-hour window",
        blocks: [
          {
            type: "p",
            text: "On the WhatsApp Business Platform you can write freely for 24 hours after the customer’s last message. After that you need an approved template. Meta also makes messages free for a period after someone arrives from a click-to-WhatsApp ad, provided you answer in the window. In other words, a slow team pays twice: in lost buyers and in message charges.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What should we do with messages at midnight?",
        a: "Send an honest automatic reply that says when a person will answer, and offer one question to get started. Then keep that promise in the morning.",
      },
      {
        q: "How many people can answer one number?",
        a: "The Business app supports a few linked devices. Larger teams usually need the platform version with a shared inbox.",
      },
    ],
    related: [
      {
        href: "/insights/whatsapp-lead-generation-funnels",
        anchor: "WhatsApp Lead Generation Funnels: Click-to-WhatsApp Ads That Turn Into Sales",
        note: "Building the ad and funnel.",
      },
      {
        href: "/insights/whatsapp-business-api-vs-app",
        anchor: "WhatsApp Business App or API: Which Do You Need?",
        note: "Choosing the app or the API.",
      },
      { href: "/services/automation-revenue-systems", anchor: "CRM and marketing automation", note: "Shared inboxes, routing and reminders." },
    ],
    sources: [
      {
        title: "Pricing on the WhatsApp Business Platform",
        publisher: "Meta for Developers",
        url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/",
      },
      {
        title: "Send messages: customer service windows and templates",
        publisher: "Meta for Developers",
        url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/messages/send-messages",
      },
    ],
    cta: {
      title: "Losing leads in WhatsApp?",
      body: "Show us ten recent chats with names removed. We will point to where buyers stop replying.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "meta-conversions-api-check",
    title: "How Do You Know Your Meta Conversions API Is Set Up Correctly?",
    metaTitle: "Is Your Meta Conversions API Working? How to Check",
    description: "Check your Meta Conversions API with one test order: matching event IDs, deduplication, customer details and purchase totals that agree with your store.",
    category: "Paid advertising",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Place one test order and follow it. Events Manager should show the purchase from both browser and server, treat them as one event, and carry the right value and currency. Then compare a week of purchases with your store. If Meta shows about twice your real orders, deduplication is broken.",
    ],
    sections: [
      {
        id: "the-common-fault",
        label: "The common fault",
        title: "The common fault: one sale counted twice",
        blocks: [
          {
            type: "p",
            text: "Most stores send each event twice on purpose: once from the browser through the pixel, and once from the server. Meta [removes the duplicate](https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events) when both copies share the same event name and event ID and arrive within 48 hours. If a theme, an app and Google Tag Manager all send their own version with different IDs, Meta cannot tell that they are the same sale.",
          },
        ],
      },
      {
        id: "ten-minute-check",
        label: "Ten-minute check",
        title: "Ten-minute check: follow a single order",
        blocks: [
          {
            type: "checklist",
            label: "Ten-minute check",
            items: [
              { text: "Open Test Events in Events Manager and place an order", detail: "Use a low-price item and cancel it later." },
              { text: "Look for one Purchase from the browser and one from the server", detail: "More than two means that another app is sending." },
              { text: "Compare the event ID on both", detail: "They must match exactly." },
              { text: "Check value and currency", detail: "PKR 4,500 must not arrive as USD 4,500." },
              { text: "Look at the customer details", detail: "Email, phone, city, click ID and browser ID all help matching." },
            ],
          },
        ],
      },
      {
        id: "weekly-match",
        label: "Weekly match",
        title: "Weekly match: compare with the truth",
        blocks: [
          {
            type: "table",
            caption: "Illustrative week",
            rowHeader: "Source",
            columns: ["Purchases", "What it means"],
            rows: [
              { label: "Store orders", cells: ["100", "The real number"] },
              { label: "Meta, all purchase events after deduplication", cells: ["96", "Healthy"] },
              { label: "Meta, all purchase events", cells: ["188", "Almost everything is counted twice"] },
              { label: "Meta, all purchase events", cells: ["61", "The server side is probably not sending"] },
            ],
          },
          { type: "p", text: "Compare events received, not the purchases credited to ads. Ads will always be credited with only part of your orders." },
        ],
      },
      {
        id: "cod-stores",
        label: "COD stores",
        title: "COD stores: placed is not delivered",
        blocks: [
          {
            type: "p",
            text: "In Pakistan a purchase event normally fires when a COD order is placed. If a quarter of orders are returned, Meta is learning from buyers who refused the parcel. Consider sending a separate event for confirmed or delivered orders, and test it as a custom conversion before you change your main goal.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Do I still need the pixel?",
        a: "Yes. The two work together. The browser event carries useful signals, and the server event covers what browsers block.",
      },
      {
        q: "What is a good event match quality score?",
        a: "Higher is better, but do not chase it by sending details that customers did not agree to share. Start with a correctly formatted email and phone.",
      },
    ],
    related: [
      {
        href: "/insights/cod-performance-marketing-delivered-order-roas",
        anchor: "Should a Pakistan COD Store Scale Ads on Placed or Delivered Orders?",
        note: "Judging ads on delivered orders.",
      },
      { href: "/services/meta-ads", anchor: "Meta Ads management", note: "Campaigns with tracking set up properly." },
      { href: "/industries/ecommerce", anchor: "E-commerce marketing", note: "E-commerce growth work." },
    ],
    sources: [
      {
        title: "Handling duplicate pixel and Conversions API events",
        publisher: "Meta for Developers",
        url: "https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events",
      },
      {
        title: "Conversions API best practices",
        publisher: "Meta for Developers",
        url: "https://developers.facebook.com/documentation/ads-commerce/conversions-api/best-practices",
      },
    ],
    cta: {
      title: "Do Meta’s purchases match your store?",
      body: "Bring last week’s totals from both. We will find the difference with you.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "meta-ads-account-ownership-agency",
    title: "Who Should Own the Meta Ad Account When You Hire an Agency?",
    metaTitle: "Who Should Own Your Meta Ad Account?",
    description: "Your business should own the ad account, Page, pixel and catalogue, and give the agency partner access. A setup list and what to do if they hold it now.",
    category: "Paid advertising",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "You should. Create the business portfolio, ad account, Page, pixel (dataset) and catalogue under your own company, pay Meta with your own card, and add the agency as a partner with the permissions it needs. If you part ways, you remove one partner. If the agency owns everything, you lose your history, audiences and tracking.",
    ],
    sections: [
      {
        id: "setup",
        label: "Setup",
        title: "Setup: who holds what",
        blocks: [
          {
            type: "table",
            caption: "Ownership of Meta assets",
            rowHeader: "Asset",
            columns: ["Owner", "Agency access"],
            rows: [
              { label: "Business portfolio", cells: ["Your company, with two administrators", "None needed"] },
              { label: "Facebook Page and Instagram", cells: ["Your company", "Partner access for ads and content"] },
              { label: "Ad account and payment card", cells: ["Your company", "Manage campaigns"] },
              { label: "Pixel or dataset", cells: ["Your company", "Use in ads"] },
              { label: "Ad files and copy", cells: ["As agreed in your contract", "Creates them"] },
            ],
          },
        ],
      },
      {
        id: "partner-not-person",
        label: "Partner, not person",
        title: "Partner, not person: add the agency the right way",
        blocks: [
          {
            type: "p",
            text: "Meta lets you [give a partner access](https://www.facebook.com/business/help/1717412048538897) to chosen assets using the agency’s business ID. Do this instead of sharing a password or adding a freelancer’s personal profile as an administrator. When staff change at the agency, they manage it on their side, and you can see and remove the whole partner at any time.",
          },
        ],
      },
      {
        id: "if-they-own-it-now",
        label: "If they own it now",
        title: "If they own it now: get out without breaking sales",
        blocks: [
          {
            type: "checklist",
            label: "If they own it now",
            items: [
              { text: "Ask for access before you give notice", detail: "Administrator on the Page is the priority." },
              { text: "Export results", detail: "Campaign, ad set and ad reports, with the creative files." },
              { text: "Build your own ad account and pixel beside the old one", detail: "Run both for a while so that new audiences can fill." },
              { text: "Move the Page last", detail: "Only after you have confirmed your own administrator access works." },
            ],
          },
          {
            type: "p",
            text: "Ad accounts generally cannot be handed over with a click once another business has created them, so plan for a new account rather than a transfer.",
          },
        ],
      },
      {
        id: "the-contract-line",
        label: "The contract line",
        title: "The contract line: one sentence to include",
        blocks: [
          {
            type: "callout",
            label: "Clause to discuss with your lawyer",
            text: [
              "“All advertising accounts, pages, pixels, audiences and campaign data are created in and remain the property of the client. The agency receives partner access for the term of this agreement.”",
            ],
          },
          { type: "p", text: "A refusal is informative. Some agencies have reasons, such as a credit line, but you should know what you are giving up." },
        ],
      },
    ],
    faqs: [
      {
        q: "The agency says its account has better results. Is that true?",
        a: "An established account has history, but your own will build one. The history you rent disappears on the day you leave.",
      },
      {
        q: "How many administrators should we have?",
        a: "At least two trusted people in your company, both with two-factor authentication switched on.",
      },
    ],
    related: [
      {
        href: "/insights/google-ads-agency-account-handover",
        anchor: "Changing Google Ads Agencies? What to Check Before You Unlink",
        note: "The same question for Google Ads.",
      },
      {
        href: "/insights/agency-contract-clauses-ownership",
        anchor: "Marketing Agency Contract: Clauses That Protect You",
        note: "Other clauses to agree.",
      },
      { href: "/services/meta-ads", anchor: "Meta Ads management", note: "Campaigns on Facebook and Instagram." },
    ],
    sources: [
      {
        title: "Give a partner access to business assets in your business portfolio",
        publisher: "Meta Business Help Center",
        url: "https://www.facebook.com/business/help/1717412048538897",
      },
    ],
    cta: {
      title: "Not sure who owns your account?",
      body: "We can check on a short call and explain the safest way to take control.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "meta-ads-cpl-rising-diagnosis",
    title: "Your Cost Per Lead Doubled: What Should You Check First?",
    metaTitle: "Meta Cost Per Lead Doubled? Check This First",
    description: "Diagnose a rising Meta cost per lead in order: tracking, impressions cost, clicks, page conversion and lead quality, so you fix the step that broke.",
    category: "Paid advertising",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Check tracking first, then work out which step changed: the price of being seen, the share who click, or the share who submit. Each has a different cure. Changing the audience when your form is broken, or making new ads when the season has made everything dearer, wastes another month.",
    ],
    sections: [
      {
        id: "first-hour",
        label: "First hour",
        title: "First hour: rule out a broken count",
        blocks: [
          {
            type: "p",
            text: "Submit your own form. Check that the lead arrives in the CRM and in Ads Manager. Ask your web person what changed on the site that week. A form that fails on iPhones looks exactly like a bad campaign.",
          },
        ],
      },
      {
        id: "find-the-step",
        label: "Find the step",
        title: "Compare a good fortnight with a bad one",
        blocks: [
          {
            type: "table",
            caption: "Illustrative diagnosis",
            rowHeader: "Measure",
            columns: ["Before", "After", "Change"],
            rows: [
              { label: "Cost per 1,000 views", cells: ["PKR 180", "PKR 190", "About the same"] },
              { label: "Click-through rate", cells: ["1.8%", "1.7%", "About the same"] },
              { label: "Cost per click", cells: ["PKR 10", "PKR 11", "About the same"] },
              { label: "Visitors who submit", cells: ["5.0%", "2.4%", "Halved"] },
              { label: "Cost per lead", cells: ["PKR 200", "PKR 458", "More than doubled"] },
            ],
          },
          {
            type: "p",
            text: "The ads are fine. Something happened between the click and the form: a slow page, a new required field, a changed price or an expired offer.",
          },
        ],
      },
      {
        id: "match-the-cure",
        label: "Match the cure",
        title: "Match the cure: what to do for each result",
        blocks: [
          {
            type: "list",
            items: [
              "**Cost of views is up.** Competition or season, such as Ramadan, Eid or big sale weeks. Widen the audience, or accept it if the leads still pay.",
              "**Click rate is down and people see the ad often.** Your ad is tired. Bring a new idea, not a new colour.",
              "**Page rate is down.** Fix the page. Leave the ads alone.",
              "**Everything looks the same but sales complain.** Cost per lead is the wrong measure. Look at quality.",
            ],
          },
        ],
      },
      {
        id: "hold-steady",
        label: "Hold steady",
        title: "Hold steady: avoid the panic reset",
        blocks: [
          {
            type: "p",
            text: "Large changes to budget, audience or goal push an ad set back into learning, and results wobble. Change one thing, wait several days and write down the date. If you must cut spend while you investigate, reduce the budget rather than rebuilding the campaign.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "How long should I wait before worrying?",
        a: "A bad day or two is normal. A full week above your limit, on a reasonable number of leads, deserves an hour of checking.",
      },
      { q: "Is a higher cost per lead always bad?", a: "No. If a stricter form doubles the cost and three times as many leads buy, you are better off." },
    ],
    related: [
      {
        href: "/tools/cost-per-qualified-lead-calculator",
        anchor: "Cost per qualified lead calculator",
        note: "See whether the dearer leads are better.",
      },
      {
        href: "/insights/meta-ads-creative-testing-budget",
        anchor: "Meta Ad Creative Testing: How Many, What Budget?",
        note: "Planning the next creative test.",
      },
      { href: "/services/meta-ads", anchor: "Meta Ads management", note: "Account reviews and management." },
    ],
    cta: {
      title: "Cost per lead climbing?",
      body: "Bring two date ranges. We will find the step that changed on the call.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "meta-ads-audience-overseas-pakistanis",
    title: "How Do Developers Reach Overseas Pakistanis With Meta Ads?",
    metaTitle: "Meta Ads for Overseas Pakistanis: Property Guide",
    description: "Reach overseas Pakistani property buyers by country, language and message, handle time zones and trust, and measure the leads who can really invest.",
    category: "Lead generation",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Run a separate campaign for each country group, such as the Gulf, the UK and North America, with the location set to people living there. Let the creative do the filtering: Urdu voice, the project name, the city and the payment plan. Then answer in their evening, because a reply at 11 am in Karachi reaches Toronto at 1 am.",
    ],
    sections: [
      {
        id: "targeting",
        label: "Targeting",
        title: "Targeting: start from place and message",
        blocks: [
          {
            type: "p",
            text: "Interest and expat options in Ads Manager change, so check what is available today rather than building on a list from an old course. A dependable base is the country, adult age range and languages, with an ad that only a Pakistani buyer would stop for. “Apna ghar Karachi mein, qist Dubai se” selects better than any interest.",
          },
          {
            type: "p",
            text: "Housing ads face extra targeting limits in some countries, including the United States and Canada. Declare the special category where it applies.",
          },
        ],
      },
      {
        id: "three-audiences",
        label: "Three audiences",
        title: "Three audiences: they worry about different things",
        blocks: [
          {
            type: "table",
            caption: "Overseas buyer groups",
            rowHeader: "Group",
            columns: ["Typical situation", "Lead with"],
            rows: [
              { label: "Gulf", cells: ["Expects to return; earns monthly", "Payment plan, possession date"] },
              { label: "UK and Europe", cells: ["Family in Pakistan; visits yearly", "Legal papers, who manages the property"] },
              { label: "North America", cells: ["Higher savings, less contact", "Developer record, resale and rental facts"] },
            ],
          },
        ],
      },
      {
        id: "trust",
        label: "Trust",
        title: "Trust: answer the fear in the ad",
        blocks: [
          {
            type: "p",
            text: "Many families know somebody who lost money on a plot. Show the approval documents and how to verify them with the authority, current site footage with a date, and the names of the people responsible. Promise nothing about returns. A video call from the actual site is a stronger offer than a brochure.",
          },
        ],
      },
      {
        id: "handling-leads",
        label: "Handling leads",
        title: "Handling leads: qualify across time zones",
        blocks: [
          {
            type: "checklist",
            label: "Handling leads",
            items: [
              { text: "Ask for country, budget range and purpose", detail: "Three taps on the form." },
              { text: "Offer call slots in their time", detail: "Evenings and weekends." },
              { text: "Use WhatsApp for first contact", detail: "Overseas numbers often ignore unknown calls." },
              { text: "Report by country", detail: "Cost per lead in the UAE and the UK should never be averaged together." },
            ],
          },
          {
            type: "p",
            text: "Our [Dubai real estate case study](/case-studies/dubai-real-estate-nigeria) shows the same principle with Nigerian investors: qualifying questions first, CRM delivery second.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Should ads be in Urdu or English?",
        a: "Test both. Urdu voice with English text on screen works for mixed audiences, and second-generation buyers may prefer English.",
      },
      {
        q: "Can we target people visiting Pakistan?",
        a: "Location settings focus on people living in or recently in a place. December and summer visits are better handled with a separate Pakistan campaign that offers site tours.",
      },
    ],
    related: [
      { href: "/industries/real-estate", anchor: "Real estate lead generation", note: "Property lead generation." },
      {
        href: "/insights/real-estate-lead-site-visit-rate",
        anchor: "Real Estate Leads to Site Visits: What to Measure",
        note: "Measuring leads through to visits.",
      },
      {
        href: "/insights/real-estate-email-marketing",
        anchor: "Real Estate Email Marketing: Following Up Buyers",
        note: "Staying in touch for a long decision.",
      },
    ],
    cta: {
      title: "Selling a project to overseas buyers?",
      body: "Bring the project, price range and target countries. We will outline the campaign and the follow-up.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "ugc-creator-ads-brief-pakistan",
    title: "How Do You Brief Creators for UGC Ads in Pakistan?",
    metaTitle: "How to Brief UGC Creators in Pakistan (Template)",
    description: "A one-page UGC brief for Pakistani brands: the buyer, one message, shots, claims to avoid, usage rights and payment, with a sample hook sheet to adapt.",
    category: "Creative production",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Give the creator one page: who the buyer is, the single point to make, three hooks to choose from, the shots you must have, what they may not say, and how you will use the video. Leave the wording to them. A script that sounds like the brand defeats the purpose of paying a creator.",
    ],
    sections: [
      {
        id: "the-one-page-brief",
        label: "The one-page brief",
        title: "The one-page brief: copy these headings",
        blocks: [
          {
            type: "table",
            caption: "UGC brief with example entries",
            rowHeader: "Heading",
            columns: ["Example"],
            rows: [
              { label: "Buyer", cells: ["Working mother in Lahore, buys skincare on Instagram, worried about fakes"] },
              { label: "One message", cells: ["It does not leave a white cast on wheatish skin"] },
              { label: "Must show", cells: ["Texture on the hand, applied in daylight, the seal being opened"] },
              { label: "Must not say", cells: ["“Cures”, “dermatologist approved”, any promise of days"] },
              { label: "Format", cells: ["Vertical, 20 to 35 seconds, clear voice, no copyrighted music"] },
              { label: "Deliver", cells: ["Edited video plus raw clips, three different openings"] },
              { label: "Use", cells: ["Paid ads on Meta and TikTok for 6 months, plus our website"] },
            ],
          },
        ],
      },
      {
        id: "hooks",
        label: "Hooks",
        title: "Hooks: ask for three openings, one body",
        blocks: [
          { type: "p", text: "The first three seconds decide the most, so buy several. For the example above:" },
          {
            type: "list",
            items: [
              "“Every sunscreen makes me look grey. So I tested this one in daylight.”",
              "“Yeh asli hai ya nakli? Check this before you order.”",
              "“My mother stole this. Here is why.”",
            ],
          },
          { type: "p", text: "One shoot day then gives you three ads to test." },
        ],
      },
      {
        id: "choosing-creators",
        label: "Choosing creators",
        title: "Choosing creators: ignore follower counts",
        blocks: [
          {
            type: "p",
            text: "You are buying a performance and a face, not an audience. Ask for two unedited clips. Listen for clear speech and a natural way of handling the product. A creator with 900 followers who sounds like your customer is better than one with 90,000 who sounds like an advertisement.",
          },
        ],
      },
      {
        id: "rights-and-money",
        label: "Rights and money",
        title: "Rights and money: agree in writing first",
        blocks: [
          {
            type: "p",
            text: "State where the video may run, for how long, whether you may edit it, and whether ads can run from the creator’s own account. Pay part in advance and the rest on approved delivery, with one round of changes included. If the product was free or paid for, disclosure rules may apply, so ask for a clear label.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "How many creators should we start with?",
        a: "Three to five, with the same brief. You will learn more from different people than from five videos by one person.",
      },
      {
        q: "What do UGC creators in Pakistan charge?",
        a: "Rates vary widely with experience, editing and usage rights. Ask for a price per finished video and a separate price for longer ad usage.",
      },
    ],
    related: [
      { href: "/studios", anchor: "Madvert Studios", note: "Creative direction and production." },
      {
        href: "/insights/creator-promo-code-commission-rules",
        anchor: "Which Promo-Code Orders Should Earn a Creator Commission?",
        note: "Paying creators by results.",
      },
      {
        href: "/insights/meta-ads-creative-testing-budget",
        anchor: "Meta Ad Creative Testing: How Many, What Budget?",
        note: "Testing the videos you receive.",
      },
    ],
    cta: {
      title: "Need ads that look like real customers?",
      body: "Tell us the product and the buyer. We will help shape the brief and the test.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "meta-ads-retargeting-small-audience",
    title: "Is Retargeting Worth It When Your Audience Is Small?",
    metaTitle: "Retargeting a Small Audience: Is It Worth It?",
    description: "Decide whether retargeting pays with a few hundred visitors a month. Work out the size, a sensible budget, what to show and how to add email follow-up.",
    category: "Paid advertising",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Yes, but with a tiny budget and low expectations. If 600 people visited your site last month, you can remind them for very little. What you cannot do is spend PKR 5,000 a day on them without showing the same ad twenty times. Treat retargeting as a reminder to people already interested, not as a source of new customers.",
    ],
    sections: [
      {
        id: "how-small-is-small",
        label: "How small is small?",
        title: "How small is small? Do the arithmetic",
        blocks: [
          {
            type: "table",
            caption: "Illustrative retargeting budget",
            rowHeader: "Step",
            columns: ["Figure"],
            rows: [
              { label: "Website visitors in 30 days", cells: ["600"] },
              { label: "Share Meta can match and reach", cells: ["About half, so 300"] },
              { label: "Useful number of views each per month", cells: ["8"] },
              { label: "Views to buy", cells: ["2,400"] },
              { label: "Cost per 1,000 views", cells: ["PKR 250"] },
              { label: "Budget needed", cells: ["PKR 600 a month"] },
            ],
          },
          {
            type: "p",
            text: "Double it to be safe and it is still small. If your agency proposes a third of the total budget for retargeting at this size, ask to see how often each person would see the ad.",
          },
        ],
      },
      {
        id: "make-the-pool-bigger",
        label: "Make the pool bigger",
        title: "Make the pool bigger: combine warm signals",
        blocks: [
          {
            type: "checklist",
            label: "Make the pool bigger",
            items: [
              { text: "Website visitors for a longer period", detail: "90 or 180 days for slow decisions such as property or solar." },
              { text: "People who engaged on Instagram or Facebook", detail: "Usually far more than your site visitors." },
              { text: "People who watched half of a video." },
              { text: "Leads who did not book", detail: "With permission, from your CRM." },
            ],
          },
          { type: "p", text: "Leave out existing customers and anyone who has already booked." },
        ],
      },
      {
        id: "what-to-show",
        label: "What to show",
        title: "What to show: answer the reason they left",
        blocks: [
          {
            type: "p",
            text: "Repeating the first ad rarely helps. Show what a hesitant buyer wants next: a finished project, a price guide, a customer’s answer to “was it worth it?”, or the person who will visit them. Change it every two or three weeks, because a small audience tires quickly.",
          },
        ],
      },
      {
        id: "beyond-ads",
        label: "Beyond ads",
        title: "Beyond ads: capture an address you own",
        blocks: [
          {
            type: "p",
            text: "Retargeting depends on a platform recognising the visitor, and many cannot be matched. Offer something useful in return for an email address, such as a checklist or cost guide, and you can follow up for months at almost no cost. For a small audience, that is often the better use of the effort.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What is the minimum audience size for retargeting?",
        a: "Meta needs enough matched people to deliver, and very small lists may not run at all. If yours will not spend, combine sources before increasing the budget.",
      },
      {
        q: "Why do retargeting results look so good?",
        a: "Because many of those people would have come back anyway. Judge the total number of leads, not only the ones retargeting claims.",
      },
    ],
    related: [
      {
        href: "/insights/email-marketing-for-service-businesses",
        anchor: "Email Marketing for Service Businesses: Why It Works",
        note: "Following up without paying per view.",
      },
      {
        href: "/insights/website-popup-lead-magnet-service-business",
        anchor: "Website Popup Ideas for Service Businesses",
        note: "Getting the email in the first place.",
      },
      { href: "/services/meta-ads", anchor: "Meta Ads management", note: "Full-funnel Meta campaigns." },
    ],
    cta: {
      title: "Visitors leaving without a word?",
      body: "Tell us your monthly visits. We will work out a sensible reminder budget and what to show.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "instagram-boost-vs-ads-manager",
    title: "Should You Boost Instagram Posts or Use Ads Manager?",
    metaTitle: "Boost Post or Ads Manager? A Simple Decision",
    description: "Boost a post when you want more people to see something that already works. Use Ads Manager when you need leads or sales. A quick guide with one real test.",
    category: "Paid advertising",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Boost when you want more local people to see a post that is already doing well, such as an event or an opening. Use Ads Manager when you need enquiries or sales, because it lets you optimise for those, exclude existing customers and see what each lead cost. If money must come back, do not boost.",
    ],
    sections: [
      {
        id: "side-by-side",
        label: "Side by side",
        title: "Side by side: what you give up for simplicity",
        blocks: [
          {
            type: "table",
            caption: "Boost or Ads Manager",
            rowHeader: "Point",
            columns: ["Boost button", "Ads Manager"],
            rows: [
              { label: "Time to start", cells: ["Two minutes", "An hour the first time"] },
              { label: "Best for", cells: ["Views, profile visits, messages", "Leads, sales, bookings"] },
              { label: "Audience control", cells: ["Basic", "Detailed, with exclusions"] },
              { label: "Testing", cells: ["Little", "Several ads and proper A/B tests"] },
              { label: "Reporting", cells: ["Reach and engagement", "Cost per result, by ad and audience"] },
            ],
          },
        ],
      },
      {
        id: "when-a-boost-is-right",
        label: "When a boost is right",
        title: "When a boost is right: three honest uses",
        blocks: [
          {
            type: "list",
            items: [
              "You are opening a branch on Saturday and want people within 5 km to know.",
              "A customer’s video is getting unusual attention and you want to extend it.",
              "You need your profile to look active to people who are checking you out.",
            ],
          },
          { type: "p", text: "Set a small amount and an end date. Do not judge it by likes afterwards. Ask how many people came or messaged." },
        ],
      },
      {
        id: "the-hidden-cost",
        label: "The hidden cost",
        title: "The hidden cost: you train it to find likers",
        blocks: [
          {
            type: "p",
            text: "Meta delivers to people likely to do what you asked for. Ask for engagement and you will meet people who like posts, who are not always people who buy kitchens. That is why a boosted post with 2,000 likes can bring no enquiries.",
          },
        ],
      },
      {
        id: "try-it-once",
        label: "Try it once",
        title: "Try it once: A fair test for PKR 10,000",
        blocks: [
          {
            type: "p",
            text: "Take your best post. Spend PKR 5,000 boosting it for messages. Spend PKR 5,000 on the same creative in Ads Manager with a leads or messages objective. Use the same area and week. Count the genuine enquiries from each. The result from your own business settles the argument better than any article.",
          },
        ],
      },
    ],
    faqs: [
      { q: "Does boosting posts help organic reach?", a: "Do not count on it. The extra views come from the money and generally stop with it." },
      {
        q: "Is Ads Manager difficult to learn?",
        a: "The basics take an afternoon. Start with one campaign, one audience and two ads. Complexity is optional.",
      },
    ],
    related: [
      { href: "/services/meta-ads", anchor: "Meta Ads management", note: "When you want it managed." },
      { href: "/insights/meta-ads-cost-pakistan", anchor: "How Much Do Meta Ads Cost in Pakistan?", note: "What Meta advertising costs here." },
      {
        href: "/insights/social-media-agency-scope-pakistan",
        anchor: "Social Media Agency in Pakistan: Monthly Scope",
        note: "What a social media retainer should cover.",
      },
    ],
    sources: [
      { title: "About A/B testing for Meta Ads", publisher: "Meta Business Help Center", url: "https://www.facebook.com/business/help/1738164643098669" },
    ],
    cta: {
      title: "Boosting every week with nothing to show?",
      body: "Bring your last five boosts. We will show you what the same money could test.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "cod-return-rate-reduction-checklist",
    title: "How Can a Pakistani COD Store Reduce Returns Before Shipping?",
    metaTitle: "Reduce COD Returns Before Shipping: A Checklist",
    description: "Cut cash on delivery returns before dispatch: sort refusals by cause, confirm risky orders, show honest delivery dates and measure the saving per order.",
    category: "Ecommerce",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Find out why parcels come back, then fix the biggest cause before dispatch. Most returns fall into four groups: the buyer changed their mind, could not be reached, had no cash that day, or received something different from the photo. Each has its own cure, and only the first two are helped by a confirmation call.",
    ],
    sections: [
      {
        id: "count-the-causes",
        label: "Count the causes",
        title: "Count the causes: fifty returns, one afternoon",
        blocks: [
          { type: "p", text: "Take your last 50 returned parcels and ask the courier status, your call log and, where possible, the customer." },
          {
            type: "table",
            caption: "Illustrative causes of 50 COD returns",
            rowHeader: "Cause",
            columns: ["Count", "Cure before shipping"],
            rows: [
              { label: "Not reachable", cells: ["18", "Check the number, confirm by WhatsApp"] },
              { label: "Changed mind or ordered twice", cells: ["13", "Confirm within an hour, merge duplicates"] },
              { label: "Delivery took too long", cells: ["11", "Show honest dates, dispatch the same day"] },
              { label: "Not as expected", cells: ["8", "Better photos, sizes and materials"] },
            ],
          },
          { type: "p", text: "In this case, a cheaper courier or a bigger discount would solve nothing." },
        ],
      },
      {
        id: "what-a-return-costs",
        label: "What a return costs",
        title: "What a return costs: put a number on it",
        blocks: [
          {
            type: "p",
            text: "Add the outward courier fee, the return fee, packing, staff time and stock that cannot be sold as new. If that is PKR 450 and you ship 1,000 orders with 25% returned, returns cost PKR 112,500 a month. Cutting the rate to 20% saves PKR 22,500, which tells you how much you can spend on fixing it.",
          },
        ],
      },
      {
        id: "before-dispatch",
        label: "Before dispatch",
        title: "Before dispatch: the checklist",
        blocks: [
          {
            type: "checklist",
            label: "Before dispatch",
            items: [
              { text: "Valid number and full address", detail: "Reject orders with nine digits or “near masjid” as the only address." },
              { text: "Confirm new customers and high values", detail: "Let proven repeat buyers go straight through." },
              { text: "Repeat the amount to pay", detail: "“Please keep PKR 3,250 ready on Thursday.”" },
              { text: "Match the item to the photo", detail: "Particularly colour and size." },
              { text: "Flag repeat refusers", detail: "Ask for part payment in advance." },
            ],
          },
        ],
      },
      {
        id: "watch-the-trade-off",
        label: "Watch the trade-off",
        title: "Fewer returns can also mean fewer sales",
        blocks: [
          {
            type: "p",
            text: "A strict confirmation step will drop some good customers who never pick up. Track delivered orders, not only the return percentage. If returns fall from 25% to 15% while delivered orders also fall, the filter is too tight.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What is a normal COD return rate in Pakistan?",
        a: "It varies by product, price and city, so published averages are of little use. Compare yourself with your own last three months, by city and product.",
      },
      {
        q: "Should I ask for advance payment?",
        a: "For high-value, customised or repeatedly refused orders, a part payment is reasonable. For first orders on a low-priced item it may cost more sales than it saves.",
      },
    ],
    related: [
      { href: "/insights/cod-order-confirmation-call-or-whatsapp", anchor: "Confirm COD Orders by Call or WhatsApp?", note: "Choosing how to confirm." },
      {
        href: "/insights/cod-performance-marketing-delivered-order-roas",
        anchor: "Should a Pakistan COD Store Scale Ads on Placed or Delivered Orders?",
        note: "Judging ads on delivered orders.",
      },
      { href: "/industries/ecommerce", anchor: "E-commerce marketing", note: "Growth work for online stores." },
    ],
    cta: {
      title: "Returns eating your margin?",
      body: "Bring one month of orders and courier statuses. We will help you find the largest cause.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "cod-order-confirmation-call-or-whatsapp",
    title: "Should a COD Store Confirm Orders by Call or WhatsApp?",
    metaTitle: "Confirm COD Orders by Call or WhatsApp?",
    description: "Use WhatsApp for most cash on delivery confirmations and calls for risky or costly orders. See the message, the timing and a simple test to compare both.",
    category: "Ecommerce",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Start with WhatsApp for every order and call only those who do not reply within a few hours, plus high-value or first-time orders. WhatsApp is cheaper, leaves a record and lets the buyer correct the address. A call is better at uncovering doubt. Using both for everybody wastes money and irritates good customers.",
    ],
    sections: [
      {
        id: "the-message",
        label: "The message",
        title: "The message: one tap to confirm",
        blocks: [
          {
            type: "callout",
            label: "WhatsApp confirmation",
            text: [
              "“Assalam o Alaikum Sana, thank you for your order: 1 x black handbag, PKR 3,250, cash on delivery to Gulshan-e-Iqbal, Block 5. Delivery is expected on Wednesday. Reply 1 to confirm, 2 to change the address, 3 to cancel.”",
            ],
          },
          { type: "p", text: "Offering “cancel” feels risky. In practice, you want that answer today rather than from the courier next week." },
        ],
      },
      {
        id: "who-gets-a-call",
        label: "Who gets a call",
        title: "Who gets a call: rules, not moods",
        blocks: [
          {
            type: "table",
            caption: "Confirmation route by order",
            rowHeader: "Order",
            columns: ["Route", "If there is no answer"],
            rows: [
              { label: "Repeat buyer, normal value", cells: ["WhatsApp only", "Ship"] },
              { label: "First order, normal value", cells: ["WhatsApp", "Call after 3 hours, then hold"] },
              { label: "High value", cells: ["Call", "Try twice, then ask for part payment"] },
              { label: "Past refusal", cells: ["Call and part payment", "Do not ship"] },
            ],
          },
        ],
      },
      {
        id: "on-the-call",
        label: "On the call",
        title: "On the call: listen for hesitation",
        blocks: [
          {
            type: "p",
            text: "Confirm the item, the amount and the day. Then ask, “Is there anything you would like to check before we send it?” A buyer who is unsure about size will say so here. Record one outcome: confirmed, changed, cancelled or no answer. Paying staff per confirmed order encourages them to push doubtful buyers, so pay on delivered ones if you use a bonus.",
          },
        ],
      },
      {
        id: "test-it",
        label: "Test it",
        title: "Test it: split two weeks of orders",
        blocks: [
          {
            type: "p",
            text: "Send orders with an even number to WhatsApp first and orders with an odd number to a call. After delivery, compare delivered orders and the total cost of confirming for each group, with the couriers’ final statuses. Your city mix and product will decide the winner.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Can confirmation be automated?",
        a: "Yes, through the WhatsApp Business Platform with an approved template. Keep a person ready to answer replies that are not a number.",
      },
      { q: "How soon should we confirm?", a: "Within an hour in working hours, while the buyer still remembers why they wanted it." },
    ],
    related: [
      {
        href: "/insights/cod-return-rate-reduction-checklist",
        anchor: "Reduce COD Returns Before Shipping: A Checklist",
        note: "The other causes of returns.",
      },
      { href: "/insights/whatsapp-business-api-vs-app", anchor: "WhatsApp Business App or API: Which Do You Need?", note: "What automation needs." },
      { href: "/services/automation-revenue-systems", anchor: "CRM and marketing automation", note: "Automated confirmations and follow-up." },
    ],
    sources: [
      {
        title: "Send messages: customer service windows and templates",
        publisher: "Meta for Developers",
        url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/messages/send-messages",
      },
    ],
    cta: {
      title: "Spending hours confirming orders?",
      body: "Tell us your daily order count. We will suggest which to automate and which to call.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "courier-settlement-reconciliation-cod",
    title: "How Do You Reconcile Courier Settlements Against COD Orders?",
    metaTitle: "Reconcile COD Courier Payments: Step by Step",
    description: "Match every COD parcel to a payment: one sheet, five statuses and a weekly routine that finds short payments, missing returns and wrong delivery charges.",
    category: "Ecommerce",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Match by tracking number, not by total. Put every parcel you sent in one sheet, add the courier’s delivery status, then add the amount paid for that tracking number. Anything delivered but unpaid, returned but not received, or charged at the wrong rate becomes a claim. Do this weekly, while the courier can still trace it.",
    ],
    sections: [
      {
        id: "the-sheet",
        label: "The sheet",
        title: "The sheet: one row for each parcel",
        blocks: [
          {
            type: "p",
            text: "Columns: order number, tracking number, dispatch date, city, weight, COD amount, courier status, status date, amount paid, charges deducted, settlement reference and difference. Export the first six from your store and the rest from the courier’s portal.",
          },
        ],
      },
      {
        id: "sort-into-five",
        label: "Sort into five",
        title: "Sort into five: each status has one action",
        blocks: [
          {
            type: "table",
            caption: "COD reconciliation statuses",
            rowHeader: "Status",
            columns: ["Meaning", "Action"],
            rows: [
              { label: "Delivered and paid in full", cells: ["Closed", "None"] },
              { label: "Delivered, not paid", cells: ["Courier owes you", "Claim after the agreed payment period"] },
              { label: "Delivered, short paid", cells: ["Wrong charge or amount", "Check weight and rate"] },
              { label: "Returned, not received", cells: ["Your stock is missing", "Ask for proof of return"] },
              { label: "In transit too long", cells: ["Possibly lost", "Open a ticket at the agreed limit"] },
            ],
          },
        ],
      },
      {
        id: "worked-example",
        label: "Worked example",
        title: "Worked example: where the money hides",
        blocks: [
          {
            type: "p",
            text: "Illustrative week: 200 parcels, 150 delivered at an average of PKR 2,800, so PKR 420,000 collected. Agreed delivery charges are PKR 220 each, or PKR 33,000. You should receive PKR 387,000 before return charges. The courier paid PKR 371,800. The gap of PKR 15,200 turns out to be five unpaid parcels worth PKR 14,000 and 12 parcels billed at a higher weight, PKR 100 extra each.",
          },
          { type: "p", text: "From the total alone, you would only know that something was missing. By tracking number, you know what to claim." },
        ],
      },
      {
        id: "routine",
        label: "Routine",
        title: "Routine: make it boring",
        blocks: [
          {
            type: "checklist",
            label: "Routine",
            items: [
              { text: "Same day every week", detail: "One named person, one hour." },
              { text: "Weigh before dispatch", detail: "Keep a photo for heavier parcels." },
              { text: "Scan returns when they arrive", detail: "A return is not received until it is on your shelf." },
              { text: "Send one claim list with tracking numbers", detail: "Follow it until it is closed." },
              { text: "Compare couriers quarterly", detail: "Include claims and days to pay, not only the rate." },
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "How often do couriers in Pakistan pay COD amounts?",
        a: "It depends on your agreement. Get the payment cycle in writing and treat anything beyond it as overdue.",
      },
      {
        q: "Do I need software for this?",
        a: "A spreadsheet is enough up to a few hundred parcels a week. Beyond that, a tool that reads the courier’s data saves time.",
      },
    ],
    related: [
      {
        href: "/insights/ecommerce-contribution-margin-ad-budget",
        anchor: "How Much Can Your Store Pay per Order in Ads?",
        note: "Use the true courier cost in your margin.",
      },
      {
        href: "/insights/cod-return-rate-reduction-checklist",
        anchor: "Reduce COD Returns Before Shipping: A Checklist",
        note: "Reducing the parcels that come back.",
      },
      { href: "/services/tech-product-development", anchor: "Custom software and dashboards", note: "Dashboards that match orders and payments." },
    ],
    cta: {
      title: "Not sure what your courier owes you?",
      body: "We can help set up the sheet or a dashboard that flags differences for you.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "ecommerce-contribution-margin-ad-budget",
    title: "How Much Can an Online Store Afford to Pay per Order?",
    metaTitle: "How Much Can Your Store Pay per Order in Ads?",
    description: "Work out the most your store can pay in ads per order from product cost, courier, returns and payment fees, with a cash on delivery example in rupees.",
    category: "Ecommerce",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Take the money left from an average order after product, packing, courier, returns and payment costs. That is your break-even ad cost per delivered order. Your target should be lower, so that something is left for rent, salaries and profit. For COD, divide by delivered orders, not placed ones.",
    ],
    sections: [
      {
        id: "the-calculation",
        label: "The calculation",
        title: "The calculation: one average order",
        blocks: [
          {
            type: "table",
            caption: "Illustrative COD order (PKR)",
            rowHeader: "Line",
            columns: ["Amount"],
            rows: [
              { label: "Selling price", cells: ["3,000"] },
              { label: "Product cost", cells: ["-1,200"] },
              { label: "Packing", cells: ["-80"] },
              { label: "Courier", cells: ["-230"] },
              { label: "Share of return costs", cells: ["-150"] },
              { label: "Left before ads", cells: ["1,340"] },
            ],
          },
          {
            type: "p",
            text: "Return cost here means the courier fees and damage on refused parcels, spread over the delivered ones. At PKR 1,340 per delivered order, ads take everything. If you want PKR 500 to remain, the limit is PKR 840.",
          },
        ],
      },
      {
        id: "placed-or-delivered",
        label: "Placed or delivered",
        title: "Placed or delivered: the step most stores miss",
        blocks: [
          {
            type: "p",
            text: "Ads Manager counts placed orders. If 75 of every 100 are delivered, a limit of PKR 840 per delivered order means PKR 630 per placed order. A store that aims for 840 in Ads Manager is really paying 1,120 for each delivery and wonders why the bank balance does not match the dashboard.",
          },
        ],
      },
      {
        id: "turn-it-into-roas",
        label: "Turn it into ROAS",
        title: "Turn it into ROAS: A figure for your media buyer",
        blocks: [
          {
            type: "p",
            text: "Break-even return on ad spend is the selling price divided by the money left before ads: 3,000 divided by 1,340, or 2.24. To keep PKR 500, you need 3,000 divided by 840, or about 3.6 on delivered revenue. Give your agency this figure along with the delivered rate, not a number copied from another store.",
          },
        ],
      },
      {
        id: "raise-the-limit",
        label: "Raise the limit",
        title: "Raise the limit: easier than cheaper ads",
        blocks: [
          {
            type: "list",
            items: [
              "A second item in the same parcel adds margin with almost no extra courier cost.",
              "A small price rise goes entirely to the money left.",
              "Fewer refused parcels help every order.",
              "A repeat purchase costs little to win, so you can accept less profit on the first if you have proof that people return.",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Should I include salaries and rent?",
        a: "Keep them out of the per-order figure and check them monthly: total money left after ads must cover them.",
      },
      {
        q: "Do I need this for every product?",
        a: "Do it for your top five and for anything with a very different price. One average hides products that lose money.",
      },
    ],
    related: [
      {
        href: "/insights/cod-performance-marketing-delivered-order-roas",
        anchor: "Should a Pakistan COD Store Scale Ads on Placed or Delivered Orders?",
        note: "Scaling on delivered orders.",
      },
      { href: "/industries/ecommerce", anchor: "E-commerce marketing", note: "Growth work for online stores." },
    ],
    cta: {
      title: "Know your number before you scale",
      body: "Bring your price, costs and return rate. We will work out your limit on the call.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "shopify-vs-custom-store-pakistan",
    title: "Shopify or a Custom Store for a Growing Pakistani Brand?",
    metaTitle: "Shopify or Custom Website for a Pakistani Brand?",
    description: "Compare Shopify and a custom store for Pakistan on cost, payments, courier links, control and upkeep, and see the few cases where custom is worth the money.",
    category: "Ecommerce",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Choose Shopify unless you can name something you must do that it cannot. It gives you a working checkout, security and a large choice of apps from the first week. A custom store makes sense for unusual pricing, configuration or operations, and only if you can pay a developer every month, not just at launch.",
    ],
    sections: [
      {
        id: "three-year-view",
        label: "Three-year view",
        title: "Three-year view: compare the whole cost",
        blocks: [
          {
            type: "table",
            caption: "Shopify and custom compared",
            rowHeader: "Point",
            columns: ["Shopify", "Custom build"],
            rows: [
              { label: "Start", cells: ["Days to weeks", "Months"] },
              { label: "Regular cost", cells: ["Plan, apps, theme changes", "Hosting, developer, security updates"] },
              { label: "Checkout", cells: ["Ready, limited changes on standard plans", "Anything, but you maintain it"] },
              { label: "If your developer leaves", cells: ["Many others know it", "A new person must learn your code"] },
              { label: "Ownership", cells: ["You rent the platform", "You own the code"] },
            ],
          },
          {
            type: "p",
            text: "Ask for a custom quote that includes 36 months of maintenance. A cheap build with no upkeep becomes an expensive one the first time the checkout breaks on a Friday night.",
          },
        ],
      },
      {
        id: "payments-in-pakistan",
        label: "Payments in Pakistan",
        title: "Payments in Pakistan: check this early",
        blocks: [
          {
            type: "p",
            text: "Pakistan is not on the list of [countries supported by Shopify Payments](https://help.shopify.com/en/manual/payments/shopify-payments/supported-countries), so card payments need a third-party provider. Cash on delivery works as a manual payment method. Shopify can charge an additional fee when you use an outside provider, so check the current terms for your plan and the gateway’s own rate before you compare costs.",
          },
        ],
      },
      {
        id: "good-reasons-for-custom",
        label: "Good reasons for custom",
        title: "Good reasons for custom, and one bad one",
        blocks: [
          {
            type: "list",
            items: [
              "Prices depend on measurements, artwork or approval, such as printing or uniforms.",
              "Dealers and consumers need different prices, credit and stock from one system.",
              "The store is a small part of a larger operation you already run on your own software.",
            ],
          },
          { type: "p", text: "“We want it to look unique” is not on the list. A good designer can make a Shopify store look like yours." },
        ],
      },
      {
        id: "if-you-are-unsure",
        label: "If you are unsure",
        title: "If you are unsure: prove demand, then invest",
        blocks: [
          {
            type: "p",
            text: "Launch on Shopify with your best 20 products. Keep a note of every time the platform blocks a sale or costs staff time. After six months, that list is either short, which settles it, or it is the specification for a custom build.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is WooCommerce a good middle option?",
        a: "It can be. You get more control at lower fees, but you are responsible for hosting, updates and security. It suits brands with a reliable WordPress person.",
      },
      {
        q: "Will I lose my Google rankings if I move?",
        a: "Not if every old URL redirects to its match and important content is kept. Plan that before the build begins.",
      },
    ],
    related: [
      { href: "/services/web-development", anchor: "Web development", note: "Shopify and custom builds." },
      {
        href: "/insights/website-migration-seo-sign-off",
        anchor: "What should your SEO agency sign off before a website migration?",
        note: "Protecting search traffic in a move.",
      },
      {
        href: "/insights/guest-checkout-redesign-pilot",
        anchor: "Should You Pay for a Guest Checkout Redesign?",
        note: "When a checkout change is worth it.",
      },
    ],
    sources: [
      {
        title: "Supported countries for Shopify Payments",
        publisher: "Shopify Help Center",
        url: "https://help.shopify.com/en/manual/payments/shopify-payments/supported-countries",
      },
    ],
    cta: {
      title: "Choosing a platform?",
      body: "Tell us how you price, ship and take payments. We will recommend the simplest option that works.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "ecommerce-agency-retainer-scope",
    title: "What Should an E-commerce Marketing Agency Retainer Include?",
    metaTitle: "E-commerce Agency Retainer: What to Include",
    description: "Check an e-commerce agency retainer for media buying, creative, landing pages, email and reporting. See what is often missing and how to divide the work.",
    category: "Ecommerce",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "It should name what is delivered each month in five areas: ads, creative, store improvements, email or WhatsApp, and reporting on delivered profit. Most retainers cover only the first. That is fine if somebody else owns the rest. It fails when the agency says the website is the problem and nobody is responsible for the website.",
    ],
    sections: [
      {
        id: "who-does-what",
        label: "Who does what",
        title: "Who does what: fill in every row",
        blocks: [
          {
            type: "table",
            caption: "E-commerce responsibilities",
            rowHeader: "Area",
            columns: ["Monthly output to name", "Often forgotten"],
            rows: [
              { label: "Media buying", cells: ["Campaigns, tests, budget changes", "Google as well as Meta"] },
              { label: "Creative", cells: ["Number of new ideas and versions", "Raw files belong to you"] },
              { label: "Store", cells: ["Pages improved or tests run", "Who actually makes the change"] },
              { label: "Retention", cells: ["Emails or messages, flows maintained", "Unsubscribes and consent"] },
              { label: "Reporting", cells: ["Delivered orders, profit, new customers", "Returns and courier costs"] },
            ],
          },
          { type: "p", text: "Put a name in each row: agency, your team or nobody. The “nobody” rows are where the money leaks." },
        ],
      },
      {
        id: "signs-of-a-weak-scope",
        label: "Signs of a weak scope",
        title: "Signs of a weak scope: read the verbs",
        blocks: [
          {
            type: "p",
            text: "“Manage”, “optimise” and “support” cannot be checked. “Launch four new ad ideas”, “send six campaigns” and “publish two improved product pages” can. If the agency resists numbers because each month is different, agree a pool of hours and a list of priorities instead.",
          },
        ],
      },
      {
        id: "size-it",
        label: "Size it",
        title: "Do not buy a big team for a small store",
        blocks: [
          {
            type: "p",
            text: "A store with 150 orders a month rarely needs all five areas from an agency. It needs clear product pages, two or three good ads and automatic emails for abandoned carts and first purchases. Those are mostly one-time jobs. Add monthly work when the orders justify it.",
          },
        ],
      },
      {
        id: "the-first-60-days",
        label: "The first 60 days",
        title: "The first 60 days: order matters",
        blocks: [
          {
            type: "list",
            items: [
              "Check that the tracking matches the store.",
              "Work out the profit left per delivered order.",
              "Fix the top three product pages.",
              "Set up cart, welcome and post-purchase messages.",
              "Then raise the ad budget.",
            ],
            ordered: true,
          },
          { type: "p", text: "An agency that starts with step five will spend your money discovering the problems in steps one to four." },
        ],
      },
    ],
    faqs: [
      {
        q: "Should an agency be paid on sales?",
        a: "It can work if it is based on delivered orders and separates new from repeat customers. Otherwise you may pay commission on people who would have bought anyway.",
      },
      { q: "How long should the contract be?", a: "Three months is a fair first term, with a 30-day notice period afterwards." },
    ],
    related: [
      { href: "/industries/ecommerce", anchor: "E-commerce marketing", note: "How we work with online stores." },
      {
        href: "/insights/performance-agency-new-customer-commission",
        anchor: "Should Your Performance Agency Earn Commission on Repeat Orders?",
        note: "Commission terms.",
      },
      { href: "/case-studies/earthly-elementals", anchor: "Earthly Elementals case study", note: "A Pakistani store’s published results." },
    ],
    cta: {
      title: "Have a proposal in front of you?",
      body: "We will go through the five rows with you and mark what is missing.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "product-launch-ad-plan-first-30-days",
    title: "How Should You Launch a New Product With Ads in the First 30 Days?",
    metaTitle: "New Product Launch: A 30-Day Ad Plan",
    description: "Plan a 30-day product launch: test the message in week one, prove the page in week two, scale in week three and decide with set limits in week four.",
    category: "Ecommerce",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Use the month to answer four questions in order: do people care, will they buy, can you repeat it at a profit, and should you continue? Spend lightly until each is answered. Most failed launches put the whole budget behind the first idea, before anybody outside the company has seen it.",
    ],
    sections: [
      {
        id: "before-day-one",
        label: "Before day one",
        title: "Before day one: get these ready",
        blocks: [
          {
            type: "checklist",
            label: "Before day one",
            items: [
              { text: "Stock you can afford to be stuck with", detail: "100 to 200 pieces, not a container." },
              { text: "A page with real photos, price, delivery and returns." },
              { text: "Break-even ad cost per delivered order." },
              { text: "A test order placed, tracked and delivered." },
              { text: "Three different reasons to buy, each with its own video or image." },
            ],
          },
        ],
      },
      {
        id: "week-by-week",
        label: "Week by week",
        title: "Week by week: one question at a time",
        blocks: [
          {
            type: "table",
            caption: "A 30-day launch plan",
            rowHeader: "Days",
            columns: ["Question", "What you do", "Move on when"],
            rows: [
              { label: "1 to 7", cells: ["Do people care?", "Three messages, small equal budgets", "One clearly gets cheaper product-page visits"] },
              { label: "8 to 14", cells: ["Will they buy?", "Winning message, fix the page daily", "Orders arrive below twice your limit"] },
              { label: "15 to 23", cells: ["Can we repeat it?", "Raise spend in steps, add a second creative", "Three days in a row within your limit"] },
              { label: "24 to 30", cells: ["Should we continue?", "Check deliveries, returns, reviews", "Profit per delivered order is known"] },
            ],
          },
        ],
      },
      {
        id: "talk-to-the-first-20-buyers",
        label: "Talk to the first 20 buyers",
        title: "The cheapest research you will ever get",
        blocks: [
          {
            type: "p",
            text: "Call them after delivery. Ask what nearly stopped them, what they expected and how they would describe it to a friend. The words they use usually beat your own headline. If several say “smaller than I thought”, fix the photo before spending more.",
          },
        ],
      },
      {
        id: "stopping-rules",
        label: "Stopping rules",
        title: "Decide before you are attached to it",
        blocks: [
          {
            type: "p",
            text: "Illustrative limits: stop if PKR 40,000 brings no order, or if the cost per delivered order is still above twice your limit on day 14. Slow down if returns are over 30%. Write the rules before launch, because on day 14 you will want to give it one more week.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "How much should I budget for a launch?",
        a: "Enough for about 30 to 50 orders at your expected cost. If that is too much, test the message with a pre-order or a waiting list.",
      },
      {
        q: "Should I launch with a discount?",
        a: "Offer something that you can withdraw, such as free delivery for the first 100 orders. A launch price that never ends becomes your price.",
      },
    ],
    related: [
      {
        href: "/insights/ecommerce-contribution-margin-ad-budget",
        anchor: "How Much Can Your Store Pay per Order in Ads?",
        note: "Finding your break-even limit.",
      },
      {
        href: "/insights/meta-ads-creative-testing-budget",
        anchor: "Meta Ad Creative Testing: How Many, What Budget?",
        note: "Planning the message test.",
      },
      { href: "/industries/ecommerce", anchor: "E-commerce marketing", note: "Launch support for brands." },
    ],
    cta: {
      title: "Launching something soon?",
      body: "Bring the product, cost and stock level. We will help plan the first two weeks.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "ecommerce-email-whatsapp-repeat-orders",
    title: "How Can a Store Win Repeat Orders With Email and WhatsApp?",
    metaTitle: "Repeat Orders With Email and WhatsApp: A Plan",
    description: "Set up five automatic messages that bring customers back: welcome, cart, delivery, reorder and win-back, with the right channel and timing for each one.",
    category: "Ecommerce",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Set up five automatic messages before sending any newsletter: welcome, abandoned cart, after delivery, reorder time and win-back. Use WhatsApp for things that are urgent or about an order, and email for longer content and offers. The reorder message usually matters most, and its timing comes from your own sales data.",
    ],
    sections: [
      {
        id: "five-messages",
        label: "Five messages",
        title: "Five messages: what to send and when",
        blocks: [
          {
            type: "table",
            caption: "Repeat-order messages for a store",
            rowHeader: "Message",
            columns: ["When", "Channel", "Purpose"],
            rows: [
              { label: "Welcome", cells: ["At sign-up", "Email", "Who you are and the best place to start"] },
              {
                label: "Abandoned cart",
                cells: ["1 hour, then 1 day", "WhatsApp with permission, then email", "Answer the doubt; do not begin with a discount"],
              },
              { label: "After delivery", cells: ["3 days", "WhatsApp", "Is everything all right? How to use it"] },
              { label: "Reorder", cells: ["Just before they run out", "WhatsApp or email", "One tap to buy again"] },
              { label: "Win-back", cells: ["Twice the usual gap", "Email", "What is new, then an offer"] },
            ],
          },
        ],
      },
      {
        id: "find-the-reorder-day",
        label: "Find the reorder day",
        title: "Find the reorder day: your data already knows",
        blocks: [
          {
            type: "p",
            text: "List customers who bought twice and count the days between orders. If the middle value for a 200 ml hair oil is 47 days, send the reminder on day 42. A monthly message to everyone will be early for some, late for others and annoying to both.",
          },
        ],
      },
      {
        id: "permission",
        label: "Permission",
        title: "Permission: being welcome is the whole advantage",
        blocks: [
          {
            type: "checklist",
            label: "Permission",
            items: [
              { text: "Ask clearly at checkout", detail: "Separate order updates from offers." },
              { text: "Make leaving easy", detail: "One click in email; “reply STOP” on WhatsApp." },
              { text: "Limit the total", detail: "Two promotional messages a week is plenty for most stores." },
              { text: "Authenticate your email domain", detail: "Gmail and others expect SPF, DKIM and DMARC from regular senders." },
            ],
          },
        ],
      },
      {
        id: "measure-the-right-thing",
        label: "Measure the right thing",
        title: "Measure the right thing: repeat rate, not opens",
        blocks: [
          {
            type: "p",
            text: "Record the share of first-time buyers who order again within 90 days. Leave a random 10% of customers out of the reorder message for two months. If the rest reorder more often, the message is earning its place. Without that group you will give the message credit for people who were coming back anyway.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is email marketing worthwhile in Pakistan, where everyone uses WhatsApp?",
        a: "Yes, for content, offers and reaching people without paying per message. WhatsApp gets attention quickly but wears out quickly too.",
      },
      {
        q: "How big should my list be before I start?",
        a: "Automatic messages are worth having from the first 50 orders, because they work for every new customer.",
      },
    ],
    related: [
      { href: "/services/automation-revenue-systems", anchor: "CRM and marketing automation", note: "Email and WhatsApp flows." },
      {
        href: "/insights/email-marketing-for-service-businesses",
        anchor: "Email Marketing for Service Businesses: Why It Works",
        note: "The service-business version.",
      },
      { href: "/industries/ecommerce", anchor: "E-commerce marketing", note: "Growth work for stores." },
    ],
    sources: [
      { title: "Email sender guidelines", publisher: "Gmail Help", url: "https://support.google.com/mail/answer/81126" },
      {
        title: "Send messages: customer service windows and templates",
        publisher: "Meta for Developers",
        url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/messages/send-messages",
      },
    ],
    cta: {
      title: "Customers buying once and disappearing?",
      body: "Export your orders. We will find your reorder day and plan the first message.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "prepaid-vs-cod-incentive-test",
    title: "Should Your Store Offer a Discount for Prepaid Orders?",
    metaTitle: "Prepaid Discount or COD? How to Test It",
    description: "Work out the largest prepaid discount your store can afford from saved COD costs, then test it without giving money to buyers who already pay online.",
    category: "Ecommerce",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Offer one only if it is smaller than what a cash on delivery order costs you in fees, refusals and slow payment. For many stores that is a modest amount, so a 10% discount can lose money. Work out the saving per order, start with about half of it, and test whether buyers actually switch.",
    ],
    sections: [
      {
        id: "the-saving",
        label: "The saving",
        title: "The saving: what a COD order really costs",
        blocks: [
          {
            type: "table",
            caption: "Illustrative cost per placed order (PKR)",
            rowHeader: "Cost",
            columns: ["COD", "Prepaid"],
            rows: [
              { label: "COD handling charge", cells: ["50", "0"] },
              { label: "Confirming the order", cells: ["30", "5"] },
              { label: "Expected cost of refusals", cells: ["110", "15"] },
              { label: "Gateway fee", cells: ["0", "75"] },
              { label: "Total", cells: ["190", "95"] },
            ],
          },
          {
            type: "p",
            text: "The saving is PKR 95 per order. On a PKR 3,000 basket, a 10% discount costs PKR 300. Free delivery worth PKR 200 also costs more than you save. A small gift costing PKR 60 does not.",
          },
        ],
      },
      {
        id: "who-takes-it",
        label: "Who takes it",
        title: "Who takes it: the hidden giveaway",
        blocks: [
          {
            type: "p",
            text: "Some customers already pay by card or wallet. They will take the discount and nothing changes for you. If 12% already prepay and the offer raises it to 18%, you are rewarding 18 people in every hundred to change the behaviour of six. Include that in the sum.",
          },
        ],
      },
      {
        id: "other-reasons-to-prepay",
        label: "Other reasons to prepay",
        title: "Other reasons to prepay: remove the fear first",
        blocks: [
          {
            type: "checklist",
            label: "Other reasons to prepay",
            items: [
              { text: "Priority dispatch", detail: "“Paid orders leave today.”" },
              { text: "Easy refunds", detail: "State the number of days and keep to it." },
              { text: "Familiar methods", detail: "Bank transfer, cards and the wallets your customers use." },
              { text: "Proof", detail: "Reviews from people who paid in advance." },
            ],
          },
          { type: "p", text: "Buyers choose COD mostly because they do not trust an unknown store with their money. A discount does not fix that." },
        ],
      },
      {
        id: "the-test",
        label: "The test",
        title: "The test: four weeks, simple rules",
        blocks: [
          {
            type: "p",
            text: "Alternate the offer week by week: on, off, on, off. Avoid sale periods. Compare profit per placed order, not only the prepaid share. Keep it if profit rises. If only the share rises, you bought a nicer percentage.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Should I remove COD altogether?",
        a: "For most Pakistani stores that would cost a large part of sales. Limit it for customised goods, very high values and people who have refused before.",
      },
      {
        q: "Can I add a fee for COD instead?",
        a: "You can test it, shown clearly before checkout. Some buyers accept it; others leave. Measure delivered profit.",
      },
    ],
    related: [
      {
        href: "/insights/cod-return-rate-reduction-checklist",
        anchor: "Reduce COD Returns Before Shipping: A Checklist",
        note: "Reducing refusals directly.",
      },
      {
        href: "/insights/ecommerce-contribution-margin-ad-budget",
        anchor: "How Much Can Your Store Pay per Order in Ads?",
        note: "Where the saving shows up.",
      },
      { href: "/industries/ecommerce", anchor: "E-commerce marketing", note: "Growth work for stores." },
    ],
    cta: {
      title: "Want more prepaid orders?",
      body: "Bring your COD and prepaid counts. We will calculate the largest offer you can afford.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "lead-response-time-own-data",
    title: "How Fast Should You Reply to Leads? Use Your Own Data",
    metaTitle: "How Fast Should You Reply to Leads?",
    description: "Find your real lead response target from 100 past leads: group them by reply time, compare booking rates and set a standard your team can keep every day.",
    category: "Sales & CRM",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Fast enough that waiting longer would cost you bookings, and you can find that point in your own records. Take the last 100 leads, note how long each waited for a real reply, group them and compare how many booked. For many services minutes matter, but your own table is what will persuade your team.",
    ],
    sections: [
      {
        id: "build-the-table",
        label: "Build the table",
        title: "Build the table: one hour with your last 100 leads",
        blocks: [
          {
            type: "table",
            caption: "Illustrative results by reply time",
            rowHeader: "First human reply",
            columns: ["Leads", "Booked", "Booking rate"],
            rows: [
              { label: "Under 10 minutes", cells: ["22", "9", "41%"] },
              { label: "10 to 60 minutes", cells: ["28", "8", "29%"] },
              { label: "1 to 4 hours", cells: ["24", "4", "17%"] },
              { label: "Same day, later", cells: ["14", "2", "14%"] },
              { label: "Next day or never", cells: ["12", "0", "0%"] },
            ],
          },
          {
            type: "p",
            text: "In this example, half of all leads waited over an hour and produced six bookings. Had they booked at the 29% rate, there would have been about eight more, from leads already paid for.",
          },
        ],
      },
      {
        id: "read-it-with-care",
        label: "Read it with care",
        title: "Quick replies are not the only difference",
        blocks: [
          {
            type: "p",
            text: "Staff often answer the most promising leads first, which makes speed look better than it is. Check whether slow leads were also the weaker ones, or arrived at night. To be surer, answer every lead within 15 minutes for two weeks and compare the overall booking rate with the previous two.",
          },
        ],
      },
      {
        id: "count-properly",
        label: "Count properly",
        title: "Count properly: what is a reply?",
        blocks: [
          {
            type: "p",
            text: "An automatic “Thanks for contacting us” does not count. The clock stops when a person asks or answers something about this customer’s need. Measure from the time the lead was submitted, not from when somebody opened it, and show the slowest tenth as well as the average. That is where the lost sales are.",
          },
        ],
      },
      {
        id: "set-the-standard",
        label: "Set the standard",
        title: "Set the standard: one that survives a busy Tuesday",
        blocks: [
          {
            type: "checklist",
            label: "Set the standard",
            items: [
              { text: "Working hours", detail: "For example, a human reply within 15 minutes." },
              { text: "Evenings", detail: "An honest automatic message with the time you will call." },
              { text: "Backup", detail: "Unanswered after 20 minutes goes to a second person." },
              { text: "Weekly review", detail: "The five slowest replies and why." },
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need software to measure this?",
        a: "Not to begin. Form emails and call logs have the times. A CRM makes it automatic, which matters once you handle more than a few leads a day.",
      },
      {
        q: "Is WhatsApp faster than calling?",
        a: "To send, yes. What counts is which one gets an answer from your buyers. Try a message straight away and a call soon after.",
      },
    ],
    related: [
      {
        href: "/insights/how-to-automate-lead-follow-up",
        anchor: "How to Automate Lead Follow-Up and Reduce Response Time",
        note: "Setting up the system.",
      },
      { href: "/insights/missed-call-audit-before-lead-spend", anchor: "Missed-call audit", note: "The phone version of this check." },
      { href: "/services/automation-revenue-systems", anchor: "CRM and marketing automation", note: "CRM, alerts and routing." },
    ],
    cta: {
      title: "How many leads are waiting right now?",
      body: "Bring your last 100. We will build the table with you and set a realistic standard.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "crm-pipeline-stages-service-business",
    title: "Which CRM Pipeline Stages Does a Service Business Need?",
    metaTitle: "CRM Pipeline Stages for a Service Business",
    description: "Six CRM stages suit most service businesses. Each needs a fact that moves a deal in, one next action and a time limit, or the pipeline fills with old names.",
    category: "Sales & CRM",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Six are enough for most: New, Contacted, Qualified, Visit or call booked, Quote sent, and Won or Lost. A deal moves because something happened that you could prove, not because a salesperson feels hopeful. If two stages lead to the same next action, merge them.",
    ],
    sections: [
      {
        id: "six-stages",
        label: "Six stages",
        title: "Six stages, with the rule for each",
        blocks: [
          {
            type: "table",
            caption: "Service business pipeline",
            rowHeader: "Stage",
            columns: ["It enters when", "Next action", "Limit"],
            rows: [
              { label: "New", cells: ["An enquiry arrives", "Reply", "1 working hour"] },
              { label: "Contacted", cells: ["A two-way conversation has started", "Ask the qualifying questions", "2 days"] },
              { label: "Qualified", cells: ["Need, area, budget range and timing fit", "Book a visit or call", "3 days"] },
              { label: "Booked", cells: ["A date is agreed", "Remind, then attend", "The date"] },
              { label: "Quote sent", cells: ["The customer has the price", "Follow up", "2, 5 and 10 days"] },
              { label: "Won or Lost", cells: ["Deposit paid, or a reason recorded", "Deliver, or nurture", "None"] },
            ],
          },
          { type: "p", text: "The limits are a starting point. A kitchen company and a law firm will set different ones." },
        ],
      },
      {
        id: "lost-is-data",
        label: "Lost is data",
        title: "Lost is data: make the reason compulsory",
        blocks: [
          {
            type: "p",
            text: "Offer a short list: price, timing, chose someone else, wrong service, stopped replying. After 40 lost deals you will see a pattern. If “stopped replying” leads, your follow-up is the problem. If “wrong service” leads, it is your advertising.",
          },
        ],
      },
      {
        id: "what-not-to-add",
        label: "What not to add",
        title: "What not to add: every stage has a cost",
        blocks: [
          {
            type: "p",
            text: "“Interested”, “Very interested” and “Hot” are opinions, so use a score or a tag for those. “Follow-up 1”, “Follow-up 2” and “Follow-up 3” are tasks inside a stage. A pipeline with 14 columns looks thorough and gets updated by nobody.",
          },
        ],
      },
      {
        id: "keep-it-honest",
        label: "Keep it honest",
        title: "Keep it honest: ten minutes on Monday",
        blocks: [
          {
            type: "checklist",
            label: "Keep it honest",
            items: [
              { text: "Open every deal past its limit", detail: "Act, close or explain." },
              { text: "Check deals without a next task", detail: "There should be none." },
              { text: "Compare the stage counts with last week", detail: "Where are things stuck?" },
              { text: "Move “maybe later” out", detail: "Put them on an email list and a reminder, not in the pipeline." },
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Should different services have different pipelines?",
        a: "Only when the steps truly differ, such as a repair job and a yearly contract. Otherwise use one pipeline with a service field.",
      },
      { q: "Which CRM should we use?", a: "The one your sales team will open every day. The stages matter more than the software." },
    ],
    related: [
      {
        href: "/insights/gohighlevel-vs-hubspot-lead-generation",
        anchor: "GoHighLevel vs HubSpot for Lead Generation",
        note: "Comparing two common choices.",
      },
      { href: "/insights/lead-scoring-simple-model", anchor: "Simple Lead Scoring You Can Run in a Spreadsheet", note: "Ranking leads inside a stage." },
      { href: "/services/automation-revenue-systems", anchor: "CRM and marketing automation", note: "CRM setup and training." },
    ],
    cta: {
      title: "Is your pipeline full of old names?",
      body: "Show us your stages. We will suggest what to merge, remove and automate.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "whatsapp-business-api-vs-app",
    title: "WhatsApp Business App or API: Which Does Your Sales Team Need?",
    metaTitle: "WhatsApp Business App or API: Which Do You Need?",
    description: "Stay on the free WhatsApp Business app until volume, staff or CRM needs outgrow it. Compare cost, limits and automation, with the 2026 pricing change.",
    category: "Sales & CRM",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Use the free app while one or two people can answer everything. Move to the platform, often called the API, when several people need one number, when messages must appear in your CRM, or when you want automatic reminders at scale. The API costs money for messages and software, so move for a reason, not for the name.",
    ],
    sections: [
      {
        id: "compare",
        label: "Compare",
        title: "Compare: what changes when you move",
        blocks: [
          {
            type: "table",
            caption: "WhatsApp Business app and API compared",
            rowHeader: "Point",
            columns: ["Business app", "API (Business Platform)"],
            rows: [
              { label: "Cost", cells: ["Free", "Message charges, plus software in most cases"] },
              { label: "Team", cells: ["A few linked devices", "Many staff with a shared inbox"] },
              { label: "CRM connection", cells: ["Manual", "Automatic"] },
              { label: "Bulk messages", cells: ["Small broadcast lists", "Approved templates to people who opted in"] },
              { label: "Automation", cells: ["Greeting, away and quick replies", "Reminders, routing, chat flows"] },
              { label: "Setup", cells: ["Minutes", "Business details, number and a provider"] },
            ],
          },
        ],
      },
      {
        id: "cost-in-2026",
        label: "Cost in 2026",
        title: "Cost in 2026: the free chat rule changed",
        blocks: [
          {
            type: "p",
            text: "Under Meta’s [current pricing](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/), since October 2026 replies inside the 24-hour window are free only up to a monthly allowance of 1,000 service messages per business number. After that they are charged. Marketing and other templates are charged by country. Chats that start from a click-to-WhatsApp ad have a free period if you reply in time. Older guides that say every reply is free are out of date.",
          },
        ],
      },
      {
        id: "four-signs",
        label: "Four signs",
        title: "Four signs: it is time to move",
        blocks: [
          {
            type: "list",
            items: [
              "Two people reply to the same customer with different prices.",
              "Nobody knows which chats were never answered.",
              "Staff copy names from WhatsApp into the CRM by hand.",
              "A salesperson leaves and the conversations leave too.",
            ],
          },
          { type: "p", text: "If only the last is true, a company phone and a company number may be enough." },
        ],
      },
      {
        id: "moving-safely",
        label: "Moving safely",
        title: "Moving safely: protect the number customers know",
        blocks: [
          {
            type: "p",
            text: "Ask the provider whether your existing number can stay on the app as well, what happens to old chats, who owns the account, and whether you can leave with the number. Avoid unofficial tools that connect by scanning a QR code to send bulk messages. They break WhatsApp’s rules and can cost you the number.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Can I send offers to my whole customer list?",
        a: "Only to people who agreed to receive them. Reports and blocks lower your quality rating and can limit how many messages you may send.",
      },
      {
        q: "Do I need a chatbot with the API?",
        a: "No. Many teams use only the shared inbox and two automatic reminders, and that is often the best part.",
      },
    ],
    related: [
      { href: "/insights/click-to-whatsapp-ads-follow-up", anchor: "Click-to-WhatsApp Ads: How to Handle the Chats", note: "Handling chats from ads." },
      { href: "/insights/attribution-whatsapp-leads", anchor: "Track Where Your WhatsApp Leads Come From", note: "Knowing where chats came from." },
      { href: "/services/automation-revenue-systems", anchor: "CRM and marketing automation", note: "WhatsApp and CRM setup." },
    ],
    sources: [
      {
        title: "Pricing on the WhatsApp Business Platform",
        publisher: "Meta for Developers",
        url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/",
      },
      {
        title: "Send messages: customer service windows and templates",
        publisher: "Meta for Developers",
        url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/messages/send-messages",
      },
    ],
    cta: {
      title: "Has WhatsApp outgrown one phone?",
      body: "Tell us your daily chats and how many people reply. We will say if you need to move.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "lead-scoring-simple-model",
    title: "How Do You Score Leads Without a Complex Tool?",
    metaTitle: "Simple Lead Scoring You Can Run in a Spreadsheet",
    description: "Score leads out of ten with five yes-or-no facts, check the score against past sales and use it to decide who gets called first. Works in a spreadsheet.",
    category: "Sales & CRM",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Pick five facts that separate buyers from browsers, give each two points and call the highest scores first. You need no software. Check the facts against your last 30 wins and 30 losses, and keep only those that buyers have clearly more often than the rest.",
    ],
    sections: [
      {
        id: "the-model",
        label: "The model",
        title: "The model: five facts, two points each",
        blocks: [
          {
            type: "table",
            caption: "Illustrative scoring for an interior design firm",
            rowHeader: "Fact",
            columns: ["2 points if", "Why it was chosen"],
            rows: [
              { label: "Space", cells: ["Over 1,000 sq ft", "Smaller jobs rarely proceed"] },
              { label: "Timing", cells: ["Start within 3 months", "Later projects change"] },
              { label: "Property", cells: ["Owned, or keys in hand", "Tenants often need approval"] },
              { label: "Area", cells: ["Within the service area", "Travel removes the margin"] },
              { label: "Contact", cells: ["Answered the first message", "Shows real interest"] },
            ],
          },
        ],
      },
      {
        id: "test-it-on-history",
        label: "Test it on history",
        title: "Test it on history: do the points predict anything?",
        blocks: [
          {
            type: "p",
            text: "Score 60 old leads without looking at the result. Then compare. If 24 of 30 wins scored 6 or more and only 8 of 30 losses did, the model is useful. If wins and losses score alike, you have chosen facts that feel important but are not. Replace them one at a time.",
          },
        ],
      },
      {
        id: "use-the-score",
        label: "Use the score",
        title: "Use the score: it must change what happens",
        blocks: [
          {
            type: "table",
            caption: "What each score means",
            rowHeader: "Score",
            columns: ["Action"],
            rows: [
              { label: "8 to 10", cells: ["Call within 10 minutes, senior person"] },
              { label: "4 to 6", cells: ["Message now, call today"] },
              { label: "0 to 2", cells: ["Send the guide, add to email follow-up"] },
            ],
          },
          {
            type: "p",
            text: "A score that nobody acts on is decoration. A low score is also not a rejection. It decides the order of work, and a polite automatic reply still goes to everybody.",
          },
        ],
      },
      {
        id: "avoid-these",
        label: "Avoid these",
        title: "Avoid these: where scoring goes wrong",
        blocks: [
          {
            type: "list",
            items: [
              "Points for opening emails, which mostly measures curiosity.",
              "Scores that never fall. Take off two points after 30 silent days.",
              "Fifteen factors with decimals that nobody can explain.",
              "Personal characteristics unrelated to the purchase. That is unfair and may be unlawful.",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "How often should the model be reviewed?",
        a: "Every quarter, or after you change your prices or service area. Use the newest wins and losses.",
      },
      {
        q: "Can AI score our leads?",
        a: "It can, given enough clean results to learn from. Most small firms do not have that yet, and the five-fact version builds it.",
      },
    ],
    related: [
      { href: "/glossary/lead-qualification-system", anchor: "What is a lead qualification system?", note: "The wider idea." },
      { href: "/insights/meta-lead-form-qualifying-questions", anchor: "Meta Lead Form Questions That Filter Bad Leads", note: "Collecting the facts." },
      { href: "/insights/crm-pipeline-stages-service-business", anchor: "CRM Pipeline Stages for a Service Business", note: "Where the score fits." },
    ],
    cta: {
      title: "Who should sales call first?",
      body: "Bring ten wins and ten losses. We will look for the facts that separate them.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "pay-per-lead-agency-contract-terms",
    title: "What Should a Pay-Per-Lead Agency Contract Include?",
    metaTitle: "Pay-Per-Lead Contract: Terms to Agree First",
    description: "Before paying per lead, agree the definition, rejection window, exclusivity, consent and volume limits. A clause list with an example of the real cost.",
    category: "Lead generation",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Six things: what counts as a lead, how you reject one, how quickly, whether it is sold to anyone else, how consent was obtained, and the most you can be billed in a month. The definition matters most. “Name and phone number” is a contact. A lead has a need, a place and a reason to answer your call.",
    ],
    sections: [
      {
        id: "the-definition",
        label: "The definition",
        title: "Write it so that a stranger could judge",
        blocks: [
          {
            type: "p",
            text: "Example for a solar installer: “A person who owns a property in Karachi or Hyderabad, has a monthly bill above PKR 30,000, wants a quote within three months, and confirmed this on a call or form in the last 48 hours.” Two people reading that would mostly agree about any lead. Test it on ten examples before you sign.",
          },
        ],
      },
      {
        id: "terms",
        label: "Terms",
        title: "Terms: what to agree and why",
        blocks: [
          {
            type: "table",
            caption: "Pay-per-lead terms",
            rowHeader: "Term",
            columns: ["A fair starting point", "What it prevents"],
            rows: [
              { label: "Rejection window", cells: ["3 working days, with a reason", "Endless disputes, or silent acceptance"] },
              { label: "Duplicates", cells: ["Free if you had them within 90 days", "Paying twice"] },
              { label: "Exclusivity", cells: ["Sold to you only, in writing", "Racing four rivals"] },
              { label: "Consent", cells: ["Record of where and when they agreed", "Complaints and blocked numbers"] },
              { label: "Monthly limit", cells: ["A number your team can call", "A surprise invoice"] },
              { label: "Source", cells: ["Which ads and pages are used", "Misleading promises in your name"] },
            ],
          },
        ],
      },
      {
        id: "the-real-price",
        label: "The real price",
        title: "The real price: compare with running it yourself",
        blocks: [
          {
            type: "p",
            text: "Illustrative: 100 leads at PKR 1,500 cost PKR 150,000. You reject 20, so you pay PKR 120,000. Eight become customers, at PKR 15,000 each. If your own campaign costs PKR 200,000 including fees and brings 16 customers, that is PKR 12,500 each, and you keep the page, the data and the audience. The dearer month can be the cheaper route.",
          },
        ],
      },
      {
        id: "your-duties",
        label: "Your duties",
        title: "Your duties: the agency will need these",
        blocks: [
          {
            type: "p",
            text: "You must answer leads quickly, give outcomes honestly and not reject good ones because the month was slow. Offer a weekly sheet with the result of each lead. Agencies keep their best leads for clients who tell them what happened.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is pay per lead better than a retainer?",
        a: "It moves some risk to the agency and usually costs more per lead. It suits a clear, standard service. Retainers suit work where the offer, page and brand also need building.",
      },
      {
        q: "What about paying only for sales?",
        a: "Few agencies accept it, because your price, speed and sales skill decide the result. If one does, expect a high fee.",
      },
    ],
    related: [
      { href: "/insights/b2b-exporter-accepted-rfq-criteria", anchor: "Accepted RFQ criteria for exporters", note: "A detailed acceptance sheet." },
      {
        href: "/insights/appointment-setting-booked-vs-held-pricing",
        anchor: "Should you pay an appointment-setting agency per booking or per held meeting?",
        note: "Paying for meetings instead.",
      },
      { href: "/services/client-acquisition", anchor: "Qualified lead generation", note: "How we qualify leads." },
    ],
    cta: {
      title: "Agree the definition before the price",
      body: "Tell us your ideal customer. We will draft a lead definition both sides can use.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "lead-quality-feedback-loop-agency",
    title: "How Should Sales Send Lead Quality Feedback to the Agency?",
    metaTitle: "Lead Quality Feedback Your Agency Can Use",
    description: "Replace complaints about bad leads with a one-minute grade, a reason and a weekly review, so the agency knows which ad, form or audience to change.",
    category: "Lead generation",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Grade every lead with one letter and one reason within two days, and review the totals with the agency for 20 minutes each week. “The leads are rubbish” gives nobody anything to fix. “Nine of 30 wanted a product we do not sell, and seven came from the same ad” can be fixed that afternoon.",
    ],
    sections: [
      {
        id: "the-grade",
        label: "The grade",
        title: "The grade: four letters, one minute",
        blocks: [
          {
            type: "table",
            caption: "Lead grades for a sales team",
            rowHeader: "Grade",
            columns: ["Meaning", "Example reason"],
            rows: [
              { label: "A", cells: ["Right need, ready, can afford it", "Wants a survey this week"] },
              { label: "B", cells: ["Right need, not yet", "Building starts in June"] },
              { label: "C", cells: ["Real person, wrong fit", "Outside our area"] },
              { label: "D", cells: ["Not usable", "Fake number, spam, never applied"] },
            ],
          },
          { type: "p", text: "Reasons come from a list of about eight. A free text box produces essays or nothing." },
        ],
      },
      {
        id: "join-it-to-the-ad",
        label: "Join it to the ad",
        title: "Join it to the ad, without this the grade is wasted",
        blocks: [
          {
            type: "p",
            text: "Each lead must carry the campaign, ad and form it came from. If your CRM shows only “Facebook”, fix that first with hidden fields or your ad platform’s own lead data. Then grades can be counted per ad, and the pattern appears.",
          },
        ],
      },
      {
        id: "the-weekly-20-minutes",
        label: "The weekly 20 minutes",
        title: "The weekly 20 minutes: same agenda every time",
        blocks: [
          {
            type: "list",
            items: [
              "Count of A, B, C and D, by campaign.",
              "The most common C or D reason, and what the agency will change.",
              "Two recordings or chats, one good and one bad.",
              "What sales did with last week’s A leads.",
              "One change to test. Only one.",
            ],
            ordered: true,
          },
          { type: "p", text: "Point four matters. An agency will rightly ask why three A leads had no call for two days." },
        ],
      },
      {
        id: "close-the-loop",
        label: "Close the loop",
        title: "Close the loop: tell the ad platforms too",
        blocks: [
          {
            type: "p",
            text: "When grades have been steady for a month, send “A and B” back to Google or Meta as qualified leads. The campaigns can then look for more people like them. This is the point where feedback stops being a meeting and starts improving results automatically.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Sales will not fill it in. What can we do?",
        a: "Make it one tap in the CRM or on WhatsApp, and stop discussing lead quality with anyone who has not graded theirs. The rule works faster than reminders.",
      },
      {
        q: "What share of leads should be A or B?",
        a: "It depends on your price and form. Watch the trend, and the cost per A or B lead, rather than aiming for someone else’s percentage.",
      },
    ],
    related: [
      {
        href: "/insights/google-ads-offline-conversion-import-crm",
        anchor: "Import CRM Deals Into Google Ads: A Plain Guide",
        note: "Sending quality back to Google.",
      },
      {
        href: "/insights/performance-max-lead-quality",
        anchor: "Performance Max Lead Quality: Causes and Fixes",
        note: "Fixing a campaign that finds poor leads.",
      },
      { href: "/services/client-acquisition", anchor: "Qualified lead generation", note: "Lead generation built around qualification." },
    ],
    sources: [{ title: "About enhanced conversions for leads", publisher: "Google Ads Help", url: "https://support.google.com/google-ads/answer/15713840" }],
    cta: {
      title: "Sales and marketing blaming each other?",
      body: "Bring 30 recent leads. We will grade them together and find the pattern.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "solar-lead-qualification-questions",
    title: "Which Questions Qualify a Solar Lead Before a Site Visit?",
    metaTitle: "Solar Lead Questions to Ask Before a Site Visit",
    description: "Seven solar qualifying questions to ask before you send an engineer, how to read the answers and which leads need a call, a site visit or a polite no.",
    category: "Lead generation",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Ask about the electricity bill, ownership, roof, location, reason, timing and who decides. The first three tell you whether solar can work, and the last four tell you whether it will happen now. Five minutes on the phone can save an engineer half a day on a roof that belongs to somebody else.",
    ],
    sections: [
      {
        id: "seven-questions",
        label: "Seven questions",
        title: "Seven questions, and what you are listening for",
        blocks: [
          {
            type: "table",
            caption: "Solar qualification questions",
            rowHeader: "Ask",
            columns: ["Good sign", "Be careful when"],
            rows: [
              { label: "“What was your last bill, and in summer?”", cells: ["They send a photo of it", "They guess, or it is very low"] },
              { label: "“Is the property yours?”", cells: ["Owner, or a long lease", "Tenant without the owner’s consent"] },
              {
                label: "“What kind of roof, and is anything shading it?”",
                cells: ["Clear concrete roof, photos sent", "Shared roof or tall neighbours"],
              },
              { label: "“Which area?”", cells: ["Inside your service area", "A long trip for a small system"] },
              { label: "“What made you look at solar now?”", cells: ["High bills, power cuts, new building", "“Just checking rates”"] },
              { label: "“When would you like it running?”", cells: ["Within three months", "“Some time next year”"] },
              { label: "“Who else will decide?”", cells: ["They will be there at the visit", "“I have to ask my brother abroad”"] },
            ],
          },
        ],
      },
      {
        id: "use-the-bill",
        label: "Use the bill",
        title: "Use the bill: your best filter",
        blocks: [
          {
            type: "p",
            text: "A photo of the bill shows consumption, the type of connection and the sanctioned load, and proves that the person is serious. Ask for it on WhatsApp before booking. People who send it within a day are telling you something.",
          },
        ],
      },
      {
        id: "decide",
        label: "Decide",
        title: "Decide: three outcomes, not two",
        blocks: [
          {
            type: "list",
            items: [
              "**Visit:** owner, suitable roof and a decision within three months. Book a time when every decision maker is present.",
              "**Estimate first:** good bill but unclear timing. Send a range and an example, then follow up by email.",
              "**Not now:** tenant, unsuitable roof or outside the area. Say so kindly, and offer to keep them informed.",
            ],
          },
        ],
      },
      {
        id: "net-metering-questions",
        label: "Net-metering questions",
        title: "Net-metering questions: do not promise from memory",
        blocks: [
          {
            type: "p",
            text: "Rules and buy-back rates in Pakistan have been revised and may change again. Tell the customer what applies on the day, name the source, and show the savings with and without selling units back. Customers remember an optimistic calculation for years.",
          },
          {
            type: "p",
            text: "Our [Cellsol Energy case study](/case-studies/cellsol-energy) describes a solar campaign in Pakistan, including which figures come from a sample campaign.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Should these questions be on the form or the call?",
        a: "Put the bill range and ownership on the form. Keep the rest for the conversation, where you can explain why you are asking.",
      },
      {
        q: "Is a small bill always a poor lead?",
        a: "No. Power cuts, a planned air conditioner or an electric vehicle can justify a system. Ask for the reason before rejecting.",
      },
    ],
    related: [
      { href: "/solar-leads", anchor: "Exclusive solar leads for installers", note: "The ads, live funnel and follow-up we run for solar companies." },
      { href: "/industries/solar-energy", anchor: "Solar lead generation", note: "Lead generation for solar companies." },
      { href: "/insights/solar-quote-follow-up-emails", anchor: "Solar Quote Follow-Up Emails: What to Send", note: "What to send after the quote." },
      { href: "/insights/lead-scoring-simple-model", anchor: "Simple Lead Scoring You Can Run in a Spreadsheet", note: "Turning answers into a score." },
    ],
    cta: {
      title: "Engineers visiting people who never buy?",
      body: "Tell us your last 20 visits and results. We will suggest which questions to move earlier.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "real-estate-lead-site-visit-rate",
    title: "How Should a Real Estate Team Measure Leads to Site Visits?",
    metaTitle: "Real Estate Leads to Site Visits: What to Measure",
    description: "Track property leads from enquiry to completed visit by source and salesperson. Includes a worked example, no-show fixes and a fair way to compare campaigns.",
    category: "Lead generation",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Measure four counts for each campaign: leads, people reached, visits booked and visits completed. Divide the ad cost by completed visits. That one figure exposes cheap leads who never come. Compare campaigns on it, and compare salespeople on the steps they control, which are reaching people and booking them.",
    ],
    sections: [
      {
        id: "the-table",
        label: "The table",
        title: "The table: two campaigns, two stories",
        blocks: [
          {
            type: "table",
            caption: "Illustrative month for one project",
            rowHeader: "Step",
            columns: ["Campaign A", "Campaign B"],
            rows: [
              { label: "Spend", cells: ["PKR 200,000", "PKR 200,000"] },
              { label: "Leads", cells: ["400", "130"] },
              { label: "Reached", cells: ["180", "98"] },
              { label: "Visits booked", cells: ["36", "34"] },
              { label: "Visits completed", cells: ["15", "24"] },
              { label: "Cost per lead", cells: ["PKR 500", "PKR 1,538"] },
              { label: "Cost per completed visit", cells: ["PKR 13,333", "PKR 8,333"] },
            ],
          },
          { type: "p", text: "A report on cost per lead would move all the money to campaign A. The site office would then become quieter." },
        ],
      },
      {
        id: "find-the-leak",
        label: "Find the leak",
        title: "Find the leak: which step is losing people?",
        blocks: [
          {
            type: "list",
            items: [
              "**Leads to reached:** wrong numbers, slow calls, or calls at the wrong time of day.",
              "**Reached to booked:** weak qualification, price surprise, or no reason to come this week.",
              "**Booked to completed:** no reminder, difficult directions, or nobody confirmed that the family could come.",
            ],
          },
        ],
      },
      {
        id: "get-people-to-the-site",
        label: "Get people to the site",
        title: "Get people to the site: small things that work",
        blocks: [
          {
            type: "checklist",
            label: "Get people to the site",
            items: [
              { text: "Offer two exact times", detail: "“Saturday at 4 or Sunday at 11?”" },
              { text: "Send a location pin, a contact name and a photo of the gate." },
              { text: "Remind them the day before and two hours before", detail: "Ask for a yes." },
              { text: "Offer a pick-up for serious buyers", detail: "Cheaper than another ten leads." },
              { text: "Video tours for overseas buyers", detail: "Count them separately." },
            ],
          },
        ],
      },
      {
        id: "after-the-visit",
        label: "After the visit",
        title: "After the visit: record why not",
        blocks: [
          {
            type: "p",
            text: "Ask each visitor for the main obstacle: price, location, payment plan, trust or comparing options. After 30 visits, the most common answer is your next ad, your next page section or a message for the developer. Then keep in touch, because property decisions often take months.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What is a good lead-to-visit rate?",
        a: "It changes with price, location and how strict your form is. Your own campaigns, side by side, are the only useful comparison.",
      },
      {
        q: "Should agents be paid for visits?",
        a: "A small bonus for completed, qualified visits can help. Paying for bookings alone fills the calendar with people who do not come.",
      },
    ],
    related: [
      { href: "/industries/real-estate", anchor: "Real estate lead generation", note: "Property lead generation." },
      { href: "/insights/booking-page-no-show-reduction", anchor: "Reduce No-Shows on Booked Sales Calls", note: "More ways to reduce no-shows." },
      {
        href: "/insights/real-estate-email-marketing",
        anchor: "Real Estate Email Marketing: Following Up Buyers",
        note: "Following up after the visit.",
      },
    ],
    cta: {
      title: "Plenty of leads, empty site office?",
      body: "Bring last month’s numbers. We will find the step where buyers disappear.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "b2b-exporter-buyer-meeting-pipeline",
    title: "How Should an Exporter Track Buyer Meetings From Trade Leads?",
    metaTitle: "Track Buyer Meetings From Trade Leads: A Pipeline",
    description: "Track overseas buyers from first enquiry to repeat order with stages built around samples, compliance and trial orders, plus reminders for long gaps.",
    category: "Lead generation",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Use stages that follow how importers really buy: enquiry, qualified, meeting held, sample sent, sample approved, trial order and repeat order. Record a next date for every buyer. Export deals go quiet for weeks for ordinary reasons, and the exporter who has a polite reason to write again usually stays in the running.",
    ],
    sections: [
      {
        id: "stages",
        label: "Stages",
        title: "Stages: what moves a buyer forward",
        blocks: [
          {
            type: "table",
            caption: "Export sales pipeline",
            rowHeader: "Stage",
            columns: ["Proof you have reached it", "Typical next step"],
            rows: [
              { label: "Enquiry", cells: ["Product and country are known", "Reply with two questions"] },
              { label: "Qualified", cells: ["Quantity, standard, target date", "Offer a 20-minute call"] },
              { label: "Meeting held", cells: ["Both sides attended; notes sent", "Confirm the sample specification"] },
              { label: "Sample sent", cells: ["Courier number shared", "Ask for feedback 5 days after arrival"] },
              { label: "Sample approved", cells: ["Written approval", "Quote with terms and validity"] },
              { label: "Trial order", cells: ["Purchase order and deposit", "Production updates with photos"] },
              { label: "Repeat order", cells: ["Second purchase order", "Quarterly review"] },
            ],
          },
        ],
      },
      {
        id: "the-meeting",
        label: "The meeting",
        title: "The meeting: leave with three facts",
        blocks: [
          {
            type: "p",
            text: "Find out who else must approve, what went wrong with their current supplier, and when stock is needed. Send a short summary the same day with your understanding of the specification. Buyers often correct it, and each correction is a mistake you did not produce.",
          },
        ],
      },
      {
        id: "long-gaps",
        label: "Long gaps",
        title: "Long gaps: give each silence a reason",
        blocks: [
          {
            type: "p",
            text: "Note the buyer’s season. A UK school-uniform importer decides months ahead of September. Write when there is something useful: a change in cotton prices, a new certificate, a holiday closure at your factory, or a photo of a similar order leaving. “Just following up” is the easiest email to ignore.",
          },
        ],
      },
      {
        id: "judge-the-source",
        label: "Judge the source",
        title: "Judge the source: orders, not business cards",
        blocks: [
          {
            type: "table",
            caption: "Illustrative comparison of two sources",
            rowHeader: "Measure",
            columns: ["Trade fair", "Website and ads"],
            rows: [
              { label: "Contacts", cells: ["160", "45"] },
              { label: "Qualified", cells: ["22", "19"] },
              { label: "Samples approved", cells: ["5", "6"] },
              { label: "Trial orders", cells: ["2", "3"] },
              { label: "Total cost", cells: ["PKR 1,800,000", "PKR 700,000"] },
            ],
          },
          { type: "p", text: "Allow at least one full buying season before you decide. A fair in February may produce its order in October." },
        ],
      },
    ],
    faqs: [
      {
        q: "Do we need a CRM for ten buyers?",
        a: "A sheet with a next-date column works for ten. Move to a CRM when two people deal with the same buyers or when emails sit in personal inboxes.",
      },
      {
        q: "Should we charge for samples?",
        a: "Many exporters charge for the sample and courier and credit it to the first order. It filters out collectors without offending serious buyers.",
      },
    ],
    related: [
      { href: "/services/b2b-lead-generation", anchor: "B2B lead generation", note: "Finding overseas buyers." },
      {
        href: "/insights/rfq-to-quote-turnaround-exporter",
        anchor: "RFQ to Quote: How Fast Should an Exporter Reply?",
        note: "Moving faster on quotes.",
      },
      {
        href: "/insights/compare-lead-sources-different-sales-cycles",
        anchor: "Comparing lead sources with different sales cycles",
        note: "Comparing sources with long cycles.",
      },
    ],
    cta: {
      title: "Buyers going quiet after the sample?",
      body: "Bring five stalled buyers. We will look at the stage, the gap and the next message.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "linkedin-outreach-vs-ads-b2b-pakistan",
    title: "LinkedIn Outreach or LinkedIn Ads for a Pakistani B2B Firm?",
    metaTitle: "LinkedIn Outreach or Ads for Pakistani B2B Firms?",
    description: "Choose LinkedIn outreach for short lists and high-value deals, and ads when many people must know you. Includes a cost example and a four-week test.",
    category: "Lead generation",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Start with outreach if you can name 200 companies you want and one deal is worth a lot. Use ads when the market is large, the buying group has several people, or you have something worth reading before a sales talk. Many Pakistani firms should do outreach first, because it teaches them which message works before they pay for clicks.",
    ],
    sections: [
      {
        id: "choose",
        label: "Choose",
        title: "Choose: by list size and deal value",
        blocks: [
          {
            type: "table",
            caption: "Outreach or ads?",
            rowHeader: "Your situation",
            columns: ["Start with", "Reason"],
            rows: [
              { label: "200 named factories, large contracts", cells: ["Outreach", "You can research each one"] },
              { label: "5,000 HR managers in the Gulf", cells: ["Ads", "Too many to write to properly"] },
              { label: "New category that needs explaining", cells: ["Ads to a useful guide", "People must understand it first"] },
              { label: "Founder is known in the industry", cells: ["Outreach and regular posts", "The name opens doors"] },
              { label: "Deal worth under PKR 100,000", cells: ["Neither", "LinkedIn is likely to cost too much"] },
            ],
          },
        ],
      },
      {
        id: "outreach-that-gets-answers",
        label: "Outreach that gets answers",
        title: "Outreach that gets answers: write to one person",
        blocks: [
          { type: "callout", label: "Weak", text: ["“We are a leading software house offering web, mobile and AI solutions. Can we schedule a call?”"] },
          {
            type: "callout",
            label: "Better",
            text: [
              "“Your Faisalabad unit is hiring three quality inspectors. We built an inspection app for a towel exporter that replaced their paper sheets. Would a two-minute video of it be useful?”",
            ],
          },
          {
            type: "p",
            text: "The second needed five minutes of reading. That is why it works, and why sending 500 a day does not. Automated tools also risk a restriction on your account.",
          },
        ],
      },
      {
        id: "the-cost",
        label: "The cost",
        title: "The cost: count your hours",
        blocks: [
          {
            type: "p",
            text: "Illustrative month: a salesperson on PKR 120,000 spends half their time on outreach, so PKR 60,000. They contact 200 people, 24 reply and six meetings are held: PKR 10,000 each. An ad test of PKR 150,000 brings 25 form fills and five meetings: PKR 30,000 each. Outreach wins here, until that person has no more hours. Ads can then carry the message that worked.",
          },
        ],
      },
      {
        id: "four-weeks",
        label: "Four weeks",
        title: "Four weeks: learn before scaling",
        blocks: [
          {
            type: "p",
            text: "Week one, define 100 companies and two messages. Weeks two and three, send, reply and note every objection. Week four, compare meetings held, not acceptances. If one message clearly wins, use it as the headline of a small ad campaign to a wider group.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Are LinkedIn ads expensive?",
        a: "Clicks usually cost more than on Meta, because you are paying for job titles and companies. That is worth it only when a customer is worth much more.",
      },
      {
        q: "Should messages come from the company page or a person?",
        a: "From a person. People reply to people. Keep the company page tidy, because they will check it.",
      },
    ],
    related: [
      { href: "/services/b2b-lead-generation", anchor: "B2B lead generation", note: "B2B campaigns and outreach." },
      {
        href: "/insights/b2b-agency-target-account-list",
        anchor: "Is Your B2B Agency’s Target-Account List Worth Buying?",
        note: "Checking a target list before you buy it.",
      },
      {
        href: "/insights/appointment-setting-booked-vs-held-pricing",
        anchor: "Should you pay an appointment-setting agency per booking or per held meeting?",
        note: "Paying for held meetings.",
      },
    ],
    cta: {
      title: "Who are your first 100 companies?",
      body: "Bring your best customer. We will help you describe more like them and choose the channel.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "rfq-to-quote-turnaround-exporter",
    title: "How Fast Should an Exporter Turn an RFQ Into a Quote?",
    metaTitle: "RFQ to Quote: How Fast Should an Exporter Reply?",
    description: "Reply to every RFQ within hours and quote standard items in a day. Find where quotes get stuck, use price bands and measure quotes sent before rivals.",
    category: "Lead generation",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Acknowledge within a few hours, give a price range the same day for familiar products, and send a firm quote within one or two working days. The buyer has probably asked several factories. A quick, careful answer with two good questions beats a perfect quotation that arrives after they have chosen whom to talk to.",
    ],
    sections: [
      {
        id: "find-the-delay",
        label: "Find the delay",
        title: "Find the delay: time ten recent RFQs",
        blocks: [
          {
            type: "table",
            caption: "Illustrative timings for one RFQ",
            rowHeader: "Step",
            columns: ["Working hours"],
            rows: [
              { label: "Arrived and noticed", cells: ["9"] },
              { label: "Waiting for missing details", cells: ["22"] },
              { label: "Waiting for fabric price", cells: ["16"] },
              { label: "Costing itself", cells: ["2"] },
              { label: "Waiting for the director’s approval", cells: ["13"] },
              { label: "Total", cells: ["62"] },
            ],
          },
          { type: "p", text: "The costing took two hours. The other 60 were waiting. Hiring another costing person would change almost nothing." },
        ],
      },
      {
        id: "three-step-reply",
        label: "Three-step reply",
        title: "Three-step reply: something useful each time",
        blocks: [
          {
            type: "list",
            items: [
              "**Within hours:** “Received, thank you. Could you confirm the GSM and the delivery port? We make a similar item for a buyer in Denmark.”",
              "**Same day:** “For 5,000 pieces in this weight, expect about $3.10 to $3.60 FOB Karachi, depending on print.”",
              "**Within two days:** A firm quote with validity, lead time, terms and a sample offer.",
            ],
            ordered: true,
          },
          { type: "p", text: "The range lets the buyer rule you in or out. If it is far too high for them, you have both saved a week." },
        ],
      },
      {
        id: "prepare",
        label: "Prepare",
        title: "Prepare: decisions you can make in advance",
        blocks: [
          {
            type: "checklist",
            label: "Prepare",
            items: [
              { text: "Price bands for your 20 most common items", detail: "Updated monthly." },
              { text: "An approval limit", detail: "Sales can sign quotes under an agreed value and margin." },
              { text: "Supplier prices with an expiry date." },
              { text: "A quotation template", detail: "With terms, packing and certificates already in it." },
              { text: "Time-zone cover", detail: "An enquiry from Texas arrives at night in Sialkot." },
            ],
          },
        ],
      },
      {
        id: "measure",
        label: "Measure",
        title: "Measure: three numbers a month",
        blocks: [
          {
            type: "p",
            text: "Track the median hours to first reply, the median hours to firm quote and the share of quotes that win an order or a sample. If you become faster but win no more, look at the price or the fit. Also count RFQs you chose to decline. A quick, polite no is good service.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is it risky to give a range before full details?",
        a: "State what it depends on and that it is not an offer. Most professional buyers find it helpful.",
      },
      { q: "Should we quote every RFQ?", a: "No. Use an acceptance sheet and give your time to those that fit your minimum order and capability." },
    ],
    related: [
      { href: "/insights/b2b-exporter-accepted-rfq-criteria", anchor: "Accepted RFQ criteria for exporters", note: "Which RFQs deserve a quote." },
      {
        href: "/insights/custom-patch-quote-follow-up-emails",
        anchor: "Custom Patch Quote Follow-Up: What to Send",
        note: "What to send after a quote.",
      },
      { href: "/services/b2b-lead-generation", anchor: "B2B lead generation", note: "RFQ generation for manufacturers." },
    ],
    cta: {
      title: "Losing orders to faster factories?",
      body: "Bring the dates of five recent RFQs. We will find where the hours go.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "ai-chat-agent-lead-handoff-rules",
    title: "When Should an AI Chat Agent Hand a Lead to a Person?",
    metaTitle: "AI Chat Agents: When to Hand Over to a Person",
    description: "Set clear handover rules for an AI chat agent: buying signals, complaints, uncertain answers and requests for a human, with a script and weekly checks.",
    category: "Sales & CRM",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Hand over as soon as the customer asks for a person, wants to buy, complains, asks something the agent cannot confirm, or repeats a question. The agent should collect the basics, answer from approved facts and book times. A person should agree prices, make exceptions and handle anybody who is upset.",
    ],
    sections: [
      {
        id: "the-rules",
        label: "The rules",
        title: "The rules: write triggers, not intentions",
        blocks: [
          {
            type: "table",
            caption: "Handover rules for a lead agent",
            rowHeader: "Trigger",
            columns: ["Agent does", "Person does"],
            rows: [
              { label: "“Can I talk to someone?”", cells: ["Connects at once; never argues", "Replies within the promised time"] },
              { label: "Ready to book or pay", cells: ["Offers times, saves details", "Confirms and closes"] },
              { label: "Price outside the approved list", cells: ["Says it will check", "Gives the price"] },
              { label: "Complaint or anger", cells: ["Apologises, stops selling", "Calls the same day"] },
              { label: "Same question asked twice", cells: ["Admits it has not helped", "Takes over with the history"] },
              { label: "Legal, medical or safety question", cells: ["Gives no advice", "Qualified person answers"] },
            ],
          },
        ],
      },
      {
        id: "the-handover",
        label: "The handover",
        title: "The handover: do not make them start again",
        blocks: [
          {
            type: "callout",
            label: "What the customer sees",
            text: [
              "“I will bring in Hira from our design team, who can confirm that price. She is available until 7 pm and will message you here within 15 minutes. I have shared your room size and photos with her.”",
            ],
          },
          {
            type: "p",
            text: "The person receives a short summary, the full chat and the reason for handover. If nobody is available, the agent says when somebody will be. A promise of “shortly” at 11 pm is a lie that the customer will remember.",
          },
        ],
      },
      {
        id: "limits",
        label: "Limits",
        title: "Limits: what it must never do",
        blocks: [
          {
            type: "list",
            items: [
              "Pretend to be human when asked.",
              "Invent a discount, a delivery date or a guarantee.",
              "Ask for card numbers or ID documents in the chat.",
              "Keep selling to someone who said no.",
            ],
          },
        ],
      },
      {
        id: "weekly-check",
        label: "Weekly check",
        title: "Weekly check: read twenty chats",
        blocks: [
          {
            type: "p",
            text: "Choose ten handovers and ten chats that ended without one. Mark each: handled well, handed over late, wrong answer. Fix the approved facts first, since most wrong answers come from missing or old information. Watch the share of chats that end in a booking, and not only the share handled without staff. The second number is easy to raise by being unhelpful.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Will customers mind talking to AI?",
        a: "Less than they mind waiting, provided it is honest about what it is and a person is easy to reach.",
      },
      {
        q: "How much of our sales chat can it handle?",
        a: "Begin with after-hours questions and appointment booking. Extend it once the weekly checks show few errors.",
      },
    ],
    related: [
      { href: "/services/ai-agents", anchor: "AI lead response agents", note: "AI agents with defined limits." },
      { href: "/insights/lead-response-time-own-data", anchor: "How Fast Should You Reply to Leads?", note: "Showing the value of faster replies." },
      {
        href: "/insights/click-to-whatsapp-ads-follow-up",
        anchor: "Click-to-WhatsApp Ads: How to Handle the Chats",
        note: "The human version of the script.",
      },
    ],
    cta: {
      title: "Thinking about an AI agent?",
      body: "Send us the 20 questions you are asked most. We will mark which are safe to automate.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "advertising-agency-vs-digital-agency",
    title: "Do You Need an Advertising Agency or a Digital Marketing Agency?",
    metaTitle: "Advertising Agency vs Digital Marketing Agency",
    description: "An advertising agency builds awareness and ideas; a digital agency builds enquiries and tracks them. Decide using your goal, budget and sales process.",
    category: "Marketing strategy",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Hire an advertising agency when many people must know and remember you, through TV, outdoor, print or a big campaign idea. Hire a digital marketing agency when you need measurable enquiries or sales online. If your turnover depends on this month’s leads, start with digital. If your product sits on shop shelves nationwide, you may need both.",
    ],
    sections: [
      {
        id: "the-difference",
        label: "The difference",
        title: "The difference: what you are really buying",
        blocks: [
          {
            type: "table",
            caption: "Advertising and digital agencies compared",
            rowHeader: "Point",
            columns: ["Advertising agency", "Digital marketing agency"],
            rows: [
              { label: "Main result", cells: ["Awareness and preference", "Enquiries, sales and data"] },
              { label: "Typical work", cells: ["Campaign idea, TVC, billboards, print", "Search and social ads, website, SEO, follow-up"] },
              { label: "How it is judged", cells: ["Reach, recall, brand research", "Cost per lead, sales, profit"] },
              { label: "Time to learn", cells: ["Months", "Weeks"] },
              { label: "Cost of changing", cells: ["High once printed or filmed", "Low"] },
            ],
          },
          {
            type: "p",
            text: "The labels overlap. Many Karachi agencies offer both, so ask what most of their staff do all day and which work they would send elsewhere.",
          },
        ],
      },
      {
        id: "by-situation",
        label: "By situation",
        title: "By situation: four quick answers",
        blocks: [
          {
            type: "list",
            items: [
              "**A clinic opening its second branch:** digital, plus a good sign and a local launch.",
              "**A biscuit brand in 40 cities:** advertising first, with digital in support.",
              "**A builder selling 60 apartments:** digital for leads, and outdoor near the site for trust.",
              "**A software company selling to banks:** neither at scale. Start with outreach, content and events.",
            ],
          },
        ],
      },
      {
        id: "one-question",
        label: "One question",
        title: "One question: follow it to the till",
        blocks: [
          {
            type: "p",
            text: "Ask each agency, “How will I know in 60 days whether this worked?” A digital agency should name a number and how it is recorded. An advertising agency should be honest that sales will move more slowly, and tell you what it would measure in the meantime. “Brand awareness” with no way of checking it is a warning from either.",
          },
        ],
      },
      {
        id: "if-you-use-both",
        label: "If you use both",
        title: "If you use both: give one person the final word",
        blocks: [
          {
            type: "p",
            text: "Two agencies will each defend their share of the budget. Keep the offer, the visual identity and the calendar with someone on your side. Share the results of one with the other: the search terms people type after a billboard goes up are useful to both.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is a digital agency cheaper?",
        a: "The entry cost is usually lower because you can start with one channel and a small ad budget. The total depends on scope.",
      },
      {
        q: "What is a full stack digital marketing agency?",
        a: "One team that handles ads, creative, website, CRM and follow-up together, so nobody can blame the part they do not control.",
      },
    ],
    related: [
      { href: "/services", anchor: "All services", note: "Everything we do, by service." },
      {
        href: "/insights/full-funnel-marketing-one-team",
        anchor: "Full-Funnel Marketing for Service Businesses",
        note: "Why the parts work better together.",
      },
      {
        href: "/insights/how-to-choose-digital-marketing-agency-karachi",
        anchor: "How to Choose a Digital Marketing Agency in Karachi (2026 Guide)",
        note: "Checks before you sign.",
      },
    ],
    cta: {
      title: "Not sure which kind you need?",
      body: "Tell us your goal for the next 90 days. If an advertising agency suits you better, we will say so.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "social-media-agency-scope-pakistan",
    title: "What Should a Social Media Agency in Pakistan Deliver Each Month?",
    metaTitle: "Social Media Agency in Pakistan: Monthly Scope",
    description: "Look beyond “12 posts and 8 stories”. A monthly social media scope should cover ideas, production, replies, ads and results, with a table for comparing quotes.",
    category: "Marketing strategy",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "A clear plan before the month begins, an agreed number of original pieces, replies to comments and messages, and a short review of what brought profile visits or enquiries. A quote that lists only “12 posts” has priced the easiest part. Ask who has the ideas, who films, who answers customers and what happens to the content afterwards.",
    ],
    sections: [
      {
        id: "compare-quotes",
        label: "Compare quotes",
        title: "Compare quotes: break “12 posts” open",
        blocks: [
          {
            type: "table",
            caption: "Questions behind a monthly social media quote",
            rowHeader: "Item",
            columns: ["Ask", "A clear answer"],
            rows: [
              { label: "Originals", cells: ["How many new ideas?", "4 filmed videos, 4 designed posts, 4 cut-downs"] },
              { label: "Filming", cells: ["Who, where, how often?", "One day a month at your premises"] },
              { label: "Approvals", cells: ["When do we see it?", "Plan 7 days before the month"] },
              { label: "Replies", cells: ["Who answers and how fast?", "Our team, within 2 working hours"] },
              { label: "Paid promotion", cells: ["Is ad spend included?", "No; paid by you to Meta"] },
              { label: "Files", cells: ["Do we keep the raw footage?", "Yes, in a shared folder"] },
            ],
          },
          { type: "p", text: "Two quotes at the same price can hide a threefold difference in real work." },
        ],
      },
      {
        id: "match-it-to-the-goal",
        label: "Match it to the goal",
        title: "Match it to the goal: followers are rarely it",
        blocks: [
          {
            type: "p",
            text: "A restaurant needs people to see tonight’s food. A solar company needs a hesitant buyer to find finished jobs when they check the profile. The first needs frequent, quick videos. The second may do well with four strong project stories a month and nothing in between.",
          },
        ],
      },
      {
        id: "what-to-review",
        label: "What to review",
        title: "What to review: three questions monthly",
        blocks: [
          {
            type: "list",
            items: [
              "Which piece made people message, save or visit the profile?",
              "What did customers ask in comments that we should answer next month?",
              "Which idea failed, and are we dropping it?",
            ],
            ordered: true,
          },
          { type: "p", text: "Likes can be context. They should not be the first slide." },
        ],
      },
      {
        id: "common-gaps",
        label: "Common gaps",
        title: "Common gaps: settle these before signing",
        blocks: [
          {
            type: "checklist",
            label: "Common gaps",
            items: [
              { text: "Seasonal dates", detail: "Ramadan, Eid and sales need more work. Is that included?" },
              { text: "Staff on camera", detail: "Who persuades your team to appear?" },
              { text: "Emergency replies", detail: "Who handles a public complaint on Sunday?" },
              { text: "Stock clips and AI images", detail: "Agree whether they are allowed." },
              { text: "Exit", detail: "You hold administrator access and the content library throughout." },
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "How many posts a month does a business need?",
        a: "As many as you can make worth watching. Consistency helps, but four useful posts beat twenty greetings and quotes.",
      },
      {
        q: "Will social media bring sales by itself?",
        a: "Sometimes, for visual and low-priced products. For most services it supports the decision, and ads or search bring the enquiry.",
      },
    ],
    related: [
      { href: "/services/social-media-management", anchor: "Social media management", note: "Our social media service." },
      {
        href: "/insights/social-media-retainer-originals-and-versions",
        anchor: "How Many Original Videos Are in Your Social Media Retainer?",
        note: "Counting original videos.",
      },
      { href: "/insights/content-for-service-business-funnel", anchor: "Content for Service Businesses, Stage by Stage", note: "Choosing what to post." },
    ],
    cta: {
      title: "Bring your current quote",
      body: "We will separate the original work from the filler and tell you what is missing.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "agency-onboarding-first-two-weeks",
    title: "What Should Happen in the First Two Weeks With a New Agency?",
    metaTitle: "First Two Weeks With a New Marketing Agency",
    description: "A ten-working-day onboarding plan for a new agency: access, numbers, customer interviews, a written plan and a first live task, with what you must prepare.",
    category: "Marketing strategy",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "By day ten you should have given access safely, agreed how success is counted, let the agency hear from sales and customers, approved a one-page plan, and seen one small thing go live. If two weeks pass with only a welcome call and a questionnaire, ask what is blocking them. The answer is often something on your side.",
    ],
    sections: [
      {
        id: "ten-working-days",
        label: "Ten working days",
        title: "Ten working days: who does what",
        blocks: [
          {
            type: "table",
            caption: "Agency onboarding plan",
            rowHeader: "Days",
            columns: ["Agency", "You"],
            rows: [
              { label: "1 to 2", cells: ["Sends one access list", "Grant access by role, not by sharing passwords"] },
              { label: "3 to 4", cells: ["Checks tracking and past results", "Send 6 months of enquiries and sales"] },
              { label: "5 to 6", cells: ["Interviews sales and two customers", "Make the introductions"] },
              { label: "7 to 8", cells: ["Presents a one-page plan", "Challenge it, then approve"] },
              { label: "9 to 10", cells: ["Launches one small improvement", "Test it and respond quickly"] },
            ],
          },
        ],
      },
      {
        id: "the-interviews",
        label: "The interviews",
        title: "The interviews: the hour that matters most",
        blocks: [
          {
            type: "p",
            text: "Ask your best salesperson, “What do people say just before they buy, and just before they disappear?” Ask a customer, “What nearly stopped you?” Agencies that skip this write ads from your website, which was probably written from a competitor’s.",
          },
        ],
      },
      {
        id: "one-page",
        label: "One page",
        title: "The plan you should be able to repeat",
        blocks: [
          {
            type: "checklist",
            label: "One page",
            items: [
              { text: "One goal with a number and a date." },
              { text: "The customer you want more of", detail: "And the one you want less of." },
              { text: "The first three pieces of work, in order." },
              { text: "What will not be done yet." },
              { text: "How and when you will review it." },
            ],
          },
          { type: "p", text: "If you need the agency in the room to explain the plan, it is too long." },
        ],
      },
      {
        id: "early-signals",
        label: "Early signals",
        title: "Early signals: good and bad",
        blocks: [
          {
            type: "p",
            text: "Good: they ask to see lost deals, they find something wrong with the tracking, and they tell you that one of your ideas can wait. Bad: a new logo in week one, a large increase in ad spend before the tracking is checked, or three different people asking you the same question.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Should we stop our existing campaigns during onboarding?",
        a: "Usually not. Keep what works running, fix what is broken and change things one at a time, so that you have something to compare with.",
      },
      {
        q: "What if we cannot give access immediately?",
        a: "Say so on day one and give a date. Hidden access problems are the most common reason that the first month produces nothing.",
      },
    ],
    related: [
      {
        href: "/insights/agency-contract-clauses-ownership",
        anchor: "Marketing Agency Contract: Clauses That Protect You",
        note: "Settle ownership before day one.",
      },
      { href: "/insights/marketing-agency-paid-pilot-design", anchor: "How to Design a Paid Pilot With an Agency", note: "Starting with a small pilot." },
      { href: "/contact", anchor: "Contact Madvert Labs", note: "Tell us about your business." },
    ],
    cta: {
      title: "Want to see our first two weeks?",
      body: "We will show you the plan we would use for your business before you commit.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "agency-contract-clauses-ownership",
    title: "Which Clauses Protect Your Business in an Agency Contract?",
    metaTitle: "Marketing Agency Contract: Clauses That Protect You",
    description: "Check eight clauses before signing a marketing agency: ownership, scope, notice, fees, data, results, confidentiality and exit. Written in plain language.",
    category: "Marketing strategy",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Look for eight: ownership of accounts and work, a specific scope, the notice period, how fees can change, data protection, honest wording on results, confidentiality and an exit handover. Ownership and exit do the most to protect you, because they decide what you still have on the day you leave. This is a checklist for your lawyer, not legal advice.",
    ],
    sections: [
      {
        id: "eight-clauses",
        label: "Eight clauses",
        title: "Eight clauses: what each should say",
        blocks: [
          {
            type: "table",
            caption: "Agency contract checklist",
            rowHeader: "Clause",
            columns: ["Look for", "Be careful with"],
            rows: [
              { label: "Ownership", cells: ["Accounts, content and data are yours from creation", "“Transferred on final payment” with no list"] },
              { label: "Scope", cells: ["Named deliverables and revisions", "“Complete digital marketing”"] },
              { label: "Notice", cells: ["30 days after a short first term", "Automatic yearly renewal"] },
              { label: "Fees", cells: ["Fee and ad spend listed separately", "Increases without your approval"] },
              { label: "Data", cells: ["Purpose, access and deletion", "Silence about customer lists"] },
              { label: "Results", cells: ["Work and measures promised", "Guaranteed sales or rankings"] },
              { label: "Confidentiality", cells: ["Covers staff and subcontractors", "Agency may publish your figures freely"] },
              { label: "Exit", cells: ["Handover list with dates", "“Reasonable assistance” only"] },
            ],
          },
        ],
      },
      {
        id: "the-exit-list",
        label: "The exit list",
        title: "The exit list: attach it to the contract",
        blocks: [
          {
            type: "checklist",
            label: "The exit list",
            items: [
              { text: "Administrator access to ad accounts, Page, analytics and Search Console." },
              { text: "Website files, hosting and domain logins." },
              { text: "Design source files, raw footage and font licences." },
              { text: "Audience lists, templates and automations." },
              { text: "A short note on tests that were run and what was learned." },
            ],
          },
          { type: "p", text: "Give a deadline, such as ten working days, and link the last payment to completing it." },
        ],
      },
      {
        id: "a-fair-contract",
        label: "A fair contract",
        title: "A fair contract: protect them too",
        blocks: [
          {
            type: "p",
            text: "You will get better work if the agreement is not one-sided. Pay on time, name one person who approves, limit revisions, and accept that delays on your side move the dates. An agency that is constantly chasing approvals and invoices puts its best people on another account.",
          },
        ],
      },
      {
        id: "before-you-sign",
        label: "Before you sign",
        title: "Read it as if it has already failed",
        blocks: [
          {
            type: "p",
            text: "Imagine that it is month five and you are unhappy. Can you find the sentence that tells you how to leave, what you will pay and what you will receive? If you cannot find all three in two minutes, ask for changes now, while everybody is friendly.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is a verbal or WhatsApp agreement enough?",
        a: "It leaves too much to memory. Even a two-page letter with scope, fee, ownership and notice is far better.",
      },
      {
        q: "Can an agency use our results as a case study?",
        a: "Only as agreed. Say whether your name may be used, which figures may be shown and that you approve the text.",
      },
    ],
    related: [
      { href: "/insights/meta-ads-account-ownership-agency", anchor: "Who Should Own Your Meta Ad Account?", note: "Ownership of Meta accounts." },
      {
        href: "/insights/branding-agency-editable-file-handover",
        anchor: "Can Your Team Use the Files Your Branding Agency Hands Over?",
        note: "What usable design files look like.",
      },
      { href: "/services/client-acquisition", anchor: "Qualified lead generation", note: "How we work with clients." },
    ],
    cta: {
      title: "Reading a contract now?",
      body: "We cannot give legal advice, but we can tell you which marketing deliverables and access are missing.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "in-house-vs-agency-marketing-pakistan",
    title: "Marketing Manager vs Digital Marketing Agency in Pakistan: In-House or Outsource?",
    metaTitle: "Marketing Manager vs Agency in Pakistan: Cost and Fit",
    description: "Compare a marketing manager, an in-house team and an outsourced agency in Pakistan. Review worked budgets, role ownership and when a hybrid team makes sense.",
    category: "Marketing strategy",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2027-01-01",
    cover: { src: "/images/insights/in-house-vs-agency-marketing-pakistan.webp", alt: "A single laptop and several specialist marketing workstations across a conference table" },
    answer: [
      "Hire a marketing manager when your business needs daily internal coordination, product expertise and someone to manage execution resources. Hire a digital marketing agency when you need several specialist capabilities but do not yet have the workload or infrastructure for a complete in-house department. A hybrid model can combine an internal owner with an outsourced execution team. Compare total cost and responsibility, not job title or retainer alone.",
    ],
    sections: [
      {
        "id": "manager-vs-agency",
        "label": "Hiring decision",
        "title": "What does a marketing manager do that an agency does not?",
        "blocks": [
          {
            "type": "p",
            "text": "A marketing manager owns the internal marketing agenda: priorities, budgets, approvals, product coordination and supplier management. An agency is a contracted team responsible for an agreed scope. A manager with no creative, media or web resources cannot automatically execute every initiative, just as an agency cannot replace the business owner’s pricing, product and sales decisions."
          },
          {
            "type": "table",
            "caption": "Marketing manager, agency or hybrid",
            "rowHeader": "Decision",
            "columns": [
              "Internal manager",
              "Full-stack agency",
              "Hybrid"
            ],
            "rows": [
              {
                "label": "Daily product and sales coordination",
                "cells": [
                  "Strong fit",
                  "Needs client contact",
                  "Internal owner"
                ]
              },
              {
                "label": "Specialist execution",
                "cells": [
                  "Depends on internal team",
                  "Agreed specialist scope",
                  "Agency + internal resources"
                ]
              },
              {
                "label": "Continuity and capacity",
                "cells": [
                  "Hiring and leave coverage",
                  "Defined by service agreement",
                  "Shared"
                ]
              },
              {
                "label": "Best when",
                "cells": [
                  "Recurring core work needs a senior internal owner",
                  "Multiple capabilities needed with limited internal capacity",
                  "Strong internal leadership plus specialist support"
                ]
              }
            ]
          },
          {
            "type": "p",
            "text": "If your business actively hires a marketing manager, ask candidates to explain how they would allocate work across media buying, creative, design, CRM and analytics. If you consider outsourcing instead, ask for the corresponding named agency responsibilities, the time commitment and the approval process. For a full-stack agency selection checklist, use [how to hire a full-stack digital marketing agency](/insights/how-to-hire-full-stack-digital-marketing-agency-pakistan)."
          }
        ]
      },
      {
        id: "real-cost",
        label: "Real cost",
        title: "Real cost: salary is not the whole figure",
        blocks: [
          {
            type: "table",
            caption: "Illustrative monthly cost (PKR), before ad spend",
            rowHeader: "Cost",
            columns: ["One marketer", "Team of four", "Agency"],
            rows: [
              { label: "Salaries or fee", cells: ["150,000", "520,000", "300,000"] },
              { label: "Tools and equipment", cells: ["25,000", "60,000", "Usually included"] },
              { label: "Hiring, leave, benefits", cells: ["20,000", "70,000", "0"] },
              { label: "Your management time", cells: ["High", "Medium", "Low to medium"] },
              { label: "Total in cash", cells: ["195,000", "650,000", "300,000"] },
              { label: "Skills covered", cells: ["One or two", "Most", "Most, part-time"] },
            ],
          },
          { type: "p", text: "These are example figures. Replace them with real salaries in your city and quotes you have received." },
        ],
      },
      {
        id: "three-models",
        label: "Three models",
        title: "Three models: what each does best",
        blocks: [
          {
            type: "list",
            items: [
              "**In-house:** can build deep product knowledge and coordinate daily approvals. A single generalist may need specialist support and cover during leave or transition.",
              "**Agency:** has seen many accounts and brings specialists. Weak when nobody on your side answers questions.",
              "**[External growth department](/glossary/external-growth-department):** one outside team responsible for the whole path from advert to sale, and not only for a channel. It needs access to sales results to work.",
            ],
          },
        ],
      },
      {
        id: "a-mixed-setup",
        label: "A mixed setup",
        title: "A mixed setup: often the sensible answer",
        blocks: [
          {
            type: "p",
            text: "For a business with recurring marketing work but limited specialist capacity, one internal coordinator and an external execution team may work well. The coordinator collects photos, approves content, watches lead replies and keeps the agency honest. Without that person, both options disappoint.",
          },
        ],
      },
      {
        id: "decide",
        label: "Decide",
        title: "Decide: four questions",
        blocks: [
          {
            type: "list",
            items: [
              "Is there enough work to fill somebody’s week in this one skill?",
              "Would we know how to judge the quality of that person’s work?",
              "What happens if they resign in March?",
              "Do we need results in 60 days, or a team in two years?",
            ],
            ordered: true,
          },
        ],
      },
    ],
    faqs: [
      { q: "Should I hire a marketing manager or a digital marketing agency?", a: "A marketing manager is suited to internal coordination and long-term ownership. A full-stack agency can provide contracted specialist capacity across a connected growth system. If both are useful, appoint an internal owner and contract the missing execution skills." },
      {
        q: "Can we start with an agency and move in-house later?",
        a: "Yes, and it is a good plan. Own your accounts, ask for written processes and let the agency help you hire and train.",
      },
      { q: "Is a freelancer a cheaper middle option?", a: "For one clear task, yes. Several freelancers need a manager, and that manager will be you." },
    ],
    related: [
      { href: "/insights/outsourced-marketing-cost-pakistan", anchor: "Outsourced marketing budget guide", note: "Separate fees, media, creative and setup." },
      { href: "/insights/how-to-hire-full-stack-digital-marketing-agency-pakistan", anchor: "How to hire a full-stack agency", note: "Use a brief and a measurable pilot." },
      { href: "/services/digital-marketing", anchor: "Full stack digital marketing", note: "Our full-team service." },
      { href: "/glossary/external-growth-department", anchor: "What is an external growth department?", note: "The model explained." },
      {
        href: "/insights/full-funnel-marketing-one-team",
        anchor: "Full-Funnel Marketing for Service Businesses",
        note: "Why split responsibility costs leads.",
      },
    ],
    cta: {
      title: "Hiring or outsourcing?",
      body: "Bring the salary budget you have in mind. We will compare honestly, including when you should hire.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "agency-case-study-verification",
    title: "How Can You Check That an Agency’s Case Studies Are Real?",
    metaTitle: "How to Check an Agency’s Case Studies",
    description: "Test an agency case study in 15 minutes: look for spend, dates, definitions and limits, then ask four questions that a made-up result cannot answer.",
    category: "Marketing strategy",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Look for the four things that invented case studies leave out: the amount spent, the dates, what exactly was counted, and what did not go well. Then ask to see the result in the live account, or speak to the client. A true case study gets more detailed when you ask questions. A false one gets vaguer.",
    ],
    sections: [
      {
        id: "on-the-page",
        label: "On the page",
        title: "On the page: what to look for first",
        blocks: [
          {
            type: "table",
            caption: "Reading a case study",
            rowHeader: "Claim",
            columns: ["Missing detail", "Why it matters"],
            rows: [
              { label: "“10x ROAS”", cells: ["For how long and on what spend?", "One good day is not a result"] },
              { label: "“5,000 leads”", cells: ["How many were qualified or bought?", "Volume can be bought cheaply"] },
              { label: "“300% growth”", cells: ["From what starting point?", "From 2 sales to 8 is 300%"] },
              { label: "“Ranked number one”", cells: ["For which phrase, and where?", "Nobody may search for it"] },
            ],
          },
        ],
      },
      {
        id: "on-the-call",
        label: "On the call",
        title: "On the call: four questions",
        blocks: [
          {
            type: "list",
            items: [
              "“What was in place before you started?”",
              "“Which part was your work, and which was the client’s?”",
              "“What did you try that failed?”",
              "“Can you show me the account, with private details hidden?”",
            ],
            ordered: true,
          },
          { type: "p", text: "Someone who did the work answers the third question immediately. Anybody else changes the subject." },
        ],
      },
      {
        id: "fair-reasons",
        label: "Fair reasons",
        title: "Fair reasons: when proof cannot be shown",
        blocks: [
          {
            type: "p",
            text: "Clients do ask for confidentiality, and a respectable agency will respect it. In that case they can offer another way: a call with a client who agrees, a live view with the name covered, or a small paid test in your own account. No alternative at all is the warning.",
          },
        ],
      },
      {
        id: "our-own",
        label: "Our own",
        title: "Our own: apply the test to us",
        blocks: [
          {
            type: "p",
            text: "Our [published case studies](/case-studies) show spend, dates or sample labels, and the limits of each figure. For example, our Texas solar page explains that its two cost figures measure different lead types. Ask us these questions too.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Do screenshots from Ads Manager prove anything?",
        a: "A little. They can be cropped, old, or from an account someone else managed. A live screen share is much stronger.",
      },
      {
        q: "Is a small case study worth less than a big brand’s logo?",
        a: "Often it is worth more. A logo may stand for one poster. A detailed result for a business like yours shows relevant skill.",
      },
    ],
    related: [
      { href: "/case-studies", anchor: "Published case studies", note: "Our results, with context." },
      {
        href: "/insights/agency-report-red-flags",
        anchor: "Agency Report Red Flags: Numbers to Question",
        note: "Checking the reports once you are a client.",
      },
      {
        href: "/insights/seo-company-pakistan-proposal-checklist",
        anchor: "Choosing an SEO Company in Pakistan: Checklist",
        note: "Scoring an SEO proposal.",
      },
    ],
    cta: {
      title: "Ask us the hard questions",
      body: "Choose any case study on our site. We will explain what worked, what did not and what we would change.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "digital-marketing-agency-near-me-vs-remote",
    title: "Does Your Marketing Agency Need to Be Near You?",
    metaTitle: "Digital Marketing Agency Near Me, or Remote?",
    description: "Decide if a local marketing agency is worth it. See which work needs someone on site, which does not, and how to test a remote team before you commit.",
    category: "Marketing strategy",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Only if the work needs people at your premises regularly, such as filming, events or shop visits. Ads, SEO, websites and CRM work can be done well from another city. What people usually want from “near me” is someone reachable and accountable. You can test that directly, and distance does not guarantee it.",
    ],
    sections: [
      {
        id: "on-site-or-not",
        label: "On site or not",
        title: "On site or not: sort the work",
        blocks: [
          {
            type: "table",
            caption: "Which marketing work needs a local team?",
            rowHeader: "Work",
            columns: ["Needs to be there?", "Remote alternative"],
            rows: [
              { label: "Monthly video of projects or staff", cells: ["Yes", "A local videographer, directed remotely"] },
              { label: "Shop launch or exhibition", cells: ["Yes", "None that is as good"] },
              { label: "Ads and landing pages", cells: ["No", "Weekly call and shared dashboard"] },
              { label: "SEO", cells: ["Rarely", "You supply local photos and facts"] },
              { label: "CRM setup and training", cells: ["Helpful once", "Recorded video sessions"] },
            ],
          },
        ],
      },
      {
        id: "what-local-really-adds",
        label: "What local really adds",
        title: "What local really adds, and what it does not",
        blocks: [
          {
            type: "p",
            text: "A Karachi team knows that DHA and North Karachi buyers respond to different things, that traffic decides appointment times, and how people mix Urdu and English in messages. That is worth something for a local audience. It is worth much less if your customers are in Riyadh or Manchester.",
          },
          {
            type: "p",
            text: "An office ten minutes away does not mean faster answers. Send both candidates a detailed question at 11 am and see who replies properly.",
          },
        ],
      },
      {
        id: "test-distance",
        label: "Test distance",
        title: "Test distance: before you sign",
        blocks: [
          {
            type: "checklist",
            label: "Test distance",
            items: [
              { text: "Ask who your daily contact is and speak to them", detail: "Not only to the salesperson." },
              { text: "Agree reply times in writing." },
              { text: "Do one small paid task", detail: "Such as a landing page." },
              { text: "Ask for a visit at the start", detail: "Many remote teams will come for the first meeting." },
              { text: "Check the registered business name and address", detail: "For any agency, near or far." },
            ],
          },
        ],
      },
      {
        id: "choose",
        label: "Choose",
        title: "Choose: A simple rule",
        blocks: [
          {
            type: "p",
            text: "Shortlist two local and two remote agencies. Give them the same brief. Score proof, plan, people and communication first, and location last. If a local one is within a point or two of the best, choose it, because meeting in person helps when something goes wrong.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is it risky to hire an agency in another city?",
        a: "The risk is in unclear terms, not in kilometres. Own your accounts, pay monthly and keep the first term short.",
      },
      { q: "Where is Madvert Labs based?", a: "Our office is in Bahria Town Karachi, and we also work with clients in other countries." },
    ],
    related: [
      { href: "/digital-marketing-agency-karachi", anchor: "Digital marketing agency in Karachi", note: "Visit or call our Karachi office." },
      {
        href: "/insights/how-to-choose-digital-marketing-agency-karachi",
        anchor: "How to Choose a Digital Marketing Agency in Karachi (2026 Guide)",
        note: "The full selection guide.",
      },
      {
        href: "/insights/marketing-agency-paid-pilot-design",
        anchor: "How to Design a Paid Pilot With an Agency",
        note: "Designing the small first task.",
      },
    ],
    cta: {
      title: "Meet us, or meet online",
      body: "Visit our Karachi office or book a call. Ask to speak with the person who would run your account.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "marketing-agency-paid-pilot-design",
    title: "How Should You Design a Paid Pilot With a New Agency?",
    metaTitle: "How to Design a Paid Pilot With an Agency",
    description: "Design a four to six week paid agency pilot with one question, one offer, clear limits and a decision rule written before the results are known.",
    category: "Marketing strategy",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Pay for a small, complete piece of work that answers one question in four to six weeks, and write down what would make you continue before it begins. “Try Meta ads for a month” is not a pilot. “Can we get 15 qualified enquiries for kitchen renovation in DHA below PKR 4,000 each?” is one.",
    ],
    sections: [
      {
        id: "one-page",
        label: "One page",
        title: "One page: what the pilot should say",
        blocks: [
          {
            type: "table",
            caption: "Illustrative pilot brief",
            rowHeader: "Item",
            columns: ["Entry"],
            rows: [
              { label: "Question", cells: ["Can we get qualified kitchen enquiries in DHA below PKR 4,000?"] },
              { label: "Work included", cells: ["One landing page, three ads, tracking, weekly review"] },
              { label: "Not included", cells: ["Rebranding, SEO, full website"] },
              { label: "Fee and ad spend", cells: ["PKR 120,000 fee, PKR 80,000 to Meta"] },
              { label: "Qualified means", cells: ["Owner, budget above PKR 8 lakh, starting within 4 months"] },
              { label: "Length", cells: ["2 weeks to build, 4 weeks live"] },
              { label: "You will", cells: ["Answer leads within 1 hour and grade each one"] },
            ],
          },
        ],
      },
      {
        id: "the-decision",
        label: "The decision",
        title: "The decision: written before anybody is excited",
        blocks: [
          {
            type: "list",
            items: [
              "**Continue** if there are 15 or more qualified enquiries within the limit.",
              "**Adjust once** if there are 8 to 14, or the cost is up to 50% over.",
              "**Stop** if there are fewer than 8 and your own replies were on time.",
            ],
          },
          {
            type: "p",
            text: "The last clause is important. If your team answered leads two days later, the pilot tested your phone and not the agency.",
          },
        ],
      },
      {
        id: "judge-more-than-the-number",
        label: "Judge more than the number",
        title: "Judge more than the number: you are choosing people",
        blocks: [
          {
            type: "p",
            text: "Four weeks is short and luck plays a part. Also ask whether they told you bad news early, whether the page went live on the promised date, whether they changed something for a reason they could explain, and whether you understood the reports. Those habits will still be there in month ten.",
          },
        ],
      },
      {
        id: "avoid",
        label: "Avoid",
        title: "Avoid: pilots that teach nothing",
        blocks: [
          {
            type: "list",
            items: [
              "Free pilots, which get whoever is least busy.",
              "Two agencies running ads for the same offer and area, bidding against each other.",
              "A budget too small to bring ten enquiries.",
              "Changing the offer in week three.",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "How much should a pilot cost?",
        a: "Enough for the agency to do it properly and for the ads to bring a readable number of enquiries. Work back from the enquiries you need.",
      },
      { q: "Can SEO be tested in a pilot?", a: "Test the quality of work rather than the rankings: an audit, two improved pages and working tracking." },
    ],
    related: [
      {
        href: "/insights/google-ads-budget-small-business-pakistan",
        anchor: "Google Ads Test Budget for Small Pakistani Firms",
        note: "Working out the ad budget.",
      },
      {
        href: "/insights/agency-onboarding-first-two-weeks",
        anchor: "First Two Weeks With a New Marketing Agency",
        note: "What week one should include.",
      },
      { href: "/services/client-acquisition", anchor: "Qualified lead generation", note: "What we would pilot for lead generation." },
    ],
    cta: {
      title: "Design a pilot with us",
      body: "Tell us the question you want answered. We will write the one-page brief, and you can use it with any agency.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "white-label-agency-margin-pricing",
    title: "How Should Your Agency Price White-Label Fulfilment?",
    metaTitle: "How to Price White-Label Marketing Services",
    description: "Price white-label services from your real cost, including account management and revisions. A worked margin example in dollars and rules for scope changes.",
    category: "Marketing strategy",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Add the partner’s fee, your own account management time, tools and an allowance for revisions, then price so that you keep the gross margin your agency needs. Doubling the partner’s fee is a habit, not a method. It overcharges for simple work and loses money on clients who need a call every day.",
    ],
    sections: [
      {
        id: "work-it-out",
        label: "Work it out",
        title: "Work it out: one client, one month",
        blocks: [
          {
            type: "table",
            caption: "Illustrative monthly pricing for a paid ads client",
            rowHeader: "Line",
            columns: ["USD"],
            rows: [
              { label: "White-label partner fee", cells: ["700"] },
              { label: "Account manager, 8 hours at $30", cells: ["240"] },
              { label: "Tools and reporting", cells: ["40"] },
              { label: "Allowance for revisions", cells: ["70"] },
              { label: "Real cost", cells: ["1,050"] },
              { label: "Price for a 50% gross margin", cells: ["2,100"] },
              { label: "Price from “double the partner fee”", cells: ["1,400"] },
            ],
          },
          { type: "p", text: "At $1,400 you would keep $350, or 25%, and probably wonder why a busy agency has no cash." },
        ],
      },
      {
        id: "your-hours",
        label: "Your hours",
        title: "Your hours: the cost agencies forget",
        blocks: [
          {
            type: "p",
            text: "Record the time you spend on one white-label client for a month: calls, briefs, checking work, sending reports, chasing payment. If it is 14 hours rather than 8, raise the price, reduce the contact or change the client. A good partner should lower this number over time, because their work needs less correcting.",
          },
        ],
      },
      {
        id: "protect-the-margin",
        label: "Protect the margin",
        title: "Protect the margin: terms that match on both sides",
        blocks: [
          {
            type: "checklist",
            label: "Protect the margin",
            items: [
              {
                text: "Same scope with client and partner",
                detail: "If you promise four rounds of changes and the partner includes two, you pay for the others.",
              },
              { text: "Same notice period", detail: "Otherwise you may owe the partner for a client who has left." },
              { text: "Payment before work", detail: "Collect from the client before the partner’s invoice is due." },
              { text: "Setup fee", detail: "The first month always takes longest." },
              { text: "Rush rate", detail: "Agreed in advance." },
            ],
          },
        ],
      },
      {
        id: "sell-the-outcome",
        label: "Sell the outcome",
        title: "Do not discuss who does the work badly",
        blocks: [
          {
            type: "p",
            text: "Clients pay for a result, responsibility and someone who understands them. That is your part, and it is worth a margin. If a client asks whether you use partners, answer truthfully according to your agreement: “We have a specialist delivery team we work with, and I am responsible for the result.”",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What margin should a white-label agency aim for?",
        a: "Many owners aim for around half before overheads, but the right figure depends on your costs. Work out what covers salaries and profit, then price towards it.",
      },
      { q: "Should I show the partner’s cost to clients?", a: "There is usually no reason to. Be clear about what they receive and what it costs them." },
    ],
    related: [
      { href: "/white-label-partnership", anchor: "White-label partnership", note: "How our white-label delivery works." },
      {
        href: "/insights/white-label-lead-generation-handoff",
        anchor: "How to Hand Off White-Label Lead Generation",
        note: "Handing work over cleanly.",
      },
      { href: "/case-studies/agency-lead-generation", anchor: "Agency lead generation case study", note: "Lead generation for an agency." },
    ],
    cta: {
      title: "Check your margin on one client",
      body: "Bring the price, partner fee and your hours. We will show you what you really keep.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "overseas-client-pakistan-agency-checklist",
    title: "What Should a US or UK Company Check Before Hiring a Pakistani Agency?",
    metaTitle: "Hiring a Marketing Agency in Pakistan: Checklist",
    description: "A checklist for US and UK companies hiring a marketing agency in Pakistan: identity, working hours, payment, data access, contract and a safe first project.",
    category: "Marketing strategy",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Check that it is a real business, that the person you met will do or lead the work, that your hours overlap, and that you keep ownership of every account. Then start with a small paid project. A lower cost is a fair reason to look at Pakistan, but it should not be the reason you skip checks you would make at home.",
    ],
    sections: [
      {
        id: "verify",
        label: "Verify",
        title: "Verify: fifteen minutes of checking",
        blocks: [
          {
            type: "checklist",
            label: "Verify",
            items: [
              { text: "Company", detail: "Registered name, tax number, office address and a map listing with reviews." },
              { text: "People", detail: "LinkedIn profiles of the actual team, with a believable history." },
              { text: "Work in your market", detail: "Ads or pages written for US or UK buyers. Read them for tone." },
              { text: "A live video call", detail: "At a time you choose, not only by email." },
              { text: "A reference", detail: "Ideally a client in your own country." },
            ],
          },
        ],
      },
      {
        id: "working-hours",
        label: "Working hours",
        title: "Working hours: overlap is a decision",
        blocks: [
          {
            type: "table",
            caption: "Overlap with a team in Karachi (UTC+5)",
            rowHeader: "Your location",
            columns: ["Their 2 pm to 10 pm shift is your", "Practical result"],
            rows: [
              { label: "London, winter", cells: ["9 am to 5 pm", "A full shared day"] },
              { label: "New York, winter", cells: ["4 am to 12 noon", "Mornings together"] },
              { label: "Los Angeles, winter", cells: ["1 am to 9 am", "Little overlap; agree a later shift"] },
            ],
          },
          { type: "p", text: "Ask which hours they will really work, and who answers when an ad is rejected on a Friday afternoon in your time zone." },
        ],
      },
      {
        id: "money-and-data",
        label: "Money and data",
        title: "Money and data: reduce the obvious risks",
        blocks: [
          {
            type: "p",
            text: "Pay by a method that leaves a clear record, monthly rather than yearly. Pay ad platforms directly. If the agency will handle customer data, ask how access is controlled, and agree a data processing agreement where UK or EU rules require it. Give access by role, and remove it when the work ends.",
          },
        ],
      },
      {
        id: "the-first-project",
        label: "The first project",
        title: "The first project: prove quality before scale",
        blocks: [
          {
            type: "p",
            text: "Choose something with a visible result in two or three weeks, such as an ad account audit with fixes, one landing page or four ad videos. Look at how they handle your feedback. The usual difficulty is not skill but assumptions: tone, humour and what a buyer in Ohio finds convincing. Two rounds of comments will show you whether they learn.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Will the quality be lower because the price is lower?",
        a: "Not necessarily. Salaries and living costs differ. Judge the work itself, and be wary of prices that are too low to pay any skilled person.",
      },
      {
        q: "Whose law applies to the contract?",
        a: "Agree it in writing and take advice for large projects. For small ones, monthly payment and account ownership protect you more than a court clause.",
      },
    ],
    related: [
      { href: "/about/facts", anchor: "Company facts", note: "Our company details and location." },
      { href: "/white-label-partnership", anchor: "White-label partnership", note: "For agencies that need a delivery team." },
      { href: "/insights/agency-case-study-verification", anchor: "How to Check an Agency’s Case Studies", note: "Checking the results you are shown." },
    ],
    cta: {
      title: "Run the checklist on us",
      body: "Book a video call at a time in your own working day. Bring the list and ask everything on it.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "landing-page-vs-homepage-ads",
    title: "Should Your Ads Send People to the Homepage or a Landing Page?",
    metaTitle: "Homepage or Landing Page for Ads? How to Choose",
    description: "Send ad traffic to a page that matches the ad’s promise. See when a homepage is fine, what the landing page needs and how to test the two fairly.",
    category: "Conversion optimisation",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Use a landing page whenever the ad promises something specific, because visitors should see that same promise straight away. Use the homepage only for ads on your brand name, where people want to look around. If you have ten services and one homepage, every service ad sends people to a page that is nine-tenths about something else.",
    ],
    sections: [
      {
        id: "the-five-second-test",
        label: "The five-second test",
        title: "The five-second test: try it on a stranger",
        blocks: [
          {
            type: "p",
            text: "Show someone the ad, then the page, for five seconds each. Ask, “Did you arrive in the right place, and what would you do next?” If they hesitate, so do the people you are paying for.",
          },
        ],
      },
      {
        id: "choose",
        label: "Choose",
        title: "Choose: by type of ad",
        blocks: [
          {
            type: "table",
            caption: "Where each ad should lead",
            rowHeader: "Ad",
            columns: ["Send to", "Because"],
            rows: [
              { label: "Your company name", cells: ["Homepage", "They want to explore or contact you"] },
              { label: "One service in one area", cells: ["Service landing page", "One need, one answer"] },
              { label: "An offer with a date", cells: ["Offer page", "The terms must be clear"] },
              { label: "A guide or checklist", cells: ["Page with a short form", "A small step for a cold visitor"] },
              { label: "Remarketing", cells: ["Proof or pricing page", "They have seen the introduction"] },
            ],
          },
        ],
      },
      {
        id: "what-it-needs",
        label: "What it needs",
        title: "What it needs: in this order on a phone",
        blocks: [
          {
            type: "list",
            items: [
              "The ad’s promise, repeated in the headline.",
              "Who it is for, and where.",
              "One action: call, WhatsApp or a short form.",
              "Proof: a finished job, a review, a number with its source.",
              "Price guidance, or what affects the price.",
              "Answers to the two most common objections.",
            ],
            ordered: true,
          },
          { type: "p", text: "You can keep a link to your main site. Hiding it makes some people suspicious." },
        ],
      },
      {
        id: "test-fairly",
        label: "Test fairly",
        title: "Test fairly: same ad, two pages",
        blocks: [
          {
            type: "p",
            text: "Split one ad’s traffic between the two pages until each has about 20 enquiries, or as close as your budget allows. Compare qualified enquiries, not form fills. If the new page brings more people but worse ones, the promise may be too broad. Then decide whether a page for the next service is worth building.",
          },
        ],
      },
    ],
    faqs: [
      { q: "Do I need a new website to have landing pages?", a: "No. Most website systems can add a page. The work is in the words and proof." },
      {
        q: "Can a landing page also rank on Google?",
        a: "Yes, if it is a full and useful page about a service. Thin pages made for one campaign are better kept out of search.",
      },
    ],
    related: [
      { href: "/services/conversion", anchor: "Landing pages and conversion", note: "Landing pages and conversion work." },
      {
        href: "/insights/trust-signals-landing-page-proof",
        anchor: "Trust Signals That Help a Landing Page Convert",
        note: "Choosing proof that helps.",
      },
      {
        href: "/insights/facebook-lead-forms-vs-landing-pages",
        anchor: "Facebook Lead Forms vs Landing Pages: Which Gets Better Leads?",
        note: "Or should you use a lead form?",
      },
    ],
    cta: {
      title: "Send us an ad and its page",
      body: "We will run the five-second test and tell you the first thing to change.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "form-fields-vs-lead-quality",
    title: "How Many Fields Should a Lead Form Have?",
    metaTitle: "How Many Form Fields? Leads vs Lead Quality",
    description: "There is no perfect number of form fields. Remove any that do not change your reply, keep one or two that filter, and judge by cost per qualified lead.",
    category: "Conversion optimisation",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "As many as change what you do next, and no more. For most services that means a name, one contact method, the need and one filter such as budget, size or timing. Fewer fields bring more enquiries; the right extra field brings better ones. Decide by cost per qualified lead rather than by total submissions.",
    ],
    sections: [
      {
        id: "field-by-field",
        label: "Field by field",
        title: "Field by field: ask what each one earns",
        blocks: [
          {
            type: "table",
            caption: "Lead form fields and whether to keep them",
            rowHeader: "Field",
            columns: ["Keep it if", "Otherwise"],
            rows: [
              { label: "Name", cells: ["You will greet them", "Keep"] },
              { label: "Phone or WhatsApp", cells: ["You really call or message", "Ask for one, not both"] },
              { label: "Email", cells: ["You send quotes or guides", "Make it optional"] },
              { label: "Service needed", cells: ["You offer several", "Remove it on a single-service page"] },
              { label: "Budget or size", cells: ["It decides who replies, or how", "Ask later"] },
              { label: "Company name", cells: ["You sell to businesses", "Remove"] },
              { label: "Full address", cells: ["You deliver at once", "Ask for the area only"] },
              { label: "“How did you hear about us?”", cells: ["You read the answers", "Move it to the first call"] },
            ],
          },
        ],
      },
      {
        id: "the-trade",
        label: "The trade",
        title: "The trade: see it in numbers",
        blocks: [
          {
            type: "table",
            caption: "Illustrative month, same ad spend of PKR 100,000",
            rowHeader: "Form",
            columns: ["Leads", "Qualified", "Cost per qualified lead"],
            rows: [
              { label: "3 fields", cells: ["120", "24", "PKR 4,167"] },
              { label: "5 fields, with budget", cells: ["80", "32", "PKR 3,125"] },
              { label: "9 fields", cells: ["35", "18", "PKR 5,556"] },
            ],
          },
          {
            type: "p",
            text: "The middle form lost 40 leads and gained eight good ones, and it saved sales 48 calls to people who could not buy. The longest lost good buyers as well.",
          },
        ],
      },
      {
        id: "make-it-feel-shorter",
        label: "Make it feel shorter",
        title: "Make it feel shorter, without removing anything",
        blocks: [
          {
            type: "checklist",
            label: "Make it feel shorter",
            items: [
              { text: "Tap, do not type", detail: "Choices for service, area and budget." },
              { text: "Easy question first", detail: "What do you need? Contact details last." },
              { text: "Explain sensitive questions", detail: "“This helps us suggest the right package.”" },
              { text: "Say what happens next", detail: "“Hassan will message you within an hour.”" },
              { text: "Clear errors", detail: "Show what is wrong beside the field, and keep what was typed." },
            ],
          },
        ],
      },
      {
        id: "test-one-change",
        label: "Test one change",
        title: "Test one change, then wait",
        blocks: [
          {
            type: "p",
            text: "Change one field and leave everything else. Run it until each version has a reasonable number of qualified leads, and check what sales thinks before you choose. If traffic is low, do not run a test. Ask five recent customers to fill in the form while you watch.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Are multi-step forms better?",
        a: "Often for longer forms, because the first step is easy. They do not rescue questions that nobody needs to be asked.",
      },
      { q: "Should the phone number be required?", a: "If you follow up by phone, yes. Say why, and say that you will not pass it on." },
    ],
    related: [
      {
        href: "/insights/meta-lead-form-qualifying-questions",
        anchor: "Meta Lead Form Questions That Filter Bad Leads",
        note: "The version for Meta forms.",
      },
      { href: "/services/conversion", anchor: "Landing pages and conversion", note: "Form and landing page work." },
    ],
    cta: {
      title: "Which field is costing you leads?",
      body: "Send us your form. We will mark each question keep, move or remove.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "landing-page-speed-mobile-pakistan",
    title: "How Fast Should a Landing Page Load on Pakistani Mobile Networks?",
    metaTitle: "Landing Page Speed on Pakistani Mobile Networks",
    description: "Aim for main content within 2.5 seconds for most real visitors. How to test on an ordinary phone, what slows pages down and what to fix first.",
    category: "Conversion optimisation",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Aim for the main content to appear within 2.5 seconds for at least three out of four real visits, which is Google’s “good” level for Largest Contentful Paint. Test on an ordinary Android phone with mobile data, not on office Wi-Fi. Above about four seconds, fix speed before you buy more traffic.",
    ],
    sections: [
      {
        id: "test-it-honestly",
        label: "Test it honestly",
        title: "Test it honestly: ten minutes with the right phone",
        blocks: [
          {
            type: "p",
            text: "Borrow a phone that costs about what your customers’ phones cost. Turn off Wi-Fi, open a private window and click your own ad link. Count until you can read the headline and tap the button. Repeat in the evening, when networks are busier. Then compare with PageSpeed Insights, which also shows real visitor data if your page has enough traffic.",
          },
        ],
      },
      {
        id: "what-the-measures-mean",
        label: "What the measures mean",
        title: "What the measures mean: three numbers",
        blocks: [
          {
            type: "table",
            caption: "Google’s Core Web Vitals, “good” level",
            rowHeader: "Measure",
            columns: ["Good", "What the visitor feels"],
            rows: [
              { label: "Largest Contentful Paint", cells: ["2.5 seconds or less", "“It has loaded”"] },
              { label: "Interaction to Next Paint", cells: ["200 milliseconds or less", "“It responds when I tap”"] },
              { label: "Cumulative Layout Shift", cells: ["0.1 or less", "“The button did not jump”"] },
            ],
          },
        ],
      },
      {
        id: "fix-in-this-order",
        label: "Fix in this order",
        title: "Most of the gain is at the top",
        blocks: [
          {
            type: "list",
            items: [
              "**Images.** One 4 MB photo can weigh more than everything else. Resize it and use a modern format.",
              "**Video.** Show a still image and load the video when it is tapped.",
              "**Scripts.** Remove old chat widgets, second analytics tools and unused pixels.",
              "**Fonts.** One family and two weights are plenty.",
              "**Hosting.** If the server itself is slow to answer, move it or add a content delivery network.",
            ],
            ordered: true,
          },
        ],
      },
      {
        id: "is-it-worth-it",
        label: "Is it worth it?",
        title: "Is it worth it? Compare clicks with visits",
        blocks: [
          {
            type: "p",
            text: "Look at clicks in the ad platform and landing page views in analytics for the same week. If 1,000 clicks produce 640 visits, some people left before the page opened. Not all of that is speed, because consent settings and accidental taps count too. But if the gap shrinks after a fix, you are getting visits you had already paid for.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is a PageSpeed score of 100 necessary?",
        a: "No. The score is a laboratory test. What real visitors experience, and whether they enquire, matters more.",
      },
      {
        q: "Does speed affect Google rankings?",
        a: "Page experience is one of many signals. A useful page that is a little slow can still rank well. The stronger reason to be fast is that people do not wait.",
      },
    ],
    related: [
      {
        href: "/insights/core-web-vitals-agency-sign-off",
        anchor: "What Should You Accept as Proof of a Website Speed Fix?",
        note: "Proof to demand from an agency.",
      },
      { href: "/services/web-development", anchor: "Web development", note: "Fast websites and landing pages." },
      { href: "/tools/free-seo-audit", anchor: "Free SEO audit tool", note: "Check one page for free." },
    ],
    sources: [
      {
        title: "Understanding Core Web Vitals and Google search results",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/appearance/core-web-vitals",
      },
    ],
    cta: {
      title: "Paying for clicks that never load?",
      body: "Send us the page. We will test it on a normal phone and name the first fix.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "offer-test-before-ad-spend",
    title: "How Do You Test an Offer Before You Raise Ad Spend?",
    metaTitle: "Test Your Offer Before You Raise Ad Spend",
    description: "Test the promise, price and risk of an offer with small steps: past buyers, ten sales calls and a low-budget ad split, before you scale your campaign.",
    category: "Conversion optimisation",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Test in three steps, cheapest first: ask recent customers, try the offer in ten live sales conversations, then run two versions as ads with a small equal budget. Raise spend only when one version clearly brings better enquiries. More budget behind a weak offer simply shows it to more people.",
    ],
    sections: [
      {
        id: "what-to-test",
        label: "What to test",
        title: "What to test: four parts of an offer",
        blocks: [
          {
            type: "table",
            caption: "Parts of an offer, with an example for a kitchen company",
            rowHeader: "Part",
            columns: ["Weak", "Stronger"],
            rows: [
              { label: "Result", cells: ["Quality kitchens", "New kitchen fitted in 21 days"] },
              { label: "Risk", cells: ["Trusted company", "Pay the last 20% after you approve the finish"] },
              { label: "First step", cells: ["Contact us", "Free measurement and 3D layout"] },
              { label: "Reason to act", cells: ["Limited offer", "Six fitting dates left before Eid"] },
            ],
          },
          {
            type: "p",
            text: "Change one at a time. And promise only what your team can deliver every time: a 21-day guarantee you miss will cost more than it earned.",
          },
        ],
      },
      {
        id: "step-one",
        label: "Step one",
        title: "Step one: ask people who paid",
        blocks: [
          {
            type: "p",
            text: "Call five recent buyers. “What made you choose us, and what were you most worried about?” If three of them mention the mess in the house, then “we leave it clean every evening” may beat any discount.",
          },
        ],
      },
      {
        id: "step-two",
        label: "Step two",
        title: "Step two: ten sales conversations",
        blocks: [
          {
            type: "p",
            text: "Use the new offer in the next ten calls. Note the exact reaction: did they ask about dates, or about price? If your salesperson finds it awkward to say, buyers will find it awkward to hear.",
          },
        ],
      },
      {
        id: "step-three",
        label: "Step three",
        title: "Step three: A small, fair ad test",
        blocks: [
          {
            type: "p",
            text: "Same picture, audience and page layout; only the offer changes. Illustrative result: at PKR 25,000 each, offer A brings 30 leads and 5 surveys, while offer B brings 18 leads and 9 surveys. Offer B is better, even though the dashboard prefers A. Now raise the budget in steps of 20% to 30% and check that surveys keep pace.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "How do I know if the problem is the offer or the ad?",
        a: "If people click but do not enquire, look at the page and the offer. If they do not click, look at the ad. If they enquire and then go quiet, look at price and follow-up.",
      },
      {
        q: "Is a discount an offer?",
        a: "It is the easiest one to copy. A guarantee, speed or a useful first step usually lasts longer and protects your margin.",
      },
    ],
    related: [
      { href: "/resources/build-that-offer", anchor: "Build That Offer", note: "Our free offer playbook." },
      { href: "/insights/meta-ads-creative-testing-budget", anchor: "Meta Ad Creative Testing: How Many, What Budget?", note: "Testing ideas in ads." },
      { href: "/services/conversion", anchor: "Landing pages and conversion", note: "Offers, pages and funnels." },
    ],
    cta: {
      title: "Is your offer worth advertising?",
      body: "Tell us what you promise now. We will suggest two versions to test.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "thank-you-page-next-step",
    title: "What Should a Thank-You Page Do After Someone Enquires?",
    metaTitle: "Thank-You Pages: What to Show After an Enquiry",
    description: "Use the thank-you page to confirm, set a reply time, offer a booking and answer the next worry. Includes sample copy and the tracking to set up.",
    category: "Conversion optimisation",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "It should do four jobs: confirm that the message arrived, say who will reply and when, offer a faster route such as booking a time, and give one useful thing to read or watch. This person is as interested right now as they will ever be. “Thank you, we will contact you soon” wastes that.",
    ],
    sections: [
      {
        id: "sample",
        label: "Sample",
        title: "Sample: copy you can adapt",
        blocks: [
          {
            type: "callout",
            label: "Thank-you page for a solar company",
            text: [
              "“Thank you, Imran. Your request is with our survey team. Farah will WhatsApp you from 0300 0000000 before 6 pm today. To save time, reply with a photo of your last electricity bill. Prefer to choose a time now? Pick a survey slot below.”",
            ],
          },
          { type: "p", text: "It names a person, a time and a number to recognise, and it asks for one small thing that moves the sale on." },
        ],
      },
      {
        id: "choose-the-next-step",
        label: "Choose the next step",
        title: "Choose the next step: one, not five",
        blocks: [
          {
            type: "table",
            caption: "The best next step by business",
            rowHeader: "Business",
            columns: ["Offer next", "Why"],
            rows: [
              { label: "Consultancy or agency", cells: ["A calendar", "Removes the back and forth"] },
              { label: "Solar, interiors, repairs", cells: ["Send a photo on WhatsApp", "You can prepare a better answer"] },
              { label: "Real estate", cells: ["Site visit slots", "The visit makes the sale"] },
              { label: "B2B manufacturer", cells: ["Upload artwork or a specification", "The quote goes out faster"] },
              { label: "Clinic", cells: ["What to bring and where to park", "Fewer missed appointments"] },
            ],
          },
        ],
      },
      {
        id: "tracking",
        label: "Tracking",
        title: "The page is also your measuring point",
        blocks: [
          {
            type: "checklist",
            label: "Tracking",
            items: [
              { text: "Count a conversion only when the form was really sent", detail: "Not whenever the page is opened." },
              { text: "Prevent double counting", detail: "A refresh should not record a second lead." },
              { text: "Keep the page out of search results", detail: "Add a noindex tag." },
              { text: "Keep private details out of the web address", detail: "No names or phone numbers in the URL." },
            ],
          },
        ],
      },
      {
        id: "then-keep-the-promise",
        label: "Then keep the promise",
        title: "Then keep the promise: the message that follows",
        blocks: [
          {
            type: "p",
            text: "Send the same information by email or WhatsApp at once. If the page says 6 pm, someone must message by 6 pm, even if only to say that the answer will come tomorrow. A broken first promise makes the customer wonder about the rest.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Should I use a separate page or a message on the same page?",
        a: "A separate page is easier to track and gives you more space. A message can work if it includes the same details.",
      },
      { q: "Should I offer something else to buy?", a: "For a shop, sometimes. For a service enquiry, help them take the next step first." },
    ],
    related: [
      { href: "/insights/booking-page-no-show-reduction", anchor: "Reduce No-Shows on Booked Sales Calls", note: "After they book, get them to attend." },
      {
        href: "/insights/leads-who-did-not-book-follow-up",
        anchor: "Leads Who Did Not Book: Follow-Up Emails",
        note: "If they enquire but do not book.",
      },
      { href: "/services/conversion", anchor: "Landing pages and conversion", note: "Funnel and page work." },
    ],
    cta: {
      title: "What do people see after your form?",
      body: "Send us a test link. We will rewrite the thank-you page around your next step.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "booking-page-no-show-reduction",
    title: "How Can You Reduce No-Shows on Booked Calls?",
    metaTitle: "Reduce No-Shows on Booked Sales Calls",
    description: "Cut missed sales calls with shorter waits, two reminders, easy rescheduling and a reason to attend. Includes a message sequence and how to measure the change.",
    category: "Sales & CRM",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Offer times within the next two or three days, confirm at once with what the person will get from the call, remind them the day before and an hour before, and make it easy to move the time. People miss calls because they forgot, got busy or no longer see the point. Each cause needs its own message.",
    ],
    sections: [
      {
        id: "find-the-pattern",
        label: "Find the pattern",
        title: "Find the pattern: your last 40 bookings",
        blocks: [
          {
            type: "table",
            caption: "Illustrative attendance by waiting time",
            rowHeader: "Days between booking and call",
            columns: ["Booked", "Attended", "Rate"],
            rows: [
              { label: "0 to 1", cells: ["14", "12", "86%"] },
              { label: "2 to 3", cells: ["12", "9", "75%"] },
              { label: "4 to 7", cells: ["10", "5", "50%"] },
              { label: "More than 7", cells: ["4", "1", "25%"] },
            ],
          },
          {
            type: "p",
            text: "In this example, closing the calendar beyond three days would help more than any reminder. Check yours by weekday, hour and source as well.",
          },
        ],
      },
      {
        id: "four-messages",
        label: "Four messages",
        title: "Four messages: each with a job",
        blocks: [
          {
            type: "list",
            items: [
              "**At once:** “Booked: Tuesday 3 pm with Usman, 20 minutes, on Google Meet. You will leave with a rough cost for your roof.”",
              "**Same day:** One question they can answer in a word: “Is the roof concrete or metal?”",
              "**Day before:** “Still good for 3 pm tomorrow? Reply 1 for yes, 2 to change.”",
              "**One hour before:** The link, and nothing else.",
            ],
            ordered: true,
          },
          { type: "p", text: "A person who has answered a question has started the conversation, and is less likely to vanish." },
        ],
      },
      {
        id: "when-they-miss-it",
        label: "When they miss it",
        title: "When they miss it: assume a good reason",
        blocks: [
          {
            type: "p",
            text: "Wait ten minutes, then send: “Sorry we missed each other. Would 5 pm today or 11 am tomorrow suit you better?” Offer two times. After a second miss, send the useful information by message and leave the door open. Do not keep a salesperson waiting a third time.",
          },
        ],
      },
      {
        id: "do-not-overcorrect",
        label: "Do not overcorrect",
        title: "Do not overcorrect: the quality question",
        blocks: [
          {
            type: "p",
            text: "Asking for a payment or ten questions before booking will reduce no-shows, and good buyers too. Try a softer filter first: two questions on the booking page and a clear line about who the call is for. Then judge by completed, qualified calls each week, not by attendance rate alone.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What is a normal no-show rate?",
        a: "It varies by source and price, so compare with your own past. Bookings from cold ads are usually missed more often than those from referrals.",
      },
      {
        q: "Should reminders go by email, SMS or WhatsApp?",
        a: "Use the channel in which they replied to you. For most customers in Pakistan that is WhatsApp, with an email that adds the event to their calendar.",
      },
    ],
    related: [
      {
        href: "/insights/appointment-setting-booked-vs-held-pricing",
        anchor: "Should you pay an appointment-setting agency per booking or per held meeting?",
        note: "Paying only for held meetings.",
      },
      { href: "/services/automation-revenue-systems", anchor: "CRM and marketing automation", note: "Automatic confirmations and reminders." },
      {
        href: "/insights/thank-you-page-next-step",
        anchor: "Thank-You Pages: What to Show After an Enquiry",
        note: "What to show straight after booking.",
      },
    ],
    cta: {
      title: "Half your calls not happening?",
      body: "Bring your last 40 bookings. We will find the pattern and write the four messages.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "pricing-page-show-or-hide",
    title: "Should a Service Business Show Prices on Its Website?",
    metaTitle: "Should You Show Prices on a Service Website?",
    description: "Show a starting price, range or example whenever you can. See which format fits your service, how to handle custom work and how to test it with real leads.",
    category: "Conversion optimisation",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Yes, in some form. You do not need a full price list. A starting price, a range or two example projects gives buyers enough to know whether to talk to you. Hiding prices completely brings enquiries from people who can never afford you and loses some who could but assumed the worst.",
    ],
    sections: [
      {
        id: "pick-a-format",
        label: "Pick a format",
        title: "Pick a format: match it to the work",
        blocks: [
          {
            type: "table",
            caption: "Ways to show price",
            rowHeader: "Your service",
            columns: ["Format", "Example"],
            rows: [
              { label: "Standard, repeatable", cells: ["Fixed price", "AC service: PKR 3,500 per unit"] },
              { label: "Varies by size", cells: ["From, plus what changes it", "Kitchens from PKR 6 lakh for 10 running feet"] },
              { label: "Fully custom", cells: ["Two or three real examples", "“This 5-marla renovation cost PKR 38 lakh in 2026”"] },
              { label: "Monthly work", cells: ["What a typical client pays", "Most clients pay PKR 150,000 to 300,000"] },
              { label: "Large tenders", cells: ["How pricing works", "“Fixed quote within 5 days of a site visit”"] },
            ],
          },
        ],
      },
      {
        id: "competitors-will-see-it",
        label: "“Competitors will see it”",
        title: "“Competitors will see it”: they already know",
        blocks: [
          {
            type: "p",
            text: "A competitor can call and ask. The people kept in the dark are your customers. If you are dearer than others, say why next to the price: the material, the guarantee, who does the work. An expensive price with a reason attracts the buyers you want. An expensive price discovered on the third call feels like a trick.",
          },
        ],
      },
      {
        id: "when-to-hold-back",
        label: "When to hold back",
        title: "When to hold back: real exceptions",
        blocks: [
          {
            type: "list",
            items: [
              "Prices depend on currency or materials that change every week. Show a dated example instead.",
              "Large contracts are negotiated individually.",
              "The law or a professional body limits how you may advertise fees.",
            ],
          },
          { type: "p", text: "“We prefer to discuss it” is not an exception. It is the reason people leave." },
        ],
      },
      {
        id: "test-it",
        label: "Test it",
        title: "Test it: count better, not more",
        blocks: [
          {
            type: "p",
            text: "Add a price guide to one service page for six weeks. Expect fewer enquiries. Then look at the share that are qualified, how long sales calls take, and how often “too expensive” ends the conversation. If the number of jobs won is steady and wasted calls have fallen, put prices on the other pages.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Will showing prices help with Google and AI answers?",
        a: "People search for costs, and a page with a clear, dated range can answer them. It also gives AI tools something accurate to quote.",
      },
      { q: "What if my price changes?", a: "Date it, and review it every quarter. “From PKR 6 lakh, updated December 2026” is honest and useful." },
    ],
    related: [
      { href: "/services/conversion", anchor: "Landing pages and conversion", note: "Pages that answer the price question." },
      {
        href: "/insights/trust-signals-landing-page-proof",
        anchor: "Trust Signals That Help a Landing Page Convert",
        note: "Supporting a higher price with proof.",
      },
      { href: "/insights/form-fields-vs-lead-quality", anchor: "How Many Form Fields? Leads vs Lead Quality", note: "Asking about budget on the form." },
    ],
    cta: {
      title: "Not sure how to show your price?",
      body: "Tell us how you quote now. We will suggest a format that filters without scaring people away.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "trust-signals-landing-page-proof",
    title: "Which Trust Signals Actually Help a Landing Page Convert?",
    metaTitle: "Trust Signals That Help a Landing Page Convert",
    description: "Choose proof that answers the buyer’s biggest worry: real projects, named reviews, guarantees and licences. See what to place where, and which badges to drop.",
    category: "Conversion optimisation",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "The ones that answer the specific fear a buyer has at that moment. Worried about poor work? Show finished projects with details. Worried about being cheated? Show a registered name, an address and staged payment. Rows of badges, stock photos and “100% trusted” answer nothing, and can make a careful visitor more suspicious.",
    ],
    sections: [
      {
        id: "start-with-the-fear",
        label: "Start with the fear",
        title: "Start with the fear, then choose the proof",
        blocks: [
          {
            type: "table",
            caption: "Match proof to the worry",
            rowHeader: "The visitor is thinking",
            columns: ["Show", "Place it"],
            rows: [
              { label: "“Can they do my kind of job?”", cells: ["A similar project with size, area and date", "Below the headline"] },
              { label: "“Will they disappear with my deposit?”", cells: ["Address, registration, payment stages", "Beside the price"] },
              { label: "“What if it goes wrong?”", cells: ["A guarantee in one plain sentence", "Beside the button"] },
              { label: "“Are these reviews real?”", cells: ["Names, photos, a link to Google", "After the main offer"] },
              { label: "“Who will come to my house?”", cells: ["Photos and names of the team", "Near the form"] },
            ],
          },
        ],
      },
      {
        id: "strong-or-weak",
        label: "Strong or weak",
        title: "Strong or weak: the same proof, twice",
        blocks: [
          { type: "callout", label: "Weak", text: ["“Excellent service, highly recommended. A.K., Karachi”"] },
          {
            type: "callout",
            label: "Strong",
            text: [
              "“They finished our 8 kW system in Gulistan-e-Johar in three days, and came back in week two to move the inverter without charging. Adnan Kareem, March 2026, Google review”",
            ],
          },
          {
            type: "p",
            text: "The strong one has a place, a size, a small problem and what happened next. Details are difficult to invent, and people sense it.",
          },
        ],
      },
      {
        id: "remove",
        label: "Remove",
        title: "Remove: things that cost you trust",
        blocks: [
          {
            type: "list",
            items: [
              "Awards that nobody can look up.",
              "A “500+ happy clients” counter with no source.",
              "Partner logos you are not permitted to use.",
              "Countdown timers that restart when the page reloads.",
              "Reviews you wrote yourself. In many countries these are illegal, and customers notice.",
            ],
          },
        ],
      },
      {
        id: "if-you-are-new",
        label: "If you are new",
        title: "If you are new: honest proof you can use today",
        blocks: [
          {
            type: "p",
            text: "Show your process, your own experience, photos of you at work and a low-risk first step. “We are a new company, so our first ten clients speak directly to the founder” is more convincing than borrowed logos. Then collect your first detailed review with care.",
          },
        ],
      },
    ],
    faqs: [
      { q: "Where should testimonials go?", a: "Next to the claim they support. A wall of praise at the bottom is seen by few people." },
      {
        q: "Do security badges matter?",
        a: "For taking payments, a familiar payment method and a secure connection matter. A badge you added yourself proves nothing.",
      },
    ],
    related: [
      { href: "/case-studies", anchor: "Published case studies", note: "How we present results with their limits." },
      { href: "/services/conversion", anchor: "Landing pages and conversion", note: "Landing page work." },
      { href: "/insights/clutch-review-request-process", anchor: "How to Ask Clients for Verified Clutch Reviews", note: "Collecting verified reviews." },
    ],
    cta: {
      title: "What is your visitor afraid of?",
      body: "Send your page. We will name the main worry and the proof that is missing.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "ga4-key-events-service-business",
    title: "Which GA4 Key Events Should a Service Business Track?",
    metaTitle: "GA4 Key Events for a Service Business",
    description: "Track three or four real enquiry actions as GA4 key events and keep the rest as ordinary events. Includes names, a setup table and a test routine.",
    category: "Measurement",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Mark only genuine enquiries as key events: a form successfully sent, a phone number tapped, a WhatsApp chat opened and an appointment booked. Keep page views, scrolls and video plays as ordinary events. If later stages reach you through a CRM, Google has standard event names for qualified and won leads too.",
    ],
    sections: [
      {
        id: "the-list",
        label: "The list",
        title: "What to mark and what to leave",
        blocks: [
          {
            type: "table",
            caption: "GA4 events for a service business",
            rowHeader: "Action",
            columns: ["Suggested event", "Key event?"],
            rows: [
              { label: "Form sent successfully", cells: ["generate_lead", "Yes"] },
              { label: "Appointment confirmed", cells: ["A custom name such as book_call", "Yes"] },
              { label: "Phone number tapped", cells: ["A custom name such as call_click", "Yes, but read it as interest"] },
              { label: "WhatsApp button tapped", cells: ["A custom name such as whatsapp_click", "Yes, but read it as interest"] },
              { label: "Guide downloaded", cells: ["A custom name such as guide_download", "Only if you follow it up"] },
              { label: "Scroll, video, page view", cells: ["Collected by default or as set", "No"] },
            ],
          },
          {
            type: "p",
            text: "Google also lists [recommended lead events](https://support.google.com/analytics/answer/9267735) for later stages, including qualify_lead, working_lead and close_convert_lead. They fill the lead acquisition report when your CRM sends them.",
          },
        ],
      },
      {
        id: "add-detail",
        label: "Add detail",
        title: "Add detail: one event, useful labels",
        blocks: [
          {
            type: "p",
            text: "Send the service, the page and the form name with each generate_lead event. Then you can ask, “Which page brings solar enquiries?” without making twenty different events. Never send names, phone numbers or emails. Google’s rules forbid it.",
          },
        ],
      },
      {
        id: "test",
        label: "Test",
        title: "Test: before you believe any report",
        blocks: [
          {
            type: "checklist",
            label: "Test",
            items: [
              { text: "Send every form yourself with DebugView open." },
              { text: "Check that a failed form does not count." },
              { text: "Refresh the thank-you page", detail: "The number should not rise." },
              { text: "Tap to call from a phone." },
              { text: "Compare a week of generate_lead with your inbox", detail: "Within about 10% is workable; far apart needs fixing." },
            ],
          },
        ],
      },
      {
        id: "read-it",
        label: "Read it",
        title: "Read it: two views are enough",
        blocks: [
          {
            type: "p",
            text: "Every week, look at key events by channel and key events by landing page. Everything else is for answering a particular question. Remember that people who refuse cookies, or who see your ad and call the number on your shop sign, will not appear. Your CRM is the truth, and GA4 is the clue.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What is the difference between a key event and a conversion?",
        a: "In GA4, important actions are called key events. “Conversion” is used for those shared with Google Ads for reporting and bidding.",
      },
      { q: "How many key events should I have?", a: "Three to five suits most service firms. If ten things are key, none of them is." },
    ],
    related: [
      {
        href: "/insights/google-ads-conversion-tracking-audit",
        anchor: "Google Ads Conversion Tracking: A 30-Minute Audit",
        note: "Checking the same numbers in Google Ads.",
      },
      { href: "/insights/utm-naming-convention-small-team", anchor: "UTM Naming Rules for a Small Marketing Team", note: "Labelling traffic correctly." },
      { href: "/services/performance-marketing", anchor: "Performance marketing", note: "Tracking and media together." },
    ],
    sources: [{ title: "Recommended events", publisher: "Google Analytics Help", url: "https://support.google.com/analytics/answer/9267735" }],
    cta: {
      title: "Do you trust your analytics?",
      body: "Share your screen for 20 minutes. We will test each enquiry route with you.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "utm-naming-convention-small-team",
    title: "What UTM Naming Rules Should a Small Team Use?",
    metaTitle: "UTM Naming Rules for a Small Marketing Team",
    description: "Five simple UTM rules keep campaign reports readable. Includes an approved list for source and medium, example links and mistakes that split your data.",
    category: "Measurement",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Use small letters, hyphens instead of spaces, a short approved list for source and medium, and one campaign name everywhere. Keep the list in a shared sheet that builds the link for you. Most messy reports come from three people writing Facebook, facebook and fb for the same thing.",
    ],
    sections: [
      {
        id: "five-rules",
        label: "Five rules",
        title: "Five rules: print them if you must",
        blocks: [
          {
            type: "list",
            items: [
              "Small letters only. Analytics treats Email and email as different.",
              "Hyphens between words, never spaces.",
              "Source is where: facebook, instagram, google, newsletter.",
              "Medium is the type: paid-social, cpc, email, referral.",
              "Campaign is what and when: kitchen-offer-2027-01.",
            ],
            ordered: true,
          },
        ],
      },
      {
        id: "approved-list",
        label: "Approved list",
        title: "Approved list: source and medium pairs",
        blocks: [
          {
            type: "table",
            caption: "UTM source and medium list",
            rowHeader: "Traffic",
            columns: ["utm_source", "utm_medium"],
            rows: [
              { label: "Meta ads", cells: ["facebook or instagram", "paid-social"] },
              { label: "Google Ads", cells: ["Use auto-tagging", "Leave to Google"] },
              { label: "Email newsletter", cells: ["newsletter", "email"] },
              { label: "WhatsApp broadcast", cells: ["whatsapp", "message"] },
              { label: "Partner’s website", cells: ["partner name", "referral"] },
              { label: "QR code on a van", cells: ["van-karachi", "offline"] },
            ],
          },
          { type: "p", text: "If something is not on the list, add it to the sheet first and use it afterwards." },
        ],
      },
      {
        id: "example",
        label: "Example",
        title: "Example: one link, in full",
        blocks: [
          {
            type: "callout",
            label: "Link for a January email",
            text: ["https://example.com/kitchens?utm_source=newsletter&utm_medium=email&utm_campaign=kitchen-offer-2027-01&utm_content=button-top"],
          },
          { type: "p", text: "utm_content tells you which button or ad was clicked. Skip it until you need it." },
        ],
      },
      {
        id: "mistakes",
        label: "Mistakes",
        title: "Mistakes: that cause the most damage",
        blocks: [
          {
            type: "checklist",
            label: "Mistakes",
            items: [
              { text: "Tagging links inside your own site", detail: "It hides where the visitor really came from." },
              { text: "Turning off Google Ads auto-tagging", detail: "You lose detail that Google adds itself." },
              { text: "Personal data in links", detail: "Never include an email or phone number." },
              { text: "New names in the middle of a campaign", detail: "The results split into two." },
              { text: "Not saving the tags with the lead", detail: "Store them in hidden form fields, or your CRM will never know the source." },
            ],
          },
        ],
      },
    ],
    faqs: [
      { q: "Do UTM tags affect SEO?", a: "Not when used on external links, provided that your pages have a correct canonical address." },
      {
        q: "How do I clean up old data?",
        a: "You usually cannot change what is recorded. Group the old spellings in a report, write down the date the new rules started and move on.",
      },
    ],
    related: [
      { href: "/insights/ga4-key-events-service-business", anchor: "GA4 Key Events for a Service Business", note: "What to count once people arrive." },
      { href: "/insights/attribution-whatsapp-leads", anchor: "Track Where Your WhatsApp Leads Come From", note: "Tracking chats that carry no tags." },
      { href: "/services/performance-marketing", anchor: "Performance marketing", note: "Campaign tracking and reporting." },
    ],
    cta: {
      title: "Reports full of duplicate names?",
      body: "Send us a list of your sources. We will return a clean naming sheet.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "marketing-dashboard-owner-five-numbers",
    title: "Which Five Numbers Should an Owner See on a Marketing Dashboard?",
    metaTitle: "Marketing Dashboard: Five Numbers for Owners",
    description: "Five numbers show if marketing pays: spend, qualified leads, cost per customer, profit after marketing and reply time. How to build and read them weekly.",
    category: "Measurement",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Total marketing cost, qualified leads, cost per new customer, gross profit left after marketing, and the time taken to reply to leads. Those five tell you whether you are spending, attracting the right people, winning them, making money and wasting what you paid for. Cost per lead alone can look excellent while you lose money.",
    ],
    sections: [
      {
        id: "the-five",
        label: "The five",
        title: "The five: on one screen",
        blocks: [
          {
            type: "table",
            caption: "Illustrative month for a service company",
            rowHeader: "Number",
            columns: ["This month", "Last month", "Question it answers"],
            rows: [
              { label: "Total marketing cost", cells: ["PKR 420,000", "PKR 380,000", "What did we put in?"] },
              { label: "Qualified leads", cells: ["64", "66", "Are the right people coming?"] },
              { label: "Cost per new customer", cells: ["PKR 30,000", "PKR 23,750", "What does a customer cost?"] },
              { label: "Gross profit after marketing", cells: ["PKR 980,000", "PKR 1,220,000", "Is it worth it?"] },
              { label: "Median reply time", cells: ["3 h 10 min", "48 min", "Are we wasting leads?"] },
            ],
          },
          {
            type: "p",
            text: "New customers fell from 16 to 14 while qualified leads stayed level. The last line suggests why: replies became four times slower. The solution is in the office, not in Ads Manager.",
          },
        ],
      },
      {
        id: "count-honestly",
        label: "Count honestly",
        title: "Count honestly: include everything",
        blocks: [
          {
            type: "p",
            text: "Marketing cost means ads, agency fees, tools, content and the share of salaries spent on marketing. Gross profit means the money from new customers after the direct cost of serving them. Leave these out and every channel looks wonderful.",
          },
        ],
      },
      {
        id: "long-sales",
        label: "Long sales",
        title: "Long sales: do not compare different months’ people",
        blocks: [
          {
            type: "p",
            text: "If customers take 60 days to decide, this month’s sales came from earlier leads. Group customers by the month in which they enquired, and update that month for a while afterwards. Otherwise a good October will be credited to a lazy December.",
          },
        ],
      },
      {
        id: "weekly-habit",
        label: "Weekly habit",
        title: "Weekly habit: fifteen minutes, one decision",
        blocks: [
          {
            type: "checklist",
            label: "Weekly habit",
            items: [
              { text: "Read the five numbers aloud with sales in the room." },
              { text: "Pick the one that moved most." },
              { text: "Name one cause and one action." },
              { text: "Write it down and check it next week." },
            ],
          },
          { type: "p", text: "A sheet that people discuss is better than a live dashboard that nobody opens." },
        ],
      },
    ],
    faqs: [
      {
        q: "What about ROAS?",
        a: "It is useful for online shops with quick sales. For services, revenue arrives later and often offline, so cost per customer and profit are clearer.",
      },
      {
        q: "Which tool should I use?",
        a: "Start with a spreadsheet for two months. You will learn which numbers you use before paying to automate them.",
      },
    ],
    related: [
      {
        href: "/tools/cost-per-qualified-lead-calculator",
        anchor: "Cost per qualified lead calculator",
        note: "Calculate your cost per qualified lead.",
      },
      {
        href: "/insights/cac-payback-service-business",
        anchor: "CAC Payback for Service Businesses: How to Work It Out",
        note: "How soon a customer repays the cost.",
      },
      { href: "/services/performance-marketing", anchor: "Performance marketing", note: "Campaigns judged on profit." },
    ],
    cta: {
      title: "Build your five numbers with us",
      body: "Bring last month’s spend, leads and sales. We will fill in the table on the call.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "cac-payback-service-business",
    title: "How Do You Calculate Customer Acquisition Cost Payback?",
    metaTitle: "CAC Payback for Service Businesses: How to Work It Out",
    description: "Work out how many months a new client takes to repay their marketing and sales cost, using gross profit instead of revenue, with one-off and monthly examples.",
    category: "Measurement",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Divide the full cost of winning a customer by the gross profit they bring each month. If it costs PKR 90,000 to win a client who leaves PKR 30,000 a month after delivery costs, payback takes three months. Use profit rather than revenue, and include sales salaries, or the answer will be comfortably wrong.",
    ],
    sections: [
      {
        id: "the-sum",
        label: "The sum",
        title: "The sum: A monthly service",
        blocks: [
          {
            type: "table",
            caption: "Illustrative payback for a monthly client",
            rowHeader: "Line",
            columns: ["PKR"],
            rows: [
              { label: "Ads, agency and tools in the quarter", cells: ["600,000"] },
              { label: "Share of sales salaries", cells: ["300,000"] },
              { label: "New clients won", cells: ["10"] },
              { label: "Cost per new client", cells: ["90,000"] },
              { label: "Monthly fee", cells: ["75,000"] },
              { label: "Cost of doing the work", cells: ["45,000"] },
              { label: "Gross profit per month", cells: ["30,000"] },
              { label: "Payback", cells: ["3 months"] },
            ],
          },
          {
            type: "p",
            text: "Using the PKR 75,000 fee would suggest payback in just over a month. You would then spend more than twice as fast as your cash can support.",
          },
        ],
      },
      {
        id: "one-off-jobs",
        label: "One-off jobs",
        title: "One-off jobs: it is a yes or no",
        blocks: [
          {
            type: "p",
            text: "A solar installation pays once. Gross profit on the job must cover the cost of winning it at once: a PKR 250,000 profit against a PKR 40,000 cost is healthy. Here the timing question is different. When do you pay for ads, and when does the final payment arrive? A 70-day gap on ten jobs can empty the account of a profitable firm.",
          },
        ],
      },
      {
        id: "what-is-good",
        label: "What is good?",
        title: "What is good? It depends on how long clients stay",
        blocks: [
          {
            type: "table",
            caption: "Reading the result",
            rowHeader: "Payback compared with client life",
            columns: ["Meaning"],
            rows: [
              { label: "3 months, clients stay 20", cells: ["Room to invest more"] },
              { label: "6 months, clients stay 8", cells: ["Risky; one early exit hurts"] },
              { label: "10 months, clients stay 9", cells: ["You lose money on each client"] },
            ],
          },
          { type: "p", text: "Find how long clients really stay from your own list, including the ones who left quickly." },
        ],
      },
      {
        id: "shorten-it",
        label: "Shorten it",
        title: "Shorten it: five practical ways",
        blocks: [
          {
            type: "checklist",
            label: "Shorten it",
            items: [
              { text: "Charge a setup fee", detail: "It covers part of the cost on day one." },
              { text: "Raise the share of leads you win", detail: "Often quicker than cheaper ads." },
              { text: "Drop the channel with the dearest customers", detail: "Check quality first." },
              { text: "Ask happy clients for introductions." },
              { text: "Shorten the sale", detail: "Quicker quotes and a clear next step." },
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is CAC the same as cost per lead?",
        a: "No. Cost per lead stops at the enquiry. CAC counts only people who bought, and includes the cost of selling to them.",
      },
      { q: "How often should I calculate it?", a: "Every quarter. Monthly figures jump about when you win only a few clients." },
    ],
    related: [
      { href: "/tools/cost-per-qualified-lead-calculator", anchor: "Cost per qualified lead calculator", note: "Start with cost per qualified lead." },
      {
        href: "/insights/marketing-dashboard-owner-five-numbers",
        anchor: "Marketing Dashboard: Five Numbers for Owners",
        note: "Where this belongs in your report.",
      },
      {
        href: "/insights/compare-lead-sources-different-sales-cycles",
        anchor: "Comparing lead sources with different sales cycles",
        note: "Comparing channels that close at different speeds.",
      },
    ],
    cta: {
      title: "How soon does a client pay you back?",
      body: "Bring your spend, clients won and average fee. We will do the sum together.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "attribution-whatsapp-leads",
    title: "How Do You Know Where Your WhatsApp Leads Came From?",
    metaTitle: "Track Where Your WhatsApp Leads Come From",
    description: "Track WhatsApp lead sources with different opening messages, ad referral data and one question in the chat, then record the answer where sales can see it.",
    category: "Measurement",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Give each source its own opening message, use the ad details that come with click-to-WhatsApp chats, and ask one casual question for everything else. No method catches everybody. Together, these three will usually explain most chats, which is enough to decide where to spend next month’s money.",
    ],
    sections: [
      {
        id: "method-one",
        label: "Method one",
        title: "A different first message for each source",
        blocks: [
          { type: "p", text: "A WhatsApp link can carry text that is already typed. Change it by page or campaign:" },
          {
            type: "table",
            caption: "Opening messages that reveal the source",
            rowHeader: "Placed on",
            columns: ["Message the customer sends"],
            rows: [
              { label: "Kitchen page", cells: ["“Hi, I am looking at the kitchens page”"] },
              { label: "Google Business Profile", cells: ["“Hi, I found you on Google Maps”"] },
              { label: "Instagram bio", cells: ["“Hi, I came from Instagram”"] },
              { label: "Van or shop QR code", cells: ["“Hi, I scanned the code on your van”"] },
            ],
          },
          { type: "p", text: "Keep it natural, because customers can edit it. Codes such as “REF-KTN-07” look odd and get deleted." },
        ],
      },
      {
        id: "method-two",
        label: "Method two",
        title: "Method two: ad details",
        blocks: [
          {
            type: "p",
            text: "When somebody taps a click-to-WhatsApp ad, the chat shows which ad they came from. On the WhatsApp Business Platform, that information also reaches your CRM with the first message, if your provider passes it on. Ask for a demonstration with a real ad before you buy a shared inbox.",
          },
        ],
      },
      {
        id: "method-three",
        label: "Method three",
        title: "Method three: ask like a person",
        blocks: [
          {
            type: "p",
            text: "“By the way, how did you hear about us?” works well as the third or fourth message, not the first. Offer no list. “My cousin showed me your video” tells you about two sources at once, the video and the family. Record it in a few fixed groups, plus their own words.",
          },
        ],
      },
      {
        id: "record-it",
        label: "Record it",
        title: "Record it, or none of this matters",
        blocks: [
          {
            type: "checklist",
            label: "Record it",
            items: [
              { text: "One label per source in the app, or one CRM field." },
              { text: "Filled in before the chat is moved to “quoted”." },
              { text: "“Unknown” is allowed", detail: "Guessing is worse." },
              { text: "Monthly count of booked jobs by source", detail: "Not only chats." },
            ],
          },
          { type: "p", text: "If “unknown” is over a third, find the page or link that has no message of its own." },
        ],
      },
    ],
    faqs: [
      {
        q: "Can Google Analytics track WhatsApp chats?",
        a: "It can count taps on the button and the page they came from. It cannot see whether a message was sent.",
      },
      {
        q: "What if a customer saw several things?",
        a: "Record the first thing they mention and the link they used. Do not spend an hour arguing about percentages.",
      },
    ],
    related: [
      { href: "/insights/utm-naming-convention-small-team", anchor: "UTM Naming Rules for a Small Marketing Team", note: "Naming sources consistently." },
      {
        href: "/insights/click-to-whatsapp-ads-follow-up",
        anchor: "Click-to-WhatsApp Ads: How to Handle the Chats",
        note: "Handling the chat once it starts.",
      },
      { href: "/services/automation-revenue-systems", anchor: "CRM and marketing automation", note: "Connecting WhatsApp with your CRM." },
    ],
    sources: [
      {
        title: "Send messages: customer service windows and templates",
        publisher: "Meta for Developers",
        url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/messages/send-messages",
      },
    ],
    cta: {
      title: "Half your leads say “Hi” and nothing else?",
      body: "We will list your WhatsApp links and write an opening message for each.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "incrementality-test-small-budget",
    title: "How Can a Small Business Test Whether Its Ads Add Sales?",
    metaTitle: "Do Your Ads Add Sales? A Small-Budget Test",
    description: "Run a simple on and off or two-area test to see whether ads bring extra sales. How to pick areas, how long to wait and how to read an unclear result.",
    category: "Measurement",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Stop or raise ads in one area while keeping a similar area unchanged, then compare total sales in both, not the sales the platform claims. A small firm can do this in four to six weeks without special software. The answer will be rough, but a rough answer to the right question is better than a precise one from the dashboard.",
    ],
    sections: [
      {
        id: "two-areas",
        label: "Two areas",
        title: "Two areas: the easiest honest test",
        blocks: [
          {
            type: "table",
            caption: "Illustrative two-area test over four weeks",
            rowHeader: "Area",
            columns: ["Sales before", "Sales during", "Change"],
            rows: [{ label: "Hyderabad, ads raised by 50%", cells: ["80", "100", "+25%"] }, { label: "Sukkur, no change", cells: ["60", "63", "+5%"] }],
          },
          {
            type: "p",
            text: "Sales would probably have risen by about 5% anyway. That is four of Hyderabad’s 20 extra sales, so the ads added roughly 16. If the extra spend was PKR 64,000, each additional sale cost PKR 4,000. Compare that with the profit on a sale.",
          },
        ],
      },
      {
        id: "only-one-area",
        label: "Only one area?",
        title: "Only one area? Use on and off",
        blocks: [
          {
            type: "p",
            text: "Run ads for two weeks, pause for two, and repeat. Avoid Eid, paydays and sales. Someone who saw your ad last week may buy during the pause, so ignore the first few days after each switch. This is weaker than two areas, because the weeks themselves differ.",
          },
        ],
      },
      {
        id: "before-you-begin",
        label: "Before you begin",
        title: "Before you begin: set these down",
        blocks: [
          {
            type: "checklist",
            label: "Before you begin",
            items: [
              { text: "One measure", detail: "Total orders or qualified enquiries from every source." },
              { text: "One change", detail: "No new prices, pages or offers during the test." },
              { text: "A decision", detail: "“If each extra sale costs over PKR 6,000, we cut the budget.”" },
              { text: "Enough volume", detail: "With ten sales a month, luck will hide the effect. Use enquiries instead." },
            ],
          },
        ],
      },
      {
        id: "unclear-result",
        label: "Unclear result",
        title: "Unclear result: the most common kind",
        blocks: [
          {
            type: "p",
            text: "If both areas move by similar amounts, you have not proved that ads do nothing. The effect may be too small to see at this budget. Try a bigger change or a longer test. If a large increase in spend still shows nothing, believe it and move the money.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Why not trust the conversions in Ads Manager?",
        a: "They show that somebody saw or clicked an ad before buying. They cannot show that the person would not have bought without it.",
      },
      {
        q: "Which campaigns should I test first?",
        a: "Retargeting and ads on your own brand name, because they reach people who were already close to buying.",
      },
    ],
    related: [
      {
        href: "/insights/branded-search-ads-incrementality-test",
        anchor: "Are branded Google Search ads bringing you additional orders?",
        note: "A test for brand-name ads.",
      },
      { href: "/services/performance-marketing", anchor: "Performance marketing", note: "Measuring what ads add." },
      {
        href: "/insights/meta-ads-retargeting-small-audience",
        anchor: "Retargeting a Small Audience: Is It Worth It?",
        note: "A channel that often claims too much.",
      },
    ],
    cta: {
      title: "Would you have made those sales anyway?",
      body: "Tell us your areas and monthly sales. We will design a test you can run yourself.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "agency-report-red-flags",
    title: "Which Numbers in an Agency Report Should Raise Questions?",
    metaTitle: "Agency Report Red Flags: Numbers to Question",
    description: "Spot seven warning signs in a marketing report, from reach with no leads to averages that hide waste, and the polite question to ask about each one.",
    category: "Measurement",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Question any number that is big, rising and not connected to a customer. Reach, impressions and engagement can all grow while enquiries fall. Look also for missing comparisons, averages that hide weak campaigns, and leads that your sales team never saw. Most of the time the cause is habit rather than dishonesty, so ask before you accuse.",
    ],
    sections: [
      {
        id: "seven-signs",
        label: "Seven signs",
        title: "Seven signs, and what to ask",
        blocks: [
          {
            type: "table",
            caption: "Red flags in a marketing report",
            rowHeader: "You see",
            columns: ["Ask"],
            rows: [
              { label: "Reach on the first page", cells: ["“How many enquiries did this bring?”"] },
              { label: "Percentages with no totals", cells: ["“200% of what?”"] },
              { label: "One average cost per lead", cells: ["“Which campaign was worst, and is it still running?”"] },
              { label: "More leads than you received", cells: ["“Can we match these to our CRM?”"] },
              { label: "New measures every month", cells: ["“What happened to last month’s?”"] },
              { label: "Brand searches counted as wins", cells: ["“How does it look without our own name?”"] },
              { label: "No bad news at all", cells: ["“What did not work?”"] },
            ],
          },
        ],
      },
      {
        id: "the-match",
        label: "The match",
        title: "The match: twenty minutes that settle most doubts",
        blocks: [
          {
            type: "p",
            text: "Choose one week. Take the number of leads in the report and find each one in your inbox, call log or CRM. If the report says 48 and you can find 31, you need an explanation: duplicates, test entries, button taps, or leads going to an address nobody reads. The last happens more often than you would think.",
          },
        ],
      },
      {
        id: "fair-play",
        label: "Fair play",
        title: "Fair play: look at your side too",
        blocks: [
          {
            type: "p",
            text: "An agency cannot report sales that you never told them about. If the report stops at leads, it may be because nobody sent results. Give each lead a grade, share it weekly, and then expect the report to include it.",
          },
        ],
      },
      {
        id: "when-to-worry",
        label: "When to worry",
        title: "When to worry: patterns, not single mistakes",
        blocks: [
          {
            type: "p",
            text: "One error, corrected quickly, is normal. Be concerned when questions are answered with jargon, when you are refused access to your own account, or when numbers change after you ask about them. Ask for direct access first. An honest agency will grant it the same day.",
          },
        ],
      },
    ],
    faqs: [
      { q: "Should I be able to see my ad account at any time?", a: "Yes. It should be your account, with the agency as a partner." },
      { q: "How long should a report be?", a: "One page for the owner. Details can follow for anyone who wants them." },
    ],
    related: [
      {
        href: "/insights/marketing-dashboard-owner-five-numbers",
        anchor: "Marketing Dashboard: Five Numbers for Owners",
        note: "The numbers to ask for instead.",
      },
      { href: "/insights/seo-agency-monthly-report-what-to-ask", anchor: "Monthly SEO Report: What Owners Should Ask For", note: "The SEO version." },
      { href: "/services/client-acquisition", anchor: "Qualified lead generation", note: "Lead generation reported on quality." },
    ],
    cta: {
      title: "Something in your report not adding up?",
      body: "Send us one month. We will match it with your leads and tell you what we find.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "gohighlevel-vs-hubspot-lead-generation",
    title: "GoHighLevel vs HubSpot: Which Suits Lead Generation?",
    metaTitle: "GoHighLevel vs HubSpot for Lead Generation",
    description: "Compare GoHighLevel and HubSpot for lead generation on price, contacts, automation, reporting and upkeep, with December 2026 pricing and a simple choice.",
    category: "Sales & CRM",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Choose GoHighLevel if you want funnels, booking, messaging and follow-up in one place at a fixed monthly price and have someone to set it up. Choose HubSpot if several departments will work in the CRM, you need stronger reporting and connections, and the budget allows it. For a small service business that lives on leads, the first is often enough.",
    ],
    sections: [
      {
        id: "price",
        label: "Price",
        title: "What the public pages showed in December 2026",
        blocks: [
          {
            type: "table",
            caption: "GoHighLevel and HubSpot pricing, checked December 2026 (USD)",
            rowHeader: "Point",
            columns: ["GoHighLevel", "HubSpot Marketing Hub"],
            rows: [
              { label: "Entry plan", cells: ["Starter, $97 a month", "Starter, from $7 to $20 a seat a month"] },
              { label: "Main automation plan", cells: ["Included from Starter", "Professional, from $800 a month"] },
              { label: "Setup fee", cells: ["None listed on the pricing page", "$3,000 one-time for Professional"] },
              { label: "Contacts", cells: ["Unlimited", "2,000 marketing contacts on Professional"] },
              { label: "Users", cells: ["Unlimited", "3 core seats on Professional"] },
            ],
          },
          {
            type: "p",
            text: "Prices and limits change, so check [GoHighLevel’s](https://www.gohighlevel.com/pricing) and [HubSpot’s](https://www.hubspot.com/pricing/marketing) pages before deciding. Messages, calls and emails can cost extra on either.",
          },
        ],
      },
      {
        id: "in-daily-use",
        label: "In daily use",
        title: "In daily use: where each one feels better",
        blocks: [
          {
            type: "list",
            items: [
              "**GoHighLevel:** landing pages, calendars, pipelines and two-way messages in one system. The screens are busy, and a careless setup becomes a mess.",
              "**HubSpot:** tidy, easy for sales staff, with good records and reports. The step from Starter to Professional is steep.",
            ],
          },
        ],
      },
      {
        id: "choose-by-situation",
        label: "Choose by situation",
        title: "Choose by situation, not by feature list",
        blocks: [
          {
            type: "table",
            caption: "Which CRM fits?",
            rowHeader: "You are",
            columns: ["Likely fit"],
            rows: [
              { label: "Clinic, installer or agency with 2 to 10 staff", cells: ["GoHighLevel"] },
              { label: "Company with sales, marketing and support teams", cells: ["HubSpot"] },
              { label: "Three deals a month", cells: ["A free CRM or a spreadsheet"] },
              { label: "Already on one and it mostly works", cells: ["Stay, and fix the process"] },
            ],
          },
        ],
      },
      {
        id: "before-you-move",
        label: "Before you move",
        title: "Before you move: try your real process",
        blocks: [
          {
            type: "checklist",
            label: "Before you move",
            items: [
              { text: "Build one form, one pipeline and one follow-up in each trial." },
              { text: "Let the least technical salesperson use it for a week." },
              { text: "Export your contacts and check that you can take them with you." },
              { text: "Add up year one", detail: "Plan, setup, messages and the person who maintains it." },
            ],
          },
          { type: "p", text: "Moving CRM will not fix leads that nobody calls. If that is the trouble, solve it first." },
        ],
      },
    ],
    faqs: [
      {
        q: "Does Madvert Labs recommend one?",
        a: "Our own booking calendar runs on GoHighLevel, so we know it better and you should weigh our view accordingly. We would still point a multi-team company to HubSpot.",
      },
      {
        q: "Can they work with WhatsApp?",
        a: "Both can connect to the WhatsApp Business Platform. Check the current cost, the number setup and whether staff can reply from the CRM.",
      },
    ],
    related: [
      { href: "/services/automation-revenue-systems", anchor: "CRM and marketing automation", note: "CRM setup and automation." },
      {
        href: "/insights/crm-pipeline-stages-service-business",
        anchor: "CRM Pipeline Stages for a Service Business",
        note: "Stages to build in either.",
      },
      {
        href: "/insights/how-to-automate-lead-follow-up",
        anchor: "How to Automate Lead Follow-Up and Reduce Response Time",
        note: "What the follow-up should do.",
      },
    ],
    sources: [
      { title: "HighLevel pricing", publisher: "HighLevel", url: "https://www.gohighlevel.com/pricing" },
      { title: "Marketing software pricing", publisher: "HubSpot", url: "https://www.hubspot.com/pricing/marketing" },
    ],
    cta: {
      title: "Choosing a CRM?",
      body: "Tell us your team size and how leads arrive. We will recommend one, even if it is not the one we use.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "email-marketing-for-service-businesses",
    title: "Why Do Solar, Real Estate and Other Service Businesses Need Email Marketing?",
    metaTitle: "Email Marketing for Service Businesses: Why It Works",
    description: "Most service buyers are not ready on the day they enquire. See how email keeps solar, property and interior leads warm, what to send and how to begin.",
    category: "Email marketing",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Because most of your leads are real buyers who are not ready yet. Somebody comparing solar systems, apartments or kitchens may take weeks or months to decide, and your sales team will stop calling long before that. Email keeps you useful and remembered during the wait, at almost no cost per contact, on a list that belongs to you.",
    ],
    sections: [
      {
        id: "the-leak",
        label: "The leak",
        title: "You have already paid for these people",
        blocks: [
          {
            type: "p",
            text: "Picture 100 enquiries. Ten buy this month and 20 were never going to buy. The other 70 are waiting for a salary, a family decision, a permit or possession of the house. If the only follow-up is two phone calls, whoever is in front of them when they are ready gets the job. That is seldom the company that stopped calling in week two.",
          },
        ],
      },
      {
        id: "by-industry",
        label: "By industry",
        title: "By industry: what the wait looks like",
        blocks: [
          {
            type: "table",
            caption: "How long decisions take, and what email can do",
            rowHeader: "Business",
            columns: ["What they are waiting for", "Useful email"],
            rows: [
              { label: "Solar", cells: ["Next bill, a second quote, a family decision", "“How to compare two solar quotes”"] },
              { label: "Real estate", cells: ["Instalment money, trust, a site visit", "“This month at the site, in five photos”"] },
              { label: "Interior design", cells: ["Keys to the house", "“What to decide before the contractor arrives”"] },
              { label: "B2B manufacturing", cells: ["Their own season or budget", "“Lead times for the coming quarter”"] },
              { label: "Clinic", cells: ["Courage, a free day", "“What happens at the first visit”"] },
            ],
          },
        ],
      },
      {
        id: "email-or-whatsapp",
        label: "Email or WhatsApp?",
        title: "Email or WhatsApp? Each has a place",
        blocks: [
          {
            type: "p",
            text: "WhatsApp suits today: confirming a visit, answering a question. Email suits the coming months: guides, project stories and offers that can wait until the evening. Someone who would block your third promotional WhatsApp may happily read your fourth useful email. It also reaches company buyers who do not mix work with personal chat.",
          },
        ],
      },
      {
        id: "start-small",
        label: "Start small",
        title: "Start small: four emails before any newsletter",
        blocks: [
          {
            type: "list",
            items: [
              "**At once:** deliver what they asked for and introduce one named person.",
              "**Day 2:** answer the question everybody asks about price.",
              "**Day 5:** show one finished job, with the problem you ran into.",
              "**Day 9:** offer one simple next step.",
            ],
            ordered: true,
          },
          { type: "p", text: "After that, one good email every two weeks is enough. Stop the sequence as soon as somebody books or asks to leave." },
        ],
      },
      {
        id: "do-it-properly",
        label: "Do it properly",
        title: "Do it properly: permission and delivery",
        blocks: [
          {
            type: "checklist",
            label: "Do it properly",
            items: [
              { text: "Tell people what they are signing up for", detail: "On the form, in plain words." },
              { text: "Use your own domain with SPF, DKIM and DMARC", detail: "Otherwise your emails may go to spam." },
              { text: "Put a working unsubscribe link in every email." },
              { text: "Never buy a list", detail: "It harms your domain and annoys strangers." },
            ],
          },
          { type: "p", text: "Judge it by booked visits and sales from people older than 30 days, not by opens." },
        ],
      },
    ],
    faqs: [
      {
        q: "Do people in Pakistan read marketing email?",
        a: "Many do, especially professionals, overseas buyers and business owners. Test it on your own leads: send four useful emails to 200 people and count replies.",
      },
      {
        q: "Which email tool should a small service business use?",
        a: "One that connects with your forms and CRM and can stop automatically when someone books. The tool matters less than having something useful to say.",
      },
    ],
    related: [
      {
        href: "/insights/leads-who-did-not-book-follow-up",
        anchor: "Leads Who Did Not Book: Follow-Up Emails",
        note: "A sequence for leads who went quiet.",
      },
      {
        href: "/insights/website-popup-lead-magnet-service-business",
        anchor: "Website Popup Ideas for Service Businesses",
        note: "Growing the list from your website.",
      },
      { href: "/services/automation-revenue-systems", anchor: "CRM and marketing automation", note: "Email, WhatsApp and CRM follow-up." },
    ],
    sources: [{ title: "Email sender guidelines", publisher: "Gmail Help", url: "https://support.google.com/mail/answer/81126" }],
    cta: {
      title: "How many old leads are sitting in your CRM?",
      body: "Bring the number. We will plan the first four emails for the people who were not ready.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "real-estate-email-marketing",
    title: "How Should Real Estate Companies Use Email to Follow Up Buyers?",
    metaTitle: "Real Estate Email Marketing: Following Up Buyers",
    description: "Property buyers take months. Use email to prove progress, answer legal and payment worries and invite visits, with a 90-day plan and lists by buyer type.",
    category: "Email marketing",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Use it to build trust between the first enquiry and the site visit, and between the visit and the booking. Send proof of progress, clear answers on documents and payment, and one invitation at a time. Divide people by purpose, budget and location, because an overseas investor and a family looking for a home need different emails.",
    ],
    sections: [
      {
        id: "three-lists",
        label: "Three lists",
        title: "Three lists, not one big one",
        blocks: [
          {
            type: "table",
            caption: "Real estate email groups",
            rowHeader: "Group",
            columns: ["Main worry", "Send"],
            rows: [
              { label: "Families who will live there", cells: ["Schools, water, possession date", "Area guide, floor plan explained, visit invitation"] },
              { label: "Investors", cells: ["Resale, rent, developer record", "Comparable prices with sources, progress, exit costs"] },
              { label: "Overseas Pakistanis", cells: ["Fraud, paperwork, distance", "Approvals and how to check them, video tours, call times"] },
            ],
          },
          { type: "p", text: "Ask one question on the form: “Is this to live in or to invest?” It does most of the sorting." },
        ],
      },
      {
        id: "a-90-day-plan",
        label: "A 90-day plan",
        title: "A 90-day plan: ten emails, each with one job",
        blocks: [
          {
            type: "list",
            items: [
              "**Week 1:** the details they requested; who your contact is; a map with real travel times.",
              "**Weeks 2 to 4:** the payment plan shown as monthly amounts; the documents and how to verify each; one buyer’s story, with permission.",
              "**Weeks 5 to 8:** a dated site update; the question people ask most at the visit; an invitation with two times.",
              "**Weeks 9 to 12:** what has changed (prices, units left, progress); a direct question: “Are you still looking?”",
            ],
          },
          { type: "p", text: "The last email is important. A “no” is useful, and people often reply to it with the true reason." },
        ],
      },
      {
        id: "after-a-visit",
        label: "After a visit",
        title: "The most valuable email you will send",
        blocks: [
          {
            type: "p",
            text: "Send it the same evening, from the person who showed them around. Mention the unit they liked, answer the question they asked and attach only that floor plan. A brochure they already have adds nothing.",
          },
        ],
      },
      {
        id: "stay-believable",
        label: "Stay believable",
        title: "Stay believable: what to leave out",
        blocks: [
          {
            type: "checklist",
            label: "Stay believable",
            items: [
              { text: "“Last few units” every month", detail: "Buyers compare notes." },
              { text: "Promised returns", detail: "Give facts and say what could go wrong." },
              { text: "Computer images with no label", detail: "State what is built and what is planned." },
              { text: "Old prices", detail: "Date every figure." },
            ],
          },
          { type: "p", text: "In property, one exaggeration costs more than ten missed emails." },
        ],
      },
    ],
    faqs: [
      {
        q: "How often should a developer email leads?",
        a: "Weekly in the first month, then about twice a month. Always send when something real happens, such as an approval or a completed floor.",
      },
      {
        q: "What should happen when someone clicks on a price page?",
        a: "Tell the salesperson, who can send a short personal message. Do not start with “I saw you clicked”.",
      },
    ],
    related: [
      {
        href: "/services/real-estate-lead-generation-pakistan",
        anchor: "Real estate lead generation in Pakistan",
        note: "Property leads with CRM follow-up.",
      },
      {
        href: "/insights/real-estate-lead-site-visit-rate",
        anchor: "Real Estate Leads to Site Visits: What to Measure",
        note: "Measuring visits by campaign.",
      },
      {
        href: "/insights/meta-ads-audience-overseas-pakistanis",
        anchor: "Meta Ads for Overseas Pakistanis: Property Guide",
        note: "Reaching overseas buyers.",
      },
    ],
    sources: [{ title: "Email sender guidelines", publisher: "Gmail Help", url: "https://support.google.com/mail/answer/81126" }],
    cta: {
      title: "Turn old property enquiries into visits",
      body: "Tell us the project and how many leads you hold. We will outline the first month of emails.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "solar-quote-follow-up-emails",
    title: "What Should a Solar Company Send After the Quote?",
    metaTitle: "Solar Quote Follow-Up Emails: What to Send",
    description: "Follow up solar quotes with five useful emails over 30 days: savings, comparison help, a similar system, objections and a clear close, with sample lines.",
    category: "Email marketing",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Send help with the decision, not “any update?” Five short emails over about 30 days work well: explain the savings with their own bill, show how to compare quotes, share a similar installation, answer the hard questions, and then ask plainly for a yes or no. Stop as soon as they reply, and call when they show interest.",
    ],
    sections: [
      {
        id: "why-they-go-quiet",
        label: "Why they go quiet",
        title: "Why they go quiet: usually not the price",
        blocks: [
          {
            type: "p",
            text: "After a quote, most households collect two or three more, all with different panels, inverters and warranties. They cannot tell which is better, so they do nothing. The company that makes the comparison easy often becomes the safe choice, even when it is not the cheapest.",
          },
        ],
      },
      {
        id: "five-emails",
        label: "Five emails",
        title: "Five emails, with an opening line for each",
        blocks: [
          {
            type: "table",
            caption: "Solar quote follow-up plan",
            rowHeader: "Day",
            columns: ["Subject of the email", "Opening line"],
            rows: [
              { label: "1", cells: ["Their savings", "“Your June bill was PKR 48,000. Here is how this system changes it, month by month.”"] },
              { label: "4", cells: ["Comparing quotes", "“If you have another quote, check these six lines before the total.”"] },
              { label: "9", cells: ["A similar home", "“This 10 kW system in Gulshan has the same roof direction as yours.”"] },
              { label: "16", cells: ["Hard questions", "“What happens on cloudy days, in a power cut and when the inverter fails?”"] },
              { label: "28", cells: ["Yes, no or later", "“Shall I keep your design, change it or close it?”"] },
            ],
          },
        ],
      },
      {
        id: "the-comparison-sheet",
        label: "The comparison sheet",
        title: "The comparison sheet: your strongest attachment",
        blocks: [
          {
            type: "checklist",
            label: "The comparison sheet",
            items: [
              { text: "Panel make, model and total watts." },
              { text: "Inverter type, and who honours its warranty in Pakistan." },
              { text: "Structure: material and wind rating." },
              { text: "Net-metering paperwork: included or extra?" },
              { text: "Expected units a year", detail: "And the assumptions behind them." },
              { text: "After-sales: who comes, and how quickly?" },
            ],
          },
          {
            type: "p",
            text: "Leave the columns empty for rival quotes. Fill in your own honestly, including where you are not the best. Trust is what you are really selling.",
          },
        ],
      },
      {
        id: "use-signals",
        label: "Use signals",
        title: "Use signals: when to call instead",
        blocks: [
          {
            type: "p",
            text: "If someone opens the comparison twice or replies with a question, a person should call that day. If electricity prices or net-metering rules change, email everyone with an open quote and explain what it means for them. That is the best reason to write that you will get all year.",
          },
        ],
      },
      {
        id: "later-is-not-lost",
        label: "Later is not lost",
        title: "Later is not lost: put them on a slower track",
        blocks: [
          {
            type: "p",
            text: "Ask when the timing would be better and set a reminder for that month. Until then, one email a month is enough: a cleaning tip, a finished project or a change in the rules. Many summer sales begin as winter quotes.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "How long should a solar company follow up?",
        a: "Actively for about a month, then lightly for up to a year if they are willing. Bills rise and minds change.",
      },
      {
        q: "Should I offer a discount to close?",
        a: "Try removing a doubt first. If you must, offer something with a real reason, such as a free slot in the installation calendar this week.",
      },
    ],
    related: [
      { href: "/solar-leads", anchor: "Exclusive solar leads for installers", note: "The ads, live funnel and follow-up we run for solar companies." },
      { href: "/industries/solar-energy", anchor: "Solar lead generation", note: "Lead generation for solar companies." },
      {
        href: "/insights/solar-lead-qualification-questions",
        anchor: "Solar Lead Questions to Ask Before a Site Visit",
        note: "Better questions before the visit.",
      },
      { href: "/case-studies/cellsol-energy", anchor: "Cellsol Energy case study", note: "A solar campaign in Pakistan." },
    ],
    sources: [{ title: "Email sender guidelines", publisher: "Gmail Help", url: "https://support.google.com/mail/answer/81126" }],
    cta: {
      title: "How many open quotes do you have today?",
      body: "We will help you write the five emails and decide who should get a call.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "content-for-service-business-funnel",
    title: "What Content Should a Service Business Post at Each Stage?",
    metaTitle: "Content for Service Businesses, Stage by Stage",
    description: "Plan content for a service business by buyer stage: get noticed, build trust, remove doubt and win the booking. With examples for solar, property and design.",
    category: "Marketing strategy",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Post content that answers the question a buyer has at their stage. First, “Is this my problem?” Then, “Can you solve it?” Then, “Can I trust you with my money?” Finally, “What do I do now?” Most service businesses post only the last one, “Contact us today”, to people who have not yet asked the first.",
    ],
    sections: [
      {
        id: "four-stages",
        label: "Four stages",
        title: "Four stages, with examples you can film this week",
        blocks: [
          {
            type: "table",
            caption: "Content by buyer stage",
            rowHeader: "Stage",
            columns: ["The buyer asks", "Solar", "Property", "Interior design"],
            rows: [
              {
                label: "Notice",
                cells: ["Is this my problem?", "Why your bill rose with the same usage", "Rent for 10 years or instalments?", "Why small rooms feel dark"],
              },
              {
                label: "Trust",
                cells: ["Do they know their work?", "Inside a finished 10 kW job", "Walk through an actual unit", "One room, before and after"],
              },
              {
                label: "Doubt",
                cells: ["What could go wrong?", "What happens in a power cut", "How to verify the approval", "Why quotes differ so much"],
              },
              { label: "Act", cells: ["What next?", "What the survey involves", "What to bring to the visit", "How the first meeting goes"] },
            ],
          },
        ],
      },
      {
        id: "a-simple-month",
        label: "A simple month",
        title: "A simple month: eight pieces, one filming day",
        blocks: [
          {
            type: "p",
            text: "Two for notice, three for trust, two for doubt and one for action. Film on site, because sites supply the detail. One job can give you a before and after, a 30-second explanation, a customer sentence and three photos for the service page.",
          },
        ],
      },
      {
        id: "where-each-belongs",
        label: "Where each belongs",
        title: "Where each belongs: use it more than once",
        blocks: [
          {
            type: "list",
            items: [
              "**Notice** goes to social media and ads for new people.",
              "**Trust** goes in ads for people who have already visited, and on your service page.",
              "**Doubt** becomes an article and an email after the quote.",
              "**Action** belongs on the booking page and in the reminder message.",
            ],
          },
          { type: "p", text: "A good answer to a doubt will work for years. Do not let it disappear from the feed after two days." },
        ],
      },
      {
        id: "choose-topics",
        label: "Choose topics",
        title: "Choose topics: listen, do not brainstorm",
        blocks: [
          {
            type: "p",
            text: "Ask your salesperson for the last ten questions before a yes and the last ten reasons for a no. That is 20 topics in your customers’ own words. Leave out greeting cards, quotes and holiday posts, unless you enjoy making them. No buyer has asked for one.",
          },
        ],
      },
      {
        id: "know-it-is-working",
        label: "Know it is working",
        title: "Know it is working: signals by stage",
        blocks: [
          {
            type: "checklist",
            label: "Know it is working",
            items: [
              { text: "Notice: people watch to the end and visit the profile." },
              { text: "Trust: more searches for your name, longer visits to project pages." },
              { text: "Doubt: sales hears “I saw your video about that”." },
              { text: "Action: more bookings, fewer missed ones." },
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Should the owner appear on camera?",
        a: "If they know the work and can stand it, yes. People buy services from people. A site engineer who explains clearly is just as good.",
      },
      {
        q: "How long before content brings leads?",
        a: "Used in ads and by the sales team, it can help within weeks. Posted and left alone, it may take many months.",
      },
    ],
    related: [
      { href: "/studios", anchor: "Madvert Studios", note: "Filming and ad creative." },
      {
        href: "/insights/meta-ads-retargeting-small-audience",
        anchor: "Retargeting a Small Audience: Is It Worth It?",
        note: "What to show past visitors.",
      },
      {
        href: "/insights/full-funnel-marketing-one-team",
        anchor: "Full-Funnel Marketing for Service Businesses",
        note: "How content fits the whole funnel.",
      },
    ],
    cta: {
      title: "Bring ten questions your customers ask",
      body: "We will turn them into a month of content and show where each piece should go.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "full-funnel-marketing-one-team",
    title: "Why Does a Service Business Need a Full Funnel, Not Just Ads?",
    metaTitle: "Full-Funnel Marketing for Service Businesses",
    description: "Ads bring visitors, but capture, follow-up and retargeting turn them into clients. See the full funnel, where it leaks and when one team should run it.",
    category: "Marketing strategy",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Because an ad does only the first job. Somebody still has to make the visitor stay, collect their details, follow up until they are ready and remind those who left. If any of those is missing, you pay for people who then buy elsewhere. One team is not essential, but one person must be responsible for the whole path.",
    ],
    sections: [
      {
        id: "the-path",
        label: "The path",
        title: "Five jobs and what happens without them",
        blocks: [
          {
            type: "table",
            caption: "The full funnel for a service business",
            rowHeader: "Job",
            columns: ["What does it", "If it is missing"],
            rows: [
              { label: "Attract", cells: ["Meta and Google ads, search, content", "Nobody arrives"] },
              { label: "Convince", cells: ["A landing page with proof and price guidance", "They leave in ten seconds"] },
              { label: "Capture", cells: ["Form, WhatsApp, booking, a useful guide", "Interested people stay unknown"] },
              { label: "Follow up", cells: ["Fast reply, email, WhatsApp, CRM", "Ready buyers go to a faster rival"] },
              { label: "Bring back", cells: ["Retargeting ads and branded search", "People forget your name"] },
            ],
          },
        ],
      },
      {
        id: "do-the-multiplication",
        label: "Do the multiplication",
        title: "Do the multiplication: small gains add up",
        blocks: [
          {
            type: "p",
            text: "Illustrative: 5,000 visitors, 2% enquire (100), 30% are qualified (30) and 20% of those buy (6 clients). Improve the page to 3%, qualification to 35% and closing to 25%, and the same visitors bring about 13 clients. The ad budget did not change. Doubling the ads would have given you 12, at twice the cost.",
          },
        ],
      },
      {
        id: "separate-suppliers",
        label: "Separate suppliers",
        title: "Separate suppliers: where the leads fall",
        blocks: [
          {
            type: "p",
            text: "With a freelancer for ads, a developer for the website and a cousin for the CRM, each can truthfully say that their part works. The ads bring clicks, the page loads and the CRM is running. Meanwhile leads from the new form have gone to an old email address for three weeks, and that is nobody’s job.",
          },
        ],
      },
      {
        id: "when-one-team-is-right",
        label: "When one team is right",
        title: "When one team is right, and when it is not",
        blocks: [
          {
            type: "list",
            items: [
              "**Good fit:** you spend regularly on ads, leads matter every week and nobody inside can coordinate four suppliers.",
              "**Not yet:** you have no proven service or no one to answer leads. Fix that first.",
              "**Better separately:** you have a strong marketing manager who enjoys running specialists.",
            ],
          },
          {
            type: "p",
            text: "If you choose one team, protect yourself: own the accounts, ask for results at every stage, and keep the notice period short.",
          },
        ],
      },
      {
        id: "how-we-work",
        label: "How we work",
        title: "How we work: what Madvert Labs actually is",
        blocks: [
          {
            type: "p",
            text: "Madvert Labs is a [full stack digital marketing](/services/digital-marketing) company. We plan the offer, make the ads, buy the media on Meta and Google, build the landing page, set up the CRM and write the follow-up. The reason is the table above: we would rather be responsible for the client you won than for the click you bought. See how it is put together on our [growth systems page](/growth-systems).",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need to build the whole funnel at once?",
        a: "No. Begin where most people are lost. For many companies that is the reply time or the landing page, and not the ads.",
      },
      {
        q: "Is a website funnel better than Meta lead forms?",
        a: "For costly or complex services, often yes, because people learn about you before they enquire and you can follow up and retarget them. Lead forms can suit simple offers and quick replies.",
      },
    ],
    related: [
      { href: "/services/digital-marketing", anchor: "Full stack digital marketing", note: "The full-funnel service." },
      {
        href: "/insights/facebook-lead-forms-vs-landing-pages",
        anchor: "Facebook Lead Forms vs Landing Pages: Which Gets Better Leads?",
        note: "Lead forms or a website funnel?",
      },
      { href: "/resources/growth-systems-audit", anchor: "Growth Systems Audit", note: "Find your own weak stage, free." },
    ],
    cta: {
      title: "Where does your funnel leak?",
      body: "Bring last month’s visitors, leads and sales. We will find the stage that is costing you the most clients.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "website-popup-lead-magnet-service-business",
    title: "What Should a Service Business Offer in a Website Popup?",
    metaTitle: "Website Popup Ideas for Service Businesses",
    description: "Offer a small, specific tool instead of “join our newsletter”. Popup ideas by industry, when to show one, what to ask for and which email to send next.",
    category: "Email marketing",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Offer something that helps with the decision the visitor is making today: a quote checklist, a cost guide or a set of questions to ask. “Subscribe to our newsletter” asks for a favour. “Six things to check before you accept a solar quote” gives one. Show it to interested people, ask only for an email and send it straight away.",
    ],
    sections: [
      {
        id: "ideas",
        label: "Ideas",
        title: "Ideas: one for each kind of buyer",
        blocks: [
          {
            type: "table",
            caption: "Popup offers by industry",
            rowHeader: "Business",
            columns: ["Offer", "Why they want it"],
            rows: [
              { label: "Solar", cells: ["Quote comparison sheet", "They have three quotes and no way to judge"] },
              { label: "Real estate", cells: ["Document checklist before you pay a token", "Fear of losing money"] },
              { label: "Interior design", cells: ["Cost guide by room size, with a date", "They cannot find prices"] },
              { label: "Custom manufacturing", cells: ["Artwork and specification template", "It gets them a faster quote"] },
              { label: "Agency or consultant", cells: ["Audit checklist they can do themselves", "They suspect something is wrong"] },
            ],
          },
          {
            type: "p",
            text: "Test the idea first: would your salesperson happily send this to a real customer? If not, it is not worth an email address.",
          },
        ],
      },
      {
        id: "good-manners",
        label: "Good manners",
        title: "Good manners: when and where to show it",
        blocks: [
          {
            type: "checklist",
            label: "Good manners",
            items: [
              { text: "After some interest", detail: "Halfway down a page, or on the second page, not on arrival." },
              { text: "Easy to close", detail: "A clear X, large enough for a thumb." },
              { text: "Once", detail: "If they close it, leave them alone for a month or so." },
              { text: "Not on booking or contact pages", detail: "Never interrupt somebody who is about to enquire." },
              { text: "Small on phones", detail: "Google can treat popups that cover the content on arrival as a poor experience." },
            ],
          },
        ],
      },
      {
        id: "the-words",
        label: "The words",
        title: "The words: before and after",
        blocks: [
          { type: "callout", label: "Weak", text: ["“Subscribe to our newsletter for the latest updates and offers!”"] },
          {
            type: "callout",
            label: "Better",
            text: [
              "“Comparing solar quotes? Get the one-page sheet our engineers use. We will also send two or three tips over the next fortnight. Leave whenever you like.”",
            ],
          },
          { type: "p", text: "The second says what they get, why it is useful and what will follow." },
        ],
      },
      {
        id: "the-next-hour",
        label: "The next hour",
        title: "The next hour: do not let it end there",
        blocks: [
          {
            type: "p",
            text: "Send the file at once, with one question: “Which stage are you at: just looking, comparing quotes or ready for a survey?” Put a link on each answer. Those who click “ready” go to sales today, and the rest receive the emails that suit them. That single click separates your list better than a long form would.",
          },
        ],
      },
      {
        id: "measure-it",
        label: "Measure it",
        title: "Measure it: clients, not sign-ups",
        blocks: [
          {
            type: "p",
            text: "Count sign-ups, but judge by how many book within 90 days. A popup offering a prize will collect hundreds of addresses and no customers. If the number of direct enquiries falls after you add one, it is getting in the way.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What is a good popup sign-up rate?",
        a: "It depends on the traffic and the offer. Compare your own versions, and prefer the one that brings booked calls.",
      },
      { q: "Do I need a designed PDF?", a: "No. One clear page is better than a 30-page ebook. People want the answer, not the document." },
    ],
    related: [
      {
        href: "/insights/email-marketing-for-service-businesses",
        anchor: "Email Marketing for Service Businesses: Why It Works",
        note: "What to send after they join.",
      },
      { href: "/resources", anchor: "Free guides and checklists", note: "Our own free guides and checklists." },
      { href: "/services/conversion", anchor: "Landing pages and conversion", note: "Pages and capture that bring enquiries." },
    ],
    sources: [
      {
        title: "Avoid intrusive interstitials and dialogs",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/appearance/avoid-intrusive-interstitials",
      },
    ],
    cta: {
      title: "What would your buyer happily download?",
      body: "Tell us the question customers ask most. We will turn it into a one-page offer.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "leads-who-did-not-book-follow-up",
    title: "They Filled In Your Form but Never Booked: What Should You Send?",
    metaTitle: "Leads Who Did Not Book: Follow-Up Emails",
    description: "Follow up leads who filled a form but did not book, using five messages in 14 days. Includes sample emails, when to call and how to close politely.",
    category: "Email marketing",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Send five short messages over about two weeks, each removing one reason for not booking: they forgot, had a question, were unsure about you, were not ready or chose someone else. Make each one easy to answer in a word. Then close the file politely. Many replies come from that last message.",
    ],
    sections: [
      {
        id: "first-check-yourself",
        label: "First, check yourself",
        title: "First, check yourself: was it really their silence?",
        blocks: [
          {
            type: "p",
            text: "Look at how quickly you answered. If the first reply took a day, begin with an apology and not a sequence. Check too that your booking link works on a phone, and that your emails do not go to spam.",
          },
        ],
      },
      {
        id: "the-sequence",
        label: "The sequence",
        title: "The sequence: five messages, five reasons",
        blocks: [
          {
            type: "table",
            caption: "Follow-up for leads who did not book",
            rowHeader: "Day",
            columns: ["They may be thinking", "Send"],
            rows: [
              { label: "0", cells: ["“I will do it later”", "Two suggested times and a booking link"] },
              { label: "2", cells: ["“I have one question first”", "“Is it price, timing or something else?”"] },
              { label: "5", cells: ["“Are they any good?”", "One project like theirs, in three sentences"] },
              { label: "9", cells: ["“Not right now”", "“Shall I come back to you next month?”"] },
              { label: "14", cells: ["“I chose someone else”", "A polite close"] },
            ],
          },
        ],
      },
      {
        id: "two-to-copy",
        label: "Two to copy",
        title: "Two to copy: change the details, keep the length",
        blocks: [
          {
            type: "callout",
            label: "Day 2",
            text: [
              "“Hi Sara, before booking most people ask us about price, how long it takes or whether we have done it before. Which is it for you? Reply with one word and I will send a straight answer. Hamza”",
            ],
          },
          {
            type: "callout",
            label: "Day 14",
            text: [
              "“Hi Sara, I have not heard back, so I will close your request today. If you chose somebody else, I hope it goes well. If the timing was wrong, reply ’later’ and I will write in a month.”",
            ],
          },
          { type: "p", text: "Neither says “just following up”. Neither pretends that a discount is about to end." },
        ],
      },
      {
        id: "mix-channels",
        label: "Mix channels",
        title: "Mix channels, without chasing",
        blocks: [
          {
            type: "p",
            text: "Use email for the examples and WhatsApp or a call for the first question. Do not send the same words on both. If they said on the form that they prefer WhatsApp, respect it. Stop everything as soon as they book, reply or ask you to stop, which means your booking calendar and your email tool must be connected.",
          },
        ],
      },
      {
        id: "after-day-14",
        label: "After day 14",
        title: "After day 14: sort them, do not delete them",
        blocks: [
          {
            type: "checklist",
            label: "After day 14",
            items: [
              { text: "“Later”", detail: "A reminder for the month they gave you." },
              { text: "No answer", detail: "The monthly email, if they agreed to it." },
              { text: "Chose a rival", detail: "Ask why, once. Then a friendly note after six months." },
              { text: "Wrong fit", detail: "Close it and tell whoever runs your ads." },
            ],
          },
          {
            type: "p",
            text: "Every quarter, look at how many clients came from people who did not book in the first two weeks. That number is what the sequence is worth.",
          },
        ],
      },
    ],
    faqs: [
      { q: "How many times should I follow up?", a: "Five thoughtful messages in two weeks is reasonable for most services. Twenty is harassment." },
      { q: "Should these emails be automatic?", a: "The timing, yes. But they should come from a real person who sees the replies and answers them." },
    ],
    related: [
      {
        href: "/insights/how-to-automate-lead-follow-up",
        anchor: "How to Automate Lead Follow-Up and Reduce Response Time",
        note: "Setting this up in your CRM.",
      },
      {
        href: "/insights/booking-page-no-show-reduction",
        anchor: "Reduce No-Shows on Booked Sales Calls",
        note: "For people who book but do not attend.",
      },
      { href: "/services/automation-revenue-systems", anchor: "CRM and marketing automation", note: "Follow-up systems we build." },
    ],
    sources: [{ title: "Email sender guidelines", publisher: "Gmail Help", url: "https://support.google.com/mail/answer/81126" }],
    cta: {
      title: "How many leads never booked last month?",
      body: "Bring the list. We will write the five messages and connect them to your calendar.",
      label: "Book a Free Strategy Call",
    },
  },
  {
    slug: "custom-patch-quote-follow-up-emails",
    title: "How Should a Custom Patch Business Follow Up Its Quotes?",
    metaTitle: "Custom Patch Quote Follow-Up: What to Send",
    description: "Win more custom patch orders after the quote: digital proof first, answers on minimums, backing and dates, then a reorder reminder. With a 21-day sequence.",
    category: "Email marketing",
    eyebrow: "Buyer’s guide",
    author: "organization",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    answer: [
      "Follow up with something the buyer can see. Send the quote with a digital proof of their own design, then answer the usual doubts about minimum quantity, backing, colours and delivery date. Most patch buyers have a deadline, such as an event, a season or a uniform issue, so plan every message around that date instead of your own calendar.",
    ],
    sections: [
      {
        id: "know-the-buyer",
        label: "Know the buyer",
        title: "Know the buyer: four orders, four deadlines",
        blocks: [
          {
            type: "table",
            caption: "Custom patch buyers and what they need",
            rowHeader: "Buyer",
            columns: ["Deadline", "Main question"],
            rows: [
              { label: "Sports club or school", cells: ["Start of the season", "Can we order only 50?"] },
              { label: "Clothing brand", cells: ["Collection launch", "Will every batch match?"] },
              { label: "Security, fire or work uniform", cells: ["Issue date", "Will it survive washing?"] },
              { label: "Event or motorcycle club", cells: ["The day itself", "Will it arrive in time?"] },
            ],
          },
          { type: "p", text: "Ask for the date in your first reply. Without it, you cannot follow up sensibly." },
        ],
      },
      {
        id: "21-days",
        label: "21 days",
        title: "21 days: A sequence built on the proof",
        blocks: [
          {
            type: "list",
            items: [
              "**Same day:** quote, digital proof, and what you assumed about size, backing and thread count.",
              "**Day 2:** “Is anything on the proof wrong?” People reply to correct a picture.",
              "**Day 5:** a photo of a similar finished patch, close up, with the edge visible.",
              "**Day 9:** the last safe order date. “To have these by 14 March, we would need approval by 20 February.”",
              "**Day 14:** an alternative: a smaller quantity, or a simpler edge at a lower price.",
              "**Day 21:** “Shall I keep the design on file?”",
            ],
          },
          { type: "p", text: "Leave out day 14 if the date is still comfortable. Never invent a deadline." },
        ],
      },
      {
        id: "save-the-sale",
        label: "Save the sale",
        title: "Save the sale: when the price is the problem",
        blocks: [
          {
            type: "p",
            text: "Do not begin with a discount. Show what changes the price: fewer colours, a smaller size, a merrowed instead of a laser-cut edge, or 100 pieces in place of 50. Two options side by side keep the conversation about the patch. “Can you do better?” keeps it about you.",
          },
        ],
      },
      {
        id: "after-delivery",
        label: "After delivery",
        title: "After delivery: where patch businesses really earn",
        blocks: [
          {
            type: "checklist",
            label: "After delivery",
            items: [
              { text: "A week later", detail: "“Did they arrive as expected?” Ask for a photo in use." },
              { text: "Two weeks later", detail: "Ask for a review, if they were happy." },
              { text: "Before next season", detail: "“Your design is on file. Same again, or a new year on it?”" },
              { text: "Keep the approved file and thread colours", detail: "So a reorder takes one reply." },
            ],
          },
          { type: "p", text: "A returning club needs no advertising and no new artwork." },
        ],
      },
    ],
    faqs: [
      {
        q: "How soon should a patch quote be sent?",
        a: "The same working day for standard types. If artwork needs cleaning up, send the price now and the proof tomorrow.",
      },
      {
        q: "Should we charge for digital proofs?",
        a: "Many suppliers include one or two rounds. If you redraw complicated artwork, say in advance what is free and what is not.",
      },
    ],
    related: [
      { href: "/custom-patches", anchor: "Custom patch RFQs", note: "Qualified RFQs for custom patch businesses." },
      {
        href: "/insights/b2b-quote-form-artwork-upload",
        anchor: "Should Your B2B Quote Form Require an Artwork Upload?",
        note: "Should the form require artwork?",
      },
      { href: "/insights/rfq-to-quote-turnaround-exporter", anchor: "RFQ to Quote: How Fast Should an Exporter Reply?", note: "Quoting faster." },
    ],
    cta: {
      title: "Quotes going out and nothing coming back?",
      body: "Bring your last 20 quotes. We will find where buyers stop and write the follow-up around their dates.",
      label: "Book a Free Strategy Call",
    },
  },
];
