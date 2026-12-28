import { PROFILE } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-[rgba(239,236,230,0.09)] bg-[#111110] px-6 py-8">
      <div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-2 text-[13px] text-[#969086]">
        <span>{PROFILE.footerText}</span>
        <span>Tipografi Figtree</span>
      </div>
    </footer>
  );
}
