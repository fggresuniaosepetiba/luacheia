type IconProps = {
  className?: string;
  size?: number;
};

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function InstagramIcon({ className, size = 18 }: IconProps) {
  return (
    <svg
      {...base}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function ArrowUpRightIcon({ className, size = 16 }: IconProps) {
  return (
    <svg
      {...base}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
    >
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

export function MapPinIcon({ className, size = 20 }: IconProps) {
  return (
    <svg
      {...base}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  );
}

export function ClockIcon({ className, size = 18 }: IconProps) {
  return (
    <svg
      {...base}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.2 1.8" />
    </svg>
  );
}

function CategorySvg({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <svg
      {...base}
      width={26}
      height={26}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

export function IconRays({ className }: IconProps) {
  return (
    <CategorySvg className={className}>
      <circle cx="12" cy="12" r="3.4" />
      <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1" />
    </CategorySvg>
  );
}

export function IconBeads({ className }: IconProps) {
  return (
    <CategorySvg className={className}>
      <path d="M4 19c4.5 1.5 9-.5 11.5-4S19 6.5 19 6.5" />
      <circle cx="5.5" cy="15.8" r="1.5" />
      <circle cx="9.4" cy="13.4" r="1.5" />
      <circle cx="12.6" cy="10" r="1.5" />
      <circle cx="15.2" cy="6.4" r="1.5" />
    </CategorySvg>
  );
}

export function IconFlame({ className }: IconProps) {
  return (
    <CategorySvg className={className}>
      <path d="M12 3c2.6 3 4.6 5.2 4.6 8.2a4.6 4.6 0 1 1-9.2 0c0-1.5.55-2.85 1.6-4.25.35 1 .95 1.85 1.95 2.4C10.9 7.6 11.3 5.3 12 3Z" />
    </CategorySvg>
  );
}

export function IconFrame({ className }: IconProps) {
  return (
    <CategorySvg className={className}>
      <rect x="4" y="4" width="16" height="16" rx="2.5" />
      <path d="m4.5 15.5 4.2-4.2 3.6 3.6 2.6-2.6 4.6 4.4" />
      <circle cx="14.8" cy="8.8" r="1.2" />
    </CategorySvg>
  );
}

export function IconLeaf({ className }: IconProps) {
  return (
    <CategorySvg className={className}>
      <path d="M5.5 18.5C13 19.5 19 13.5 19 5c-8.5 0-14.5 6-13.5 13.5Z" />
      <path d="M5.5 18.5C8 13 12 9.5 16.5 7.5" />
    </CategorySvg>
  );
}

export function IconGarment({ className }: IconProps) {
  return (
    <CategorySvg className={className}>
      <path d="m8.5 4 3.5 1.8L15.5 4l4 3.6-2.4 2v9.9h-6.2V9.6L8.5 7.6 4.5 7.6 8.5 4Z" transform="translate(0 0)" />
      <path d="M4.5 7.6 7.6 9.9" opacity="0" />
      <path d="m8.5 4-3.9 3.6 2.3 2.3M15.5 4l3.9 3.6-2.3 2.3" />
    </CategorySvg>
  );
}

export function IconSparkle({ className }: IconProps) {
  return (
    <CategorySvg className={className}>
      <path d="M12 3.5c.7 4.2 2.3 5.8 6.5 6.5-4.2.7-5.8 2.3-6.5 6.5-.7-4.2-2.3-5.8-6.5-6.5 4.2-.7 5.8-2.3 6.5-6.5Z" />
      <path d="M18.5 15.5c.35 2.1 1.15 2.9 3.25 3.25-2.1.35-2.9 1.15-3.25 3.25-.35-2.1-1.15-2.9-3.25-3.25 2.1-.35 2.9-1.15 3.25-3.25Z" opacity="0" />
    </CategorySvg>
  );
}

export const categoryIcons: Record<
  string,
  (props: IconProps) => React.ReactElement
> = {
  orixas: IconRays,
  guias: IconBeads,
  velas: IconFlame,
  imagens: IconFrame,
  ervas: IconLeaf,
  vestimentas: IconGarment,
  outros: IconSparkle,
};
