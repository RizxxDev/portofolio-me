import { WORK_PROJECTS, WORKS_HEADER } from "@/data/works";

export function WorkShowcase() {
  return (
    <section
      id="karya"
      aria-labelledby="karya-h"
      className="border-t border-white/10 bg-[#09090b]"
    >
      <div className="mx-auto w-full max-w-[960px] px-6 pt-[100px] pb-[120px]">
        <div className="max-w-[52ch]">
          <h2
            id="karya-h"
            className="m-0 text-balance font-display text-[clamp(28px,4vw,44px)] font-bold leading-[1.1] tracking-[-0.03em]"
          >
            {WORKS_HEADER.heading}
          </h2>
          <p className="m-0 mt-[14px] text-[17px] leading-[1.6] text-[#a1a1aa]">
            {WORKS_HEADER.description}
          </p>
        </div>

        <ol className="m-0 mt-12 list-none border-t border-white/10 p-0">
          {WORK_PROJECTS.map((project, idx) => {
            const num = String(idx + 1).padStart(2, "0");
            const hasLinks = Boolean(project.demoUrl || project.sourceUrl);

            return (
              <li
                key={project.id}
                className="grid grid-cols-1 gap-4 border-b border-white/10 py-8 min-[720px]:grid-cols-[3rem_1fr_auto] min-[720px]:items-start min-[720px]:gap-8"
              >
                <span
                  aria-hidden="true"
                  className="font-display text-[16px] font-semibold tabular-nums text-[#71717a]"
                >
                  {num}
                </span>

                <div>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="m-0 font-display text-[clamp(20px,3vw,26px)] font-bold leading-[1.2] tracking-[-0.02em] text-[#fafafa]">
                      {project.title}
                    </h3>
                    <span className="text-[13px] tabular-nums text-[#a1a1aa]">
                      {project.year}
                    </span>
                  </div>

                  <p className="m-0 mt-3 max-w-[58ch] text-[16px] leading-[1.7] text-[#c9c9d0]">
                    {project.summary}
                  </p>

                  <ul
                    aria-label={`Teknologi ${project.title}`}
                    className="m-0 mt-4 flex list-none flex-wrap gap-2 p-0"
                  >
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full bg-white/[0.08] px-3 py-[3px] text-[13px] font-medium text-[#e4e4e7]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-3 min-[720px]:justify-end min-[720px]:pt-1">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-[13px] font-medium text-white no-underline transition-colors hover:bg-white/[0.12]"
                    >
                      Demo
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M7 17L17 7M9 7h8v8" />
                      </svg>
                    </a>
                  )}
                  {project.sourceUrl && (
                    <a
                      href={project.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-transparent px-4 py-2 text-[13px] font-medium text-[#d4d4d8] no-underline transition-colors hover:bg-white/[0.08] hover:text-white"
                    >
                      Kode
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M7 17L17 7M9 7h8v8" />
                      </svg>
                    </a>
                  )}
                  {!hasLinks && project.statusLabel && (
                    <span className="text-[13px] text-[#a1a1aa]">
                      {project.statusLabel}
                    </span>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
