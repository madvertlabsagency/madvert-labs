import "server-only";
import { csvCell as cell } from "@/lib/csv";
import { db, dbDriver } from "@/onboarding/server/db";
import { SURVEY_COLUMNS, type SurveyId, type SurveyResponse } from "./surveys";

export async function listSurveyResponses(survey: SurveyId): Promise<SurveyResponse[]> {
  if (dbDriver() === "unconfigured") return [];
  const rows = await db().find<SurveyResponse>("survey_responses", { survey });
  return rows.sort((a, b) => b.submittedAt.localeCompare(a.submittedAt));
}

export function surveyCsv(rows: SurveyResponse[]) {
  const head = SURVEY_COLUMNS.map((c) => cell(c.label)).join(",");
  return [head, ...rows.map((r) => SURVEY_COLUMNS.map((c) => cell(r[c.key])).join(","))].join("\r\n");
}
