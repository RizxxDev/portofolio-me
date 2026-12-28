import { PROFILE } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.09] bg-[#09090b] px-6 py-8 text-center text-[13px] text-[#9898a2]">
      {PROFILE.footerText}
    </footer>
  );
}
