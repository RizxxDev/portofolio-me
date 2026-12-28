import { ArrowUpRight } from "lucide-react";
import { WORK_PROJECTS, WORKS_HEADER } from "@/data/works";

export function WorkShowcase() {
  return (
    <section
      id="karya"
      aria-labelledby="karya-h"
      className="border-t border-white/[0.09] bg-[#09090b]"
    >
      <div className="mx-auto w-full max-w-[960px] px-6 py-24 min-[720px]:py-28">
        <div className="max-w-[52ch]">
          <h2
            id="karya-h"
            className="m-0 text-balance font-display text-[clamp(28px,3.6vw,40px)] font-medium leading-[1.15] tracking-[-0.02em] text-[#fafafa]"
          >
            {WORKS_HEADER.heading}
          </h2>
          <p className="m-0 mt-4 text-[16px] leading-[1.6] text-[#9898a2]">
            {WORKS_HEADER.description}
          </p>
        </div>

        <ol className="m-0 mt-12 list-none border-t border-white/[0.09] p-0">
          {WORK_PROJECTS.map((project, idx) => {
            const num = String(idx + 1).padStart(2, "0");
            const hasLinks = Boolean(project.demoUrl || project.sourceUrl);

            return (
              <li
                key={project.id}
                className="grid grid-cols-1 gap-4 border-b border-white/[0.09] py-8 min-[720px]:grid-cols-[3rem_1fr_auto] min-[720px]:items-start min-[720px]:gap-8"
              >
                <span
                  aria-hidden="true"
                  className="font-display text-[14px] font-medium tabular-nums text-[#85858f]"
                >
                  {num}
                </span>

                <div>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="m-0 font-display text-[20px] font-medium leading-[1.25] text-[#fafafa]">
                      {project.title}
                    </h3>
                    <span className="text-[13px] tabular-nums text-[#9898a2]">
                      {project.year}
                    </span>
                  </div>

                  <p className="m-0 mt-2 max-w-[58ch] text-[15px] leading-[1.7] text-[#c4c4cc]">
                    {project.summary}
                  </p>

                  <ul
                    aria-label={`Teknologi ${project.title}`}
                    className="m-0 mt-4 flex list-none flex-wrap gap-2 p-0"
                  >
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-[6px] border border-white/[0.08] bg-[#16161a] px-3 py-1 text-[12px] font-medium text-[#c4c4cc]"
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
                      className="inline-flex h-9 items-center gap-2 rounded-[8px] border border-white/[0.09] bg-[#1a1a1f] px-4 text-[13px] font-medium text-[#fafafa] no-underline shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-[background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/[0.18] hover:bg-[#232329] active:scale-[0.98]"
                    >
                      Demo
                      <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                    </a>
                  )}
                  {project.sourceUrl && (
                    <a
                      href={project.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 items-center gap-2 rounded-[8px] border border-white/[0.09] bg-transparent px-4 text-[13px] font-medium text-[#c4c4cc] no-underline transition-[background-color,border-color,color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/[0.18] hover:bg-[#1a1a1f] hover:text-[#fafafa] active:scale-[0.98]"
                    >
                      Kode
                      <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                    </a>
                  )}
                  {!hasLinks && project.statusLabel && (
                    <span className="text-[13px] text-[#9898a2]">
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
