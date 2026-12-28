import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#111110] px-6 text-center text-[#efece6]">
      <p className="m-0 text-[14px] font-medium tabular-nums text-[#d9a65e]">
        404
      </p>
      <h1 className="m-0 mt-3 font-normal text-[clamp(28px,3.6vw,40px)] tracking-[-0.015em]">
        Halaman tidak ditemukan
      </h1>
      <p className="m-0 mt-3 max-w-[44ch] text-[16px] text-[#969086]">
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
