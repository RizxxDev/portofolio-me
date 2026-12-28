import { EXPERIENCE_HEADER, EXPERIENCE_ITEMS } from "@/data/experience";

export function ExperienceLedger() {
  return (
    <section
      id="perjalanan"
      aria-labelledby="perjalanan-h"
      className="mx-auto w-full max-w-[960px] px-6 py-24 md:py-28"
    >
      <h2
        id="perjalanan-h"
        className="m-0 font-normal text-[clamp(26px,3.2vw,40px)] leading-[1.15] tracking-[-0.015em] text-[#efece6]"
      >
        {EXPERIENCE_HEADER.heading}
      </h2>

      <ol className="m-0 mt-10 list-none border-t border-[rgba(239,236,230,0.11)] p-0">
        {EXPERIENCE_ITEMS.map((item) => (
          <li
            key={item.id}
            className="grid grid-cols-1 gap-2 border-b border-[rgba(239,236,230,0.11)] py-7 md:grid-cols-[11rem_1fr] md:gap-8"
          >
            <div className="text-[14px] tabular-nums text-[#969086]">
              {item.period}
            </div>

            <div>
              <h3 className="m-0 font-normal text-[20px] leading-[1.25] text-[#efece6]">
                {item.role}
              </h3>
              <p className="m-0 mt-1 text-[14px] text-[#969086]">
                {item.company}
              </p>
              <p className="m-0 mt-3 max-w-[56ch] text-[15px] leading-[1.65] text-[#b4aea4]">
                {item.focus}
              </p>
              <p className="m-0 mt-2 max-w-[56ch] text-[14px] leading-[1.65] text-[#969086]">
                {item.lesson}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
