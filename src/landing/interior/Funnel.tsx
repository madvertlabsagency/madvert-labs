"use client";

import { BookingPanel as Booking, type FormStep, LeadPopup as Popup, Pick, Text } from "../Funnel";
import { applicationSchema, BUDGETS, BUSINESS_TYPES, MARKETS, NEEDS, popupSchema, PROBLEMS, PROJECT_VALUES, ROLES } from "./options";

const INITIAL = { businessTypes: [], markets: [], projectValue: "", problem: "", adBudget: "", fullName: "", role: "", businessName: "", website: "", email: "", phone: "" };
const PHONE = "+971 50 000 0000";

const STEPS: FormStep[] = [
  {
    title: "Your business",
    keys: ["businessTypes", "markets"],
    fields: (f) => (
      <>
        <Pick f={f} k="businessTypes" label="What kind of interior design business do you run?" options={BUSINESS_TYPES} multi />
        <Pick f={f} k="markets" label="Where are your clients?" options={MARKETS} multi cols="grid-cols-2 sm:grid-cols-3" />
      </>
    ),
  },
  {
    title: "Your projects",
    keys: ["projectValue", "problem", "adBudget"],
    fields: (f) => (
      <>
        <Pick f={f} k="projectValue" label="What is a usual project worth to you?" options={PROJECT_VALUES} cols="grid-cols-2 sm:grid-cols-3" />
        <Pick f={f} k="problem" label="What is the biggest problem right now?" options={PROBLEMS} />
        <Pick f={f} k="adBudget" label="What do you spend on ads per month?" options={BUDGETS} cols="grid-cols-2 sm:grid-cols-3" />
      </>
    ),
  },
  {
    title: "Your details",
    keys: ["fullName", "role", "businessName", "website", "email", "phone"],
    fields: (f) => (
      <>
        <div className="grid gap-5 sm:grid-cols-2">
          <Text f={f} k="fullName" label="Your name" autoComplete="name" />
          <Text f={f} k="businessName" label="Business name" autoComplete="organization" />
          <Text f={f} k="email" label="Work email" type="email" autoComplete="email" />
          <Text f={f} k="phone" label="Phone or WhatsApp, with country code" type="tel" autoComplete="tel" placeholder={PHONE} />
        </div>
        <Text f={f} k="website" label="Website or Instagram" placeholder="yourstudio.com or @yourstudio" />
        <Pick f={f} k="role" label="Your role" options={ROLES} cols="grid-cols-2" />
      </>
    ),
  },
];

export function BookingPanel() {
  return <Booking schema={applicationSchema} initial={INITIAL} steps={STEPS} callTitle="Book your interior design strategy call with Madvert Labs" />;
}

export function LeadPopup() {
  return (
    <Popup
      schema={popupSchema}
      storageKey="mv_interior_popup"
      title="Build your client acquisition funnel with Madvert Labs"
      text="Tell us which part you need. We will show you what it looks like for your studio on a free call."
      needs={NEEDS}
      phonePlaceholder={PHONE}
      art={
        <div className="relative hidden overflow-hidden bg-[url(/interior-design/popup-living-room.webp)] bg-cover bg-center md:block" aria-hidden>
          <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/75 via-black/35 to-transparent" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo-dark.webp" alt="" width={640} height={143} className="absolute bottom-6 left-6 h-8 w-auto drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]" />
        </div>
      }
    />
  );
}
