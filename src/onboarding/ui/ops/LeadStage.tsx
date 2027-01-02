"use client";

import { useRouter } from "next/navigation";
import { LEAD_STAGES, type LeadStage as Stage } from "@/leads/stages";
import { Msg, opsCall, useBusy } from "./OpsKit";

/** One lead's stage. Each choice starts or stops emails in Klaviyo, so it asks first. */
export function LeadStage({ id, person, stage }: { id: string; person: string; stage?: Stage }) {
  const router = useRouter();
  const save = useBusy();
  return (
    <div className="w-[190px]">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label={`Stage of ${person}`}>
        {(Object.keys(LEAD_STAGES) as Stage[]).map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={s === stage}
            disabled={save.busy}
            title={LEAD_STAGES[s].effect}
            onClick={async () => {
              if (!window.confirm(`${person}: ${LEAD_STAGES[s].label}?\n\n${LEAD_STAGES[s].effect} This can't be undone in Klaviyo.`)) return;
              const r = await save.run(() => opsCall("lead-stage", { id, stage: s }));
              if (r.ok) router.refresh();
            }}
            className={`rounded-full border px-3 py-1.5 text-[12.5px] font-semibold disabled:opacity-50 ${s === stage ? "border-transparent bg-[linear-gradient(100deg,#00b4ff,#00e5ff)] text-[#0a0f1c]" : "border-[var(--ob-line)] hover:border-[#00b4ff]"}`}
          >
            {LEAD_STAGES[s].label}
          </button>
        ))}
      </div>
      <Msg msg={save.msg} />
    </div>
  );
}
