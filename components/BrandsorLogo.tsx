import type { CSSProperties } from "react";

type BrandsorLogoProps = {
  size?: number;
  showDescriptor?: boolean;
  className?: string;
};

/** Reusable Brandsor logo: slanted black B on the existing orange field. */
export default function BrandsorLogo({
  size = 40,
  showDescriptor = true,
  className = "",
}: BrandsorLogoProps) {
  const style = { "--brandsor-mark-size": `${size}px` } as CSSProperties;

  return (
    <span className={`inline-flex shrink-0 items-center gap-2.5 ${className}`} style={style}>
      <svg aria-hidden="true" width={size} height={size} viewBox="0 0 512 512"
        className="shrink-0 rounded-[22%]" xmlns="http://www.w3.org/2000/svg">
        <rect width="512" height="512" rx="104" fill="#F2A900" />
        <g transform="translate(22 0) skewX(-8)" fill="#080808" fillRule="evenodd">
          <path d="M111 76H284C365 76 410 115 410 181C410 223 389 252 355 267C400 282 426 315 426 365C426 433 374 468 285 468H91L111 76Z M181 143L173 231H278C316 231 336 215 336 185C336 157 316 143 279 143H181Z M168 303L160 402H282C323 402 345 386 345 354C345 323 323 303 282 303H168Z" />
        </g>
      </svg>
      <span className="flex min-w-0 flex-col leading-none">
        <span className="font-display text-lg font-extrabold tracking-tight text-ink dark:text-ivory">Brandsor</span>
        {showDescriptor && <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">Digital Agency</span>}
      </span>
    </span>
  );
}
