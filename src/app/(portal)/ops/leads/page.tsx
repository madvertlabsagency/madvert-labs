import type { Metadata } from "next";
import { connection } from "next/server";
import { leadAnswers, leadCampaign, leadSource, listLeads } from "@/leads/store";
import { dbDriver } from "@/onboarding/server/db";
import { requireOpsPage } from "@/onboarding/server/ops";
import { LeadStage } from "@/onboarding/ui/ops/LeadStage";
import { OpsShell } from "@/onboarding/ui/ops/OpsKit";

export const metadata: Metadata = { title: "Leads · Operations" };

const COLUMNS = ["Date", "Person", "Business", "Stage", "Source", "Answers", "Campaign"];

/** Every website lead, newest first, from the site's own database. */
export default async function OpsLeads() {
  await connection();
  const user = await requireOpsPage();
  const leads = await listLeads();
  const fmt = (iso: string) => new Date(iso).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Karachi" });

  return (
    <OpsShell user={user}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-bold tracking-tight">Website leads</h1>
          <p className="mt-2 text-[14px] text-[var(--ob-ink-2)]">
            {leads.length} {leads.length === 1 ? "lead" : "leads"} from the forms, guides and free tools. Calls booked on the calendar are not here yet, so mark them under Stage: it starts and stops the emails. Times in Pakistan time.
          </p>
        </div>
        {leads.length ? (
          <a href="/ops/leads/export" className="rounded-full bg-[linear-gradient(100deg,#00b4ff,#00e5ff)] px-5 py-2.5 text-[14px] font-semibold text-[#0a0f1c]">
            Download CSV
          </a>
        ) : null}
      </div>
      {dbDriver() === "unconfigured" ? <p className="mt-6 rounded-xl border border-[var(--ob-line)] p-4 text-[14px]">Lead storage needs DATABASE_URL (Postgres).</p> : null}

      {leads.length ? (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-[var(--ob-line)]">
          <table className="w-full min-w-[1300px] text-left text-[13.5px]">
            <caption className="sr-only">Website leads, newest first</caption>
            <thead className="bg-[var(--ob-card)] text-[12px] uppercase tracking-[0.1em] text-[var(--ob-ink-3)]">
              <tr>
                {COLUMNS.map((c) => (
                  <th key={c} scope="col" className="px-4 py-3 font-semibold">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {leads.map((l) => (
                <tr key={l.id} className="border-t border-[var(--ob-line)] align-top">
                  <td className="whitespace-nowrap px-4 py-3">{fmt(l.submittedAt)}</td>
                  <td className="px-4 py-3">
                    <span className="block font-semibold">{l.contact.name}</span>
                    <a className="block underline" href={`mailto:${l.contact.email}`}>
                      {l.contact.email}
                    </a>
                    {l.contact.phone ? (
                      <a className="block underline" href={`tel:${l.contact.phone.replace(/[^\d+]/g, "")}`}>
                        {l.contact.phone}
                      </a>
                    ) : null}
                  </td>
                  <td className="max-w-[240px] break-words px-4 py-3">
                    {l.contact.business}
                    {l.contact.website ? <span className="block text-[var(--ob-ink-2)]">{l.contact.website}</span> : null}
                  </td>
                  <td className="px-4 py-3">
                    <LeadStage id={l.id} person={l.contact.name ?? l.contact.email} stage={l.stage} />
                  </td>
                  <td className="max-w-[200px] px-4 py-3">{leadSource(l)}</td>
                  <td className="max-w-[420px] whitespace-pre-wrap break-words px-4 py-3">
                    {leadAnswers(l).map(([k, v]) => (
                      <span key={k} className="block">
                        <span className="text-[var(--ob-ink-3)]">{k}:</span> {v}
                      </span>
                    ))}
                  </td>
                  <td className="max-w-[200px] break-words px-4 py-3">{leadCampaign(l)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="mt-8 text-[14px] text-[var(--ob-ink-2)]">No leads saved yet. New ones appear here as soon as someone sends a form.</p>
      )}
    </OpsShell>
  );
}
