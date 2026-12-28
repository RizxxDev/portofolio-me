import { GALLERY_CATEGORIES, GALLERY_HEADER } from "@/data/gallery";
import { CategoryCard } from "@/components/CategoryCard";

export function GallerySection() {
  return (
    <section
      id="galeri"
      aria-labelledby="galeri-h"
      className="border-t border-white/[0.09]"
      style={{
        backgroundColor: "var(--g-bg)",
        color: "var(--g-fg)",
      }}
    >
      <div className="mx-auto w-full max-w-[1280px] px-6 py-24 min-[720px]:py-28">
        <div className="mb-14 text-center">
          <h2
            id="galeri-h"
            className="m-0 font-display text-[clamp(28px,3.6vw,40px)] font-medium leading-[1.15] tracking-[-0.02em]"
          >
            {GALLERY_HEADER.heading}
          </h2>
          <p
            className="mx-auto mt-4 mb-0 max-w-[46ch] text-[16px]"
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
