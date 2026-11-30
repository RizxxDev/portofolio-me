import { PROFILE } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#09090b] px-6 py-9 text-center text-[14px] text-[#a1a1aa]">
      {PROFILE.footerText}
    </footer>
  );
}
