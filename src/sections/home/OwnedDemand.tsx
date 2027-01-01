import { AuthorityStory } from "./AuthorityStory";
import { DemandStory } from "./DemandStory";

export function OwnedDemand() {
  return (
    <section className="section overflow-x-clip" aria-labelledby="owned-title">
      <div className="container-x">
        <h2 id="owned-title" data-reveal className="t-h1 max-w-[980px] !text-[clamp(30px,3.6vw,50px)]">
          If Switching Off Your Ads Switches Off Your Business, You Do Not Own Demand. <span className="t-grad">You Are Renting It.</span>
        </h2>
        <div className="mt-10">
          <DemandStory />
        </div>
      </div>
      <AuthorityStory />
    </section>
  );
}
