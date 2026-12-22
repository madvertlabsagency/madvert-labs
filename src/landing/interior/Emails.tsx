import Image from "next/image";

/** Four sample emails a homeowner would get after leaving their details, drawn as real email artwork. */

const Mast = () => <p className="py-4 text-center font-semibold tracking-[0.12em] text-[#8a6a2f]">YOUR STUDIO</p>;
const Foot = () => <p className="px-5 pb-5 pt-1 text-center text-[0.72rem] leading-relaxed text-[#75797f]">You asked us for an estimate. Unsubscribe any time.</p>;
const Cta = ({ children }: { children: string }) => <p className="mx-5 my-4 rounded-lg bg-[#17120a] py-3 text-center font-bold text-[#f0c877]">{children}</p>;

const EMAILS = [
  {
    when: "Straight away",
    subject: "Your estimate is ready, Sara",
    job: "Delivers what they came for and offers the meeting.",
    body: (
      <>
        <div className="bg-[#17120a] px-5 py-7 text-white">
          <p className="text-[2rem] font-extrabold leading-[1.02] tracking-tight">Your villa, priced in 2 minutes.</p>
          <p className="mt-4 text-[1.35rem] font-bold text-[#f0c877]">AED 1.5M to 2.6M</p>
        </div>
        <dl className="grid grid-cols-2 gap-3 px-5 pt-5 text-[0.86rem]">
          {[["Size", "3,000 sqft"], ["Scope", "Full turnkey"], ["Finish", "Premium"], ["Start", "1 to 3 months"]].map(([k, v]) => (
            <div key={k} className="border-t border-[#e6ddcb] pt-2">
              <dt className="text-[#6d6a62]">{k}</dt>
              <dd className="font-bold">{v}</dd>
            </div>
          ))}
        </dl>
        <Cta>Go through it with a designer</Cta>
      </>
    ),
  },
  {
    when: "Day 2",
    subject: "What Premium really changes",
    job: "Helps them choose a finish, so the quote does not shock them.",
    body: (
      <>
        <Image src="/interior-design/dubai-living-room.webp" alt="" width={1000} height={521} sizes="320px" className="h-36 w-full object-cover object-[60%_50%]" />
        <p className="px-5 pt-5 text-[1.55rem] font-extrabold leading-[1.05] tracking-tight">Same room. Three finishes. Very different bills.</p>
        <ul className="space-y-2 px-5 pt-4 text-[0.88rem]">
          <li><b>Essential:</b> porcelain floor, laminate joinery</li>
          <li><b>Premium:</b> natural stone, veneer, hidden lighting</li>
          <li><b>Signature:</b> bookmatched marble, custom pieces</li>
        </ul>
        <Cta>See the three rooms</Cta>
      </>
    ),
  },
  {
    when: "Day 6",
    subject: "5 questions to ask before you sign anyone",
    job: "Gives real value, even if they end up hiring somebody else.",
    body: (
      <>
        <div className="bg-[#e9d3a4] px-5 py-7">
          <p className="text-[4.2rem] font-extrabold leading-none tracking-tighter text-[#17120a]">5</p>
          <p className="mt-1 text-[1.45rem] font-extrabold leading-[1.05] tracking-tight">questions that save a renovation.</p>
        </div>
        <ol className="list-decimal space-y-1.5 px-5 pl-10 pt-5 text-[0.88rem]">
          <li>Who is on site every day?</li>
          <li>What is not in this quote?</li>
          <li>Who gets the permits?</li>
          <li>What happens if it runs late?</li>
          <li>Can I visit a finished project?</li>
        </ol>
        <Cta>Read our answers</Cta>
      </>
    ),
  },
  {
    when: "Day 14, then monthly",
    subject: "Still planning the villa?",
    job: "Asks for a one-tap answer. A no is a good answer too.",
    body: (
      <div className="space-y-3 px-5 pt-1 text-[0.95rem] leading-relaxed">
        <p>Hi Sara,</p>
        <p>Most people take months to plan a project like yours, so there is no rush from our side. Where are you with it?</p>
        {["Ready to talk", "Still planning, keep me posted", "Not doing it any more"].map((x) => (
          <p key={x} className="rounded-lg border border-[#cdbd9a] px-3 py-2.5 text-center font-bold">
            {x}
          </p>
        ))}
        <p className="pb-3">
          Omar
          <br />
          Senior designer, Your Studio
        </p>
      </div>
    ),
  },
];

export function Emails() {
  return (
    <ol className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 md:-mx-8 md:px-8 xl:mx-0 xl:grid xl:grid-cols-4 xl:px-0">
      {EMAILS.map((e) => (
        <li key={e.subject} className="flex w-[19rem] shrink-0 snap-center flex-col xl:w-auto">
          <p className="font-bold text-accent">{e.when}</p>
          <p className="mt-1 min-h-[2.6rem] text-[0.95rem] leading-snug text-muted">{e.job}</p>
          <article className="mt-4 flex-1 overflow-hidden rounded-2xl border border-line-strong bg-[#fffaf0] text-[#17120a] shadow-md">
            <p className="border-b border-[#e6ddcb] bg-white px-4 py-3 text-[0.86rem]">
              <span className="block text-[#6d6a62]">Your Studio</span>
              <b>{e.subject}</b>
            </p>
            <Mast />
            {e.body}
            <Foot />
          </article>
        </li>
      ))}
    </ol>
  );
}
