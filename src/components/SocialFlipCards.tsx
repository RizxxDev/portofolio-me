import { SOCIAL_ACCOUNTS, SOCIAL_HEADER } from "@/data/socials";
import { FlipCard } from "@/components/FlipCard";

export function SocialFlipCards() {
  return (
    <section
      id="sosial"
      aria-labelledby="soc-h"
      className="border-t border-white/[0.09] bg-[#09090b]"
    >
      <div className="mx-auto w-full max-w-[960px] px-6 py-24 text-center min-[720px]:py-28">
        <h2
          id="soc-h"
          className="mx-auto my-0 max-w-[20ch] text-balance font-display text-[clamp(28px,3.6vw,40px)] font-medium leading-[1.15] tracking-[-0.02em] text-[#fafafa]"
        >
          {SOCIAL_HEADER.heading}
        </h2>
        <p className="mx-auto mt-4 mb-0 max-w-[46ch] text-[16px] text-[#9898a2]">
          {SOCIAL_HEADER.description}
        </p>

        <div className="mt-12 flex flex-wrap justify-center gap-6">
          {SOCIAL_ACCOUNTS.map((account) => (
            <FlipCard key={account.id} account={account} />
          ))}
        </div>

        <p className="mt-8 mb-0 text-[13px] text-[#9898a2]">
          {SOCIAL_HEADER.hint}
        </p>
      </div>
    </section>
  );
}
