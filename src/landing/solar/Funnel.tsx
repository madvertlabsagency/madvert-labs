"use client";

import Image from "next/image";
import { BookingPanel as Booking, type FormStep, LeadPopup as Popup, Pick, Text } from "../Funnel";
import { applicationSchema, BUDGETS, BUSINESS_TYPES, INSTALLS, MARKETS, NEEDS, popupSchema, PROBLEMS, ROLES, SOURCES_NOW } from "./options";

const INITIAL = { businessTypes: [], markets: [], installs: "", leadSources: [], problem: "", adBudget: "", fullName: "", role: "", businessName: "", website: "", email: "", phone: "" };
const PHONE = "+1 512 000 0000";

const STEPS: FormStep[] = [
  {
    title: "Your business",
    keys: ["businessTypes", "markets", "installs"],
    fields: (f) => (
      <>
        <Pick f={f} k="businessTypes" label="What kind of solar business do you run?" options={BUSINESS_TYPES} multi />
        <Pick f={f} k="markets" label="Where do you install?" options={MARKETS} multi cols="grid-cols-2 sm:grid-cols-3" />
        <Pick f={f} k="installs" label="How many installs a month?" options={INSTALLS} cols="grid-cols-2 sm:grid-cols-3" />
      </>
    ),
  },
  {
    title: "Your leads",
    keys: ["leadSources", "problem", "adBudget"],
    fields: (f) => (
      <>
        <Pick f={f} k="leadSources" label="Where do your leads come from now?" options={SOURCES_NOW} multi />
        <Pick f={f} k="problem" label="What is the biggest problem right now?" options={PROBLEMS} />
        <Pick f={f} k="adBudget" label="What do you spend on leads and ads per month?" options={BUDGETS} cols="grid-cols-2 sm:grid-cols-3" />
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
        <Text f={f} k="website" label="Website or social page" placeholder="yoursolar.com" />
        <Pick f={f} k="role" label="Your role" options={ROLES} cols="grid-cols-2" />
      </>
    ),
  },
];

export function BookingPanel() {
  return <Booking schema={applicationSchema} initial={INITIAL} steps={STEPS} callTitle="Book your solar strategy call with Madvert Labs" />;
}

export function LeadPopup() {
  return (
    <Popup
      schema={popupSchema}
      storageKey="mv_solar_popup"
      title="Build your solar client acquisition funnel with Madvert Labs"
      text="Tell us which part you need. We will show you what it looks like for your company on a free call."
      needs={NEEDS}
      phonePlaceholder={PHONE}
      art={
        <div className="sun-sky relative hidden place-items-center overflow-hidden md:grid" aria-hidden>
          <Image src="/solar-leads/icon-sun.webp" alt="" width={320} height={320} sizes="128px" className="absolute right-6 top-8 h-28 w-28" />
          <Image src="/solar-leads/home-day.webp" alt="" width={1300} height={892} sizes="480px" className="w-[118%] max-w-none" />
        </div>
      }
    />
  );
}
