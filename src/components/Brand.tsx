import type { CSSProperties } from "react";

type BrandLogoProps = {
  inverse?: boolean;
  className?: string;
};

export function BrandLogo({ inverse = false, className = "" }: BrandLogoProps) {
  return (
    <img
      className={`brand-logo${inverse ? " inverse" : ""}${className ? ` ${className}` : ""}`}
      src="/brand/ruta-n-logo-negro.svg"
      alt="Ruta N"
    />
  );
}

export function BrandMark({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return <span className={`brand-mark${className ? ` ${className}` : ""}`} style={style} aria-hidden="true" />;
}
