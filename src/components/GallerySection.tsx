import { GALLERY_CATEGORIES, GALLERY_HEADER } from "@/data/gallery";
import { CategoryCard } from "@/components/CategoryCard";

export function GallerySection() {
  return (
    <section
      id="galeri"
      aria-labelledby="galeri-h"
      className="border-t border-white/10"
      style={{
        backgroundColor: "var(--g-bg)",
        color: "var(--g-fg)",
      }}
    >
      <div className="mx-auto w-full max-w-[1280px] px-6 pt-[100px] pb-[110px]">
        <div className="mb-16 text-center">
          <h2
            id="galeri-h"
            className="m-0 font-display text-[clamp(34px,5vw,56px)] font-bold leading-[1.05] tracking-[-0.03em]"
          >
            <u className="decoration-2 underline-offset-[5px]">
              {GALLERY_HEADER.underlinedWord}
            </u>{" "}
            {GALLERY_HEADER.headingSuffix}
          </h2>
          <p
            className="mx-auto mt-[14px] mb-0 max-w-[46ch] text-[17px]"
            style={{ color: "var(--g-muted)" }}
          >
            {GALLERY_HEADER.description}
          </p>
        </div>

        <ul className="gallery-cards m-0 grid list-none grid-cols-1 gap-4 p-0 min-[600px]:grid-cols-2 min-[980px]:grid-cols-4">
          {GALLERY_CATEGORIES.map((category) => (
            <li key={category.id}>
              <CategoryCard category={category} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
