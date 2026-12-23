export default function BrandMark({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="14" fill="#111114" />
      <rect
        x="1"
        y="1"
        width="62"
        height="62"
        rx="13"
        stroke="#27272F"
        strokeWidth="2"
      />
      <g transform="translate(8 8) scale(0.75)">
        <polygon points="32,8 54,21 32,34 10,21" fill="#F4F5F7" />
        <polygon points="10,25 30,37 30,56 10,44" fill="#52525B" />
        <polygon points="54,25 34,37 34,56 54,44" fill="#F2A900" />
      </g>
    </svg>
  );
}
