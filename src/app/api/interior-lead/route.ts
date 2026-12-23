import { createLeadRoute } from "@/integrations/landing-lead";
import { applicationSchema, popupSchema } from "@/landing/interior/options";

/** Leads from /interior-design. CRM tags: `interior-design-application` and `interior-design-popup`. */
export const POST = createLeadRoute({
  niche: "interior-design",
  label: "Interior Design",
  path: "/interior-design",
  api: "interior-lead",
  application: applicationSchema,
  popup: popupSchema,
  describeApplication: (a) => ({
    role: a.role,
    business_type: a.businessTypes.join(", "),
    markets: a.markets.join(", "),
    usual_project_value: a.projectValue,
    biggest_problem: a.problem,
    monthly_ad_spend: a.adBudget,
  }),
  describePopup: (p) => ({ needs: p.needs.join(", ") }),
});
