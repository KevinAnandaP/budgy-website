interface BudgyLogoProps {
  size?: number;
  variant?: 'cobalt' | 'light' | 'dark';
  className?: string;
}

export function BudgyLogo({ size = 36, variant = 'cobalt', className = '' }: BudgyLogoProps) {
  const bg = variant === 'light' ? '#FFFFFF' : variant === 'dark' ? '#14161B' : '#2457DB';
  const body = variant === 'light' ? '#111318' : '#FFFFFF';
  const flap = variant === 'light' ? '#93B4FF' : '#93B4FF';
  const clasp = variant === 'light' ? '#2457DB' : '#1D4ED8';
  const dot = '#FFFFFF';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      aria-hidden="true"
      className={className}
    >
      <path
        fill={bg}
        d="M16,0 H48 A16,16 0 0 1 64,16 V48 A16,16 0 0 1 48,64 H16 A16,16 0 0 1 0,48 V16 A16,16 0 0 1 16,0 Z"
      />
      <path
        fill={flap}
        d="M18,16.5 C18,14.01 20.01,12 22.5,12 H39.5 C41.99,12 44,14.01 44,16.5 V19 H18 V16.5 Z"
      />
      <path
        fill={body}
        fillRule="evenodd"
        d="M16,18 H36.8 C43.2,18 47.6,21.6 47.6,26.8 C47.6,29.8 45.8,32.1 43.1,33.3 C46.8,34.5 49,37.5 49,41.4 C49,47.2 44.3,51 37.6,51 H16 C14.9,51 14,50.1 14,49 V20 C14,18.9 14.9,18 16,18 Z M23,24.5 V30.5 H35.2 C38.1,30.5 39.8,29.3 39.8,27.5 C39.8,25.7 38.1,24.5 35.2,24.5 H23 Z M23,37 V44.5 H36.4 C39.6,44.5 41.4,43.1 41.4,40.75 C41.4,38.4 39.6,37 36.4,37 H23 Z"
      />
      <path
        fill={clasp}
        d="M40.25,31.5 H47.75 A3.25,3.25 0 0 1 51,34.75 A3.25,3.25 0 0 1 47.75,38 H40.25 A3.25,3.25 0 0 1 37,34.75 A3.25,3.25 0 0 1 40.25,31.5 Z"
      />
      <circle cx="40.5" cy="34.75" r="1.6" fill={dot} />
    </svg>
  );
}
