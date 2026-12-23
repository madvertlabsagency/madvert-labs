import { createLeadRoute } from "@/integrations/landing-lead";
import { applicationSchema, popupSchema } from "@/landing/solar/options";

/** Leads from /solar-leads. CRM tags: `solar-application` and `solar-popup`. */
export const POST = createLeadRoute({
  niche: "solar",
  label: "Solar",
  path: "/solar-leads",
  api: "solar-lead",
  application: applicationSchema,
  popup: popupSchema,
  describeApplication: (a) => ({
    role: a.role,
    business_type: a.businessTypes.join(", "),
    markets: a.markets.join(", "),
    installs_per_month: a.installs,
    leads_come_from: a.leadSources.join(", "),
    biggest_problem: a.problem,
    monthly_ad_spend: a.adBudget,
  }),
  describePopup: (p) => ({ needs: p.needs.join(", ") }),
});
