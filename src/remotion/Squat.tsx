const ANKLE = { x: 300, y: 640 };
const LEG_SEGMENT = 170;
const TORSO = 190;
const ARM = 150;

const mix = (from: number, to: number, amount: number) =>
  from + (to - from) * amount;
const radians = (degrees: number) => (degrees * Math.PI) / 180;

/** Side view of a squat. depth: 0 = standing, 1 = bottom of the squat. */
export const Squat = ({ depth, color }: { depth: number; color: string }) => {
  const hip = { x: mix(300, 190, depth), y: mix(305, 500, depth) };

  // Shin and thigh have equal length, so the knee sits on the perpendicular
  // through the midpoint between ankle and hip, on the forward side.
  const dx = hip.x - ANKLE.x;
  const dy = hip.y - ANKLE.y;
  const distance = Math.hypot(dx, dy);
  const offset = Math.sqrt(Math.max(0, LEG_SEGMENT ** 2 - (distance / 2) ** 2));
  const knee = {
    x: (ANKLE.x + hip.x) / 2 - (dy / distance) * offset,
    y: (ANKLE.y + hip.y) / 2 + (dx / distance) * offset,
  };

  const lean = radians(mix(3, 35, depth));
  const alongTorso = (length: number) => ({
    x: hip.x + Math.sin(lean) * length,
    y: hip.y - Math.cos(lean) * length,
  });
  const shoulder = alongTorso(TORSO);
  const head = alongTorso(TORSO + 68);

  const armAngle = radians(mix(10, 90, depth));
  const hand = {
    x: shoulder.x + Math.sin(armAngle) * ARM,
    y: shoulder.y + Math.cos(armAngle) * ARM,
  };

  const points = (...list: { x: number; y: number }[]) =>
    list.map(({ x, y }) => `${x},${y}`).join(" ");

  return (
    <svg viewBox="60 0 480 680" width={600} height={850}>
      <g
        fill="none"
        stroke={color}
        strokeWidth={34}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline
          points={points(shoulder, hip, knee, ANKLE, {
            x: ANKLE.x + 62,
            y: ANKLE.y,
          })}
        />
        <polyline points={points(shoulder, hand)} strokeWidth={26} />
      </g>
      <circle cx={head.x} cy={head.y} r={42} fill={color} />
    </svg>
  );
};
