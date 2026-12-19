/** Rising chart mark — deliberately no enclosing square or badge. */
export function BrandMark({ className = "size-7" }: { className?: string }) {
  return (
    <svg
      data-testid="brand-mark"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 3v18h18" />
      <path d="m6.5 15 4-4 3 2.5L20 7" />
      <path d="M15.5 7H20v4.5" />
    </svg>
  );
}
