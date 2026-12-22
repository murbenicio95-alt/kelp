// Draw future clothing layers between the body and the face, so that they can
// never cover Kel's eyes or mouth.
export const Kel = ({
  label,
  className,
}: {
  label: string;
  className?: string;
}) => (
  <svg viewBox="0 0 200 250" role="img" aria-label={label} className={className}>
    <g className="fill-accent-deep">
      {/* Leaf crown */}
      <path d="M100 78C80 56 82 24 100 6c18 18 20 50 0 72Z" />
      <path d="M90 80C64 74 46 50 48 24c26 6 44 28 42 56Z" />
      <path d="M110 80c26-6 44-30 42-56-26 6-44 28-42 56Z" />
      {/* Arms */}
      <path d="M52 152c-20-2-36-16-40-36 20 0 38 10 46 24Z" />
      <path d="M148 152c20-2 36-16 40-36-20 0-38 10-46 24Z" />
    </g>

    {/* Body */}
    <path
      className="fill-accent"
      d="M100 66c34 0 54 22 54 50 0 16-7 24-7 38s9 22 9 40c0 28-24 46-56 46s-56-18-56-46c0-18 9-26 9-40s-7-22-7-38c0-28 20-50 54-50Z"
    />

    {/* Face */}
    <g className="fill-background">
      <ellipse cx="80" cy="122" rx="8" ry="11" />
      <ellipse cx="120" cy="122" rx="8" ry="11" />
    </g>
    <g className="fill-foreground">
      <circle cx="83" cy="118" r="3" />
      <circle cx="123" cy="118" r="3" />
    </g>
    <path
      className="stroke-background"
      d="M86 145c7 9 21 9 28 0"
      fill="none"
      strokeWidth="5"
      strokeLinecap="round"
    />
  </svg>
);
