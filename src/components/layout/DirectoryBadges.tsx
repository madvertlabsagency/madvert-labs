/* eslint-disable @next/next/no-img-element -- the directories look for their own image URLs when they check the badge. */

/**
 * Verification badges from the directories that list Madvert Labs.
 * Both check this markup on the live site: keep the hrefs, image URLs and the data attribute as
 * issued, and never add nofollow. Yaeris re-checks every two weeks and turns the website link on
 * our listing off if its badge is gone.
 */
export function DirectoryBadges() {
  return (
    <ul aria-label="Directory listings" className="mt-14 flex flex-wrap items-center gap-4">
      <li>
        <a
          href="https://techbehemoths.com/company/madvert-labs"
          target="_blank"
          rel="noopener"
          data-techbehemoths-verification=""
          className="flex h-[52px] items-center rounded-[10px] border border-line bg-white px-3.5"
        >
          <img
            src="https://cdn.techbehemoths.com/public/static/validation/tb-verified-logo.svg"
            alt="TechBehemoths Verification"
            width={111}
            height={36}
            loading="lazy"
          />
        </a>
      </li>
      <li>
        <a
          href="https://listing.yaeris.com/company/madvert-labs?utm_source=trust_badge&utm_medium=referral&utm_campaign=yaeris_directory"
          target="_blank"
          rel="noopener"
          className="flex h-[52px] items-center gap-2 rounded-[10px] border border-[#232833] bg-[#0b0f14] px-3.5"
        >
          <img src="https://listing.yaeris.com/yaeris-logo-white.png" alt="Yaeris Directory" className="h-5 w-auto" loading="lazy" />
          <span className="text-[12px] font-semibold text-white">Verified listing</span>
        </a>
      </li>
    </ul>
  );
}
