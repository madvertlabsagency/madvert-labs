import { z } from "zod";

/** Form options and validation for /solar-leads, shared by the page and POST /api/solar-lead. */
export const BUSINESS_TYPES = ["Residential solar", "Commercial and industrial solar", "Farm and agricultural solar", "Solar and battery storage", "Roofing and solar", "Solar sales organization", "Solar brand or distributor", "Other"] as const;
export const MARKETS = ["USA", "Canada", "UK", "Europe", "Australia", "UAE", "Other GCC", "Pakistan", "Other"] as const;
export const INSTALLS = ["Under 5", "5 to 15", "15 to 40", "40 to 100", "100+"] as const;
export const SOURCES_NOW = ["We buy shared leads", "Meta lead forms", "Our own website", "Door to door", "Referrals", "Google Ads"] as const;
export const PROBLEMS = ["Leads do not pick up", "Renters and people who cannot buy", "Too many companies call the same person", "Good quotes go quiet", "Not enough leads"] as const;
export const BUDGETS = ["Not running ads yet", "Under $3,000", "$3,000 to $10,000", "$10,000 to $30,000", "$30,000+"] as const;
export const ROLES = ["Founder / Owner", "CEO / Managing Director", "Sales or Marketing Head", "Other"] as const;
export const NEEDS = ["Video ads and media buying", "Landing page and funnel", "Email, SMS and WhatsApp follow-up", "SEO and AI search", "All of it, run for me"] as const;

const short = (max: number) => z.string().trim().max(max);
const name = short(120).min(2, "Please enter your name.");
const email = z.email("Please enter a valid email.").max(200);
const phone = short(40).refine((v) => v.replace(/\D/g, "").length >= 7, "Please enter your phone number.");

export const applicationSchema = z.object({
  businessTypes: z.array(z.enum(BUSINESS_TYPES)).min(1, "Select at least one."),
  markets: z.array(z.enum(MARKETS)).min(1, "Select at least one market."),
  installs: z.enum(INSTALLS, "Select the closest number."),
  leadSources: z.array(z.enum(SOURCES_NOW)).min(1, "Select at least one."),
  problem: z.enum(PROBLEMS, "Select the closest one."),
  adBudget: z.enum(BUDGETS, "Select one."),
  fullName: name,
  role: z.enum(ROLES, "Select your role."),
  businessName: short(160).min(2, "Please enter your business name."),
  website: short(300).min(3, "Please enter your website or social page."),
  email,
  phone,
});

export const popupSchema = z.object({
  fullName: name,
  email,
  phone,
  needs: z.array(z.enum(NEEDS)).min(1, "Select at least one."),
});
