import type { SceneKey } from "@/types/portfolio";

interface ScenePlaceholderProps {
  scene: SceneKey;
  className?: string;
  label?: string;
}

export function ScenePlaceholder({
  scene,
  className,
  label,
}: ScenePlaceholderProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {scene === "arch" && (
        <>
          <g stroke="#000" strokeOpacity=".35" strokeWidth=".5">
            <path d="M12 0V100M26 0V100M40 0V100M54 0V100M68 0V100M82 0V100" />
          </g>
          <path d="M0 100V55L55 20L100 45V100Z" fill="#000" fillOpacity=".22" />
        </>
      )}
      {scene === "bloom" && (
        <>
          <g transform="translate(50 50)" fill="#fff" fillOpacity=".9">
            <ellipse rx="4" ry="18" />
            <ellipse rx="4" ry="18" transform="rotate(45)" />
            <ellipse rx="4" ry="18" transform="rotate(90)" />
            <ellipse rx="4" ry="18" transform="rotate(135)" />
          </g>
          <ellipse cx="14" cy="80" rx="18" ry="11" fill="#fff" fillOpacity=".18" />
          <ellipse cx="88" cy="22" rx="16" ry="10" fill="#fff" fillOpacity=".18" />
        </>
      )}
      {scene === "facade" && (
        <>
          <g fill="#000" fillOpacity=".4">
            <rect x="12" y="14" width="14" height="22" />
            <rect x="40" y="14" width="14" height="22" />
            <rect x="68" y="14" width="14" height="22" />
            <rect x="12" y="50" width="14" height="22" />
            <rect x="40" y="50" width="14" height="22" />
            <rect x="68" y="50" width="14" height="22" />
          </g>
          <rect y="86" width="100" height="14" fill="#000" fillOpacity=".3" />
        </>
      )}
      {scene === "rows" && (
        <g fill="#000" fillOpacity=".35">
          <rect y="40" width="100" height="6" />
          <rect y="52" width="100" height="6" />
          <rect y="64" width="100" height="6" />
          <rect y="76" width="100" height="6" />
        </g>
      )}
      {scene === "mount" && (
        <>
          <path
            d="M0 100V70L25 50L45 62L70 28L100 60V100Z"
            fill="#000"
            fillOpacity=".5"
          />
          <path d="M0 100V85L100 80V100Z" fill="#fff" fillOpacity=".5" />
          <path
            d="M40 100L60 84"
            stroke="#000"
            strokeOpacity=".45"
            strokeWidth="3"
          />
        </>
      )}
      {scene === "night" && (
        <>
          <circle cx="70" cy="60" r="18" fill="#fff" fillOpacity=".16" />
          <rect x="34" y="52" width="6" height="28" fill="#fff" fillOpacity=".5" />
          <rect y="88" width="100" height="12" fill="#fff" fillOpacity=".1" />
        </>
      )}
      {scene === "bokeh" && (
        <>
          <circle cx="30" cy="40" r="22" fill="#fff" fillOpacity=".5" />
          <circle cx="62" cy="62" r="26" fill="#fff" fillOpacity=".35" />
          <circle cx="58" cy="46" r="10" fill="#e11d1d" />
        </>
      )}
      {scene === "car" && (
        <>
          <path
            d="M8 74V56L22 44H70L90 54V74Z"
            fill="#000"
            fillOpacity=".6"
          />
          <rect x="40" y="58" width="30" height="10" fill="#fff" fillOpacity=".5" />
          <circle cx="26" cy="76" r="6" />
          <circle cx="76" cy="76" r="6" />
        </>
      )}
    </svg>
  );
}
