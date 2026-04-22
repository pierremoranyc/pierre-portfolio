import type { LogoAsset } from "../data/portfolio";

type LogoTileProps = {
  fallback: string;
  logo?: LogoAsset;
  size?: "sm" | "md";
};

export function LogoTile({ fallback, logo, size = "md" }: LogoTileProps) {
  const tileSize = size === "sm" ? "h-10 min-w-14 px-3" : "h-14 min-w-20 px-4";
  const imageSize = size === "sm" ? "max-h-5 max-w-24" : "max-h-8 max-w-36";

  return (
    <span className={`logo-tile ${tileSize}`}>
      {logo?.src ? (
        <img src={logo.src} alt={`${logo.label} logo`} className={imageSize} />
      ) : (
        <span>{fallback}</span>
      )}
    </span>
  );
}
