export default function BrandMark({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" fill="#121217" />
      <rect
        x="0.75"
        y="0.75"
        width="38.5"
        height="38.5"
        rx="9.25"
        stroke="#F2A900"
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />
      <path
        d="M12.5 10.5H21.8C25.55 10.5 28.4 13.15 28.4 16.5C28.4 18.45 27.45 20.15 25.95 21.25C28 22.3 29.4 24.3 29.4 26.65C29.4 30.2 26.35 33 22.5 33H12.5V10.5Z"
        stroke="#F2A900"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path
        d="M16 14.2H21.2C22.85 14.2 24.1 15.3 24.1 16.75C24.1 18.2 22.85 19.3 21.2 19.3H16V14.2Z"
        fill="#F2A900"
      />
      <path
        d="M16 23.1H22C23.8 23.1 25.1 24.3 25.1 25.85C25.1 27.4 23.8 28.6 22 28.6H16V23.1Z"
        fill="#F8F7F4"
      />
    </svg>
  );
}
