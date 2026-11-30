import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function CategoryNotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#09090b] px-6 text-center text-[#fafafa]">
      <p className="m-0 font-display text-[15px] font-medium text-[#ffcd75]">
        404
      </p>
      <h1 className="m-0 mt-3 font-display text-[clamp(28px,4vw,44px)] font-bold tracking-[-0.03em]">
        Kategori galeri tidak ditemukan
      </h1>
      <p className="m-0 mt-3 max-w-[44ch] text-[16px] text-[#a1a1aa]">
        Tautan yang kamu buka tidak mengarah ke koleksi foto yang tersedia.
      </p>
      <Link
        href="/#galeri"
        className={cn(buttonVariants({ variant: "solid" }), "mt-8 no-underline")}
      >
        Kembali ke galeri
      </Link>
    </main>
  );
}
