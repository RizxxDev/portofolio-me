import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#09090b] px-6 text-center text-[#fafafa]">
      <p className="m-0 font-display text-[14px] font-medium tabular-nums text-[#ffcd75]">
        404
      </p>
      <h1 className="m-0 mt-3 font-display text-[clamp(28px,3.6vw,40px)] font-medium tracking-[-0.02em]">
        Halaman tidak ditemukan
      </h1>
      <p className="m-0 mt-3 max-w-[44ch] text-[16px] text-[#9898a2]">
        Halaman yang kamu cari mungkin sudah berpindah atau tidak ada di sini
      </p>
      <Link
        href="/"
        className={cn(buttonVariants({ variant: "solid" }), "mt-8 no-underline")}
      >
        Kembali ke beranda
      </Link>
    </main>
  );
}
