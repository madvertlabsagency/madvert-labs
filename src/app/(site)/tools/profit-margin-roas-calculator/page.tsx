import type { Metadata } from "next";
import { ArticleTemplate } from "@/components/article/ArticleTemplate";
import { ProfitCalculator } from "@/components/tools/ProfitCalculator";
import type { Article } from "@/content/articles";
import { pageMetadata } from "@/lib/seo";
import { PROFIT_PATH } from "@/tools/profit/profit";

const path = PROFIT_PATH;

/* Copy rule: the worked example uses round, illustrative numbers and must match the calculator's example. */
const page: Article = {
  slug: "profit-margin-roas-calculator",
  path,
  title: "Profit Margin and ROAS Calculator",
  metaTitle: "Profit Margin Calculator with Break-Even ROAS",
  description:
    "Free profit margin and ROAS calculator for online stores: enter price, cost, delivery, fees and returns to get your margin, break-even ROAS and profit after ads.",
  eyebrow: "Free Tool",
  answer: [
    "Profit margin is the share of the selling price left after costs. Break-even ROAS is the return on ad spend at which an order neither makes nor loses money, and it equals the selling price divided by what each order leaves before advertising.",
    "This calculator works out both from your own numbers, including delivery, fees and returned cash on delivery orders. The results are free; the full report shows which change would lift your profit most and comes as a PDF.",
  ],
  author: "founder",
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
  crumbs: [
    { name: "Insights", path: "/insights" },
    { name: "Profit Margin and ROAS Calculator", path },
  ],
  sections: [
    {
      id: "formulas",
      label: "Formulas",
      title: "How to calculate profit margin and break-even ROAS",
      blocks: [
        {
          type: "list",
          items: [
            "**Gross profit margin** = (selling price − product cost) ÷ selling price × 100.",
            "**Markup** = (selling price − product cost) ÷ product cost × 100.",
            "**ROAS** = revenue from ads ÷ ad spend.",
            "**Break-even ROAS** = selling price ÷ what is left per order after product cost, delivery, fees and returns.",
          ],
        },
        {
          type: "p",
          text: "Margin and markup are easy to mix up. A product bought for 2,000 and sold for 5,000 has a markup of 150% but a margin of 60%. Use margin when you plan ad budgets, because ROAS is also measured against the selling price.",
        },
      ],
    },
    {
      id: "example",
      label: "Example",
      title: "Example: break-even ROAS for a cash on delivery store",
      blocks: [
        {
          type: "callout",
          label: "Example",
          text: ["Round, illustrative numbers, not client results. Choose “Load the example numbers” in the calculator to see the same figures."],
        },
        {
          type: "table",
          caption: "Example: one product sold with cash on delivery",
          rowHeader: "Figure",
          columns: ["Amount", "Working"],
          rows: [
            { label: "Selling price", cells: ["PKR 5,000", "Product cost is PKR 2,000"] },
            { label: "Gross profit margin", cells: ["60.0%", "(5,000 − 2,000) ÷ 5,000"] },
            { label: "Profit on delivered orders", cells: ["PKR 2,610", "90% delivered × (5,000 − 2,000 − 2% fee)"] },
            { label: "Delivery and returns", cells: ["PKR 320", "300 delivery + 10% returned × 200"] },
            { label: "Left per order before ads", cells: ["PKR 2,290", "2,610 − 320"] },
            { label: "Break-even ROAS", cells: ["2.19x", "5,000 ÷ 2,290, rounded up"] },
            { label: "ROAS for 10% profit", cells: ["2.80x", "5,000 ÷ (2,290 − 500), rounded up"] },
          ],
        },
        {
          type: "p",
          text: "On gross margin alone, this store would think it breaks even at 1.67x. Delivery, fees and returns move the real figure to 2.19x, so a campaign at 2x looks profitable in the ad account while it loses money.",
        },
      ],
    },
    {
      id: "good-roas",
      label: "Good ROAS",
      title: "What is a good ROAS?",
      blocks: [
        {
          type: "p",
          text: "A good ROAS is any figure above your own break-even that still leaves the profit you want. A store with a high margin can grow at a ROAS that would close a store with a thin one, so another company's number tells you little.",
        },
        {
          type: "p",
          text: "Compare the figure from the ad account with your store's delivered orders as well. Ad platforms count an order when it is placed, and they can claim sales that would have happened anyway. The guide to [delivered-order ROAS](/insights/cod-performance-marketing-delivered-order-roas) shows how to check this for cash on delivery.",
        },
      ],
    },
    {
      id: "improve",
      label: "Improving profit",
      title: "How to lower your break-even ROAS",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "**Sell more per order.** Bundles and add-ons spread one delivery charge and one ad click over more revenue.",
            "**Reduce refused orders.** Confirm cash on delivery orders on WhatsApp before dispatch.",
            "**Test the price.** A small increase goes almost entirely to profit when demand holds.",
            "**Negotiate the largest cost.** Work on product or courier rates before small savings elsewhere.",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "What is the difference between profit margin and ROAS?",
      a: "Profit margin shows what share of a sale you keep after costs. ROAS shows how much revenue each unit of ad spend brings in. You need both: the margin decides how high the ROAS has to be before ads make money.",
    },
    {
      q: "What does a break-even ROAS of 2.5 mean?",
      a: "It means ads must bring in 2.5 in revenue for every 1 spent just to cover costs. Below 2.5 each order loses money, and above it each order adds profit.",
    },
    {
      q: "Why do returns change my break-even ROAS?",
      a: "The ad account counts a returned order as revenue, but you receive nothing for it and still pay for delivery. The orders that are delivered have to cover that loss, so the ROAS you need goes up.",
    },
    {
      q: "Should I include salaries and rent?",
      a: "Leave them out here. This calculator covers costs that change with each order. Set your target ROAS above break-even so the profit from orders can pay the fixed costs.",
    },
    {
      q: "Are my numbers stored?",
      a: "Not while you use the calculator, because the sums run in your browser. If you ask for the full report, your name, contact details, price, ad spend and main results go to the Madvert Labs team so we can follow up. See the [privacy policy](/privacy).",
    },
  ],
  related: [
    { href: "/services/performance-marketing", anchor: "Performance marketing", note: "Paid campaigns managed against profit, not only revenue." },
    { href: "/industries/ecommerce", anchor: "Marketing for e-commerce brands", note: "How Madvert Labs works with online stores." },
    { href: "/insights/cod-performance-marketing-delivered-order-roas", anchor: "Delivered-order ROAS for cash on delivery stores", note: "Measure ads on orders that were actually delivered." },
    { href: "/services/meta-ads", anchor: "Meta Ads", note: "Facebook and Instagram campaigns for sales and leads." },
    { href: "/tools/cost-per-qualified-lead-calculator", anchor: "Cost per qualified lead calculator", note: "The matching tool for businesses that sell through enquiries." },
    { href: "/tools/free-seo-audit", anchor: "Free SEO audit tool", note: "See what stops Google and AI search from finding your store." },
  ],
  cta: {
    title: "Want Ads That",
    accent: "Clear Your Break-Even?",
    body: "Bring your numbers to a Business Strategy Call. Madvert Labs will look at the margin, the offer and the campaigns together.",
    label: "Book a Free Strategy Call",
  },
};

export const metadata: Metadata = pageMetadata({ title: page.metaTitle, description: page.description, path });

export default function ProfitCalculatorPage() {
  return <ArticleTemplate article={page} afterAnswer={<ProfitCalculator />} bookingContext="profit_calculator" />;
}
