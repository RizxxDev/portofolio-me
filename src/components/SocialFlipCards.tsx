import { SOCIAL_ACCOUNTS, SOCIAL_HEADER } from "@/data/socials";
import { FlipCard } from "@/components/FlipCard";

export function SocialFlipCards() {
  return (
    <section
      id="sosial"
      aria-labelledby="soc-h"
      className="border-t border-white/10 bg-[#09090b]"
    >
      <div className="mx-auto w-full max-w-[960px] px-6 pt-[100px] pb-[120px] text-center">
        <h2
          id="soc-h"
          className="mx-auto my-0 max-w-[20ch] text-balance font-display text-[clamp(28px,4vw,44px)] font-bold leading-[1.1] tracking-[-0.03em]"
        >
          {SOCIAL_HEADER.heading}
        </h2>
        <p className="mx-auto mt-[14px] mb-0 max-w-[46ch] text-[17px] text-[#a1a1aa]">
          {SOCIAL_HEADER.description}
        </p>

        <div className="mt-14 flex flex-wrap justify-center gap-8">
          {SOCIAL_ACCOUNTS.map((account) => (
            <FlipCard key={account.id} account={account} />
          ))}
        </div>

        <p className="mt-7 mb-0 text-[14px] text-[#a1a1aa]">
          {SOCIAL_HEADER.hint}
        </p>
      </div>
    </section>
  );
}
