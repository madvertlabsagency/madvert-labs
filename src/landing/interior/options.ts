import { z } from "zod";

/** Form options and validation for /interior-design, shared by the page and POST /api/interior-lead. */
export const BUSINESS_TYPES = [
  "Residential interior design",
  "Luxury villas and apartments",
  "Commercial and office fit-out",
  "Turnkey fit-out contractor",
  "Renovation and remodeling",
  "Kitchens, joinery and furniture",
  "Architecture and interiors",
  "Other",
] as const;
export const MARKETS = ["UAE", "Saudi Arabia", "Other GCC", "USA", "UK", "Canada", "Europe", "Pakistan", "Other"] as const;
export const PROJECT_VALUES = ["Under $10k", "$10k to $30k", "$30k to $100k", "$100k to $300k", "$300k+"] as const;
export const PROBLEMS = [
  "Leads come in, but they are not serious",
  "Not enough inquiries",
  "Leads go quiet after the first reply",
  "We depend on referrals",
  "We never ran ads properly",
] as const;
export const BUDGETS = ["Not running ads yet", "Under $1,000", "$1,000 to $3,000", "$3,000 to $10,000", "$10,000+"] as const;
export const ROLES = ["Founder / Owner", "CEO / Managing Director", "Marketing Head", "Other"] as const;
export const NEEDS = ["Video ads and media buying", "Landing page and funnel", "Email and WhatsApp follow-up", "SEO and AI search", "All of it, run for me"] as const;

const short = (max: number) => z.string().trim().max(max);
const name = short(120).min(2, "Please enter your name.");
const email = z.email("Please enter a valid email.").max(200);
const phone = short(40).refine((v) => v.replace(/\D/g, "").length >= 7, "Please enter your phone or WhatsApp number.");

export const applicationSchema = z.object({
  businessTypes: z.array(z.enum(BUSINESS_TYPES)).min(1, "Select at least one."),
  markets: z.array(z.enum(MARKETS)).min(1, "Select at least one market."),
  projectValue: z.enum(PROJECT_VALUES, "Select your usual project value."),
  problem: z.enum(PROBLEMS, "Select the closest one."),
  adBudget: z.enum(BUDGETS, "Select one."),
  fullName: name,
  role: z.enum(ROLES, "Select your role."),
  businessName: short(160).min(2, "Please enter your business name."),
  website: short(300).min(3, "Please enter your website or Instagram."),
  email,
  phone,
});
export type Application = z.infer<typeof applicationSchema>;

export const popupSchema = z.object({
  fullName: name,
  email,
  phone,
  needs: z.array(z.enum(NEEDS)).min(1, "Select at least one."),
});
export type PopupAnswers = z.infer<typeof popupSchema>;
