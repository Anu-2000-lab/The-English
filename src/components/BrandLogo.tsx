interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
}

export function BrandLogo({ variant = 'dark', size = 'md' }: BrandLogoProps) {
  const isLight = variant === 'light';
  const dim = size === 'sm' ? 'w-8 h-8' : 'w-9 h-9';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0">
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${dim} shrink-0`}
        aria-hidden="true"
      >
        <rect
          x="2"
          y="2"
          width="36"
          height="36"
          rx="8"
          fill={isLight ? '#163A5C' : '#0F2942'}
        />
        {/* Monitor frame (Computer pillar) */}
        <rect
          x="8.5"
          y="9.5"
          width="23"
          height="15.5"
          rx="2.5"
          stroke="#FFFFFF"
          strokeWidth="1.75"
        />
        {/* Open book geometry inside monitor (English pillar) */}
        <path
          d="M20 13.5C17.8 12.6 14.5 12.7 12.5 13.4V21.5C14.5 20.8 17.8 20.8 20 21.8C22.2 20.8 25.5 20.8 27.5 21.5V13.4C25.5 12.7 22.2 12.6 20 13.5Z"
          fill="#0D9488"
          fillOpacity="0.28"
          stroke="#2DD4BF"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <line
          x1="20"
          y1="13.5"
          x2="20"
          y2="21.8"
          stroke="#F59E0B"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Monitor stand */}
        <path
          d="M16.5 29.5H23.5M20 25V29.5"
          stroke="#FFFFFF"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`font-display font-bold tracking-tight text-base sm:text-[17px] whitespace-nowrap shrink-0 ${
          isLight ? 'text-white' : 'text-[#0F2942]'
        }`}
      >
        The English &amp; Computer Zone
      </span>
    </span>
  );
}
