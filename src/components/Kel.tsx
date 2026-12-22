// Draw outfits in this order: body, bottoms, tops, shoes, glasses, hats. The
// face must stay visible: nothing may ever cover Kel's eyes or mouth.
export const Kel = ({
  label,
  className,
}: {
  label: string;
  className?: string;
}) => (
  <svg viewBox="0 0 200 250" role="img" aria-label={label} className={className}>
    {/* Leaf crown */}
    <g className="fill-accent-deep">
      <path d="M100 86C80 64 82 30 100 10c18 20 20 54 0 76Z" />
      <path d="M90 90C62 82 44 58 46 30c28 6 46 30 44 60Z" />
      <path d="M110 90c28-8 46-32 44-60-28 6-46 30-44 60Z" />
    </g>

    {/* Arms and legs */}
    <g
      className="stroke-accent-deep"
      fill="none"
      strokeWidth="16"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M44 152 18 130" />
      <path d="M156 152 182 130" />
      <path d="M80 200v36H68" />
      <path d="M120 200v36h12" />
    </g>

    {/* Body */}
    <ellipse className="fill-accent" cx="100" cy="146" rx="66" ry="64" />

    {/* Face */}
    <g className="fill-background">
      <ellipse cx="78" cy="138" rx="8" ry="11" />
      <ellipse cx="122" cy="138" rx="8" ry="11" />
    </g>
    <g className="fill-foreground">
      <circle cx="81" cy="134" r="3" />
      <circle cx="125" cy="134" r="3" />
    </g>
    <path
      className="stroke-background"
      d="M86 162c7 9 21 9 28 0"
      fill="none"
      strokeWidth="5"
      strokeLinecap="round"
    />
  </svg>
);
