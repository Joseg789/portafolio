// Each ring follows the tangent of a trefoil. Draw the back rings first.
const point = (t: number) => ({
  x: 54 * (Math.sin(t) + 2 * Math.sin(2 * t)),
  y: 54 * (Math.cos(t) - 2 * Math.cos(2 * t)),
  z: -64 * Math.sin(3 * t),
});

const rings = Array.from({ length: 216 }, (_, i) => {
  const t = (i / 216) * 2 * Math.PI;
  const { x, y, z } = point(t);
  const next = point(t + 0.001);
  const dx = next.x - x;
  const dy = next.y - y;
  const dz = next.z - z;
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
  const radius = (43 * Math.abs(dz)) / Math.hypot(dx, dy, dz);
  const hue = 215 + 40 * Math.sin(t + 0.6);
  return {
    i,
    x: +x.toFixed(3),
    y: +y.toFixed(3),
    z: +z.toFixed(3),
    angle: +angle.toFixed(3),
    radius: +radius.toFixed(3),
    hue: +hue.toFixed(2),
  };
}).sort((a, b) => a.z - b.z);

export default function Orbit() {
  return (
    <svg className="orbit" viewBox="-245 -225 490 450" aria-hidden="true">
      <g fill="none" stroke="#90cfff" strokeOpacity=".22">
        <circle r="210" strokeDasharray="2 7" />
        <ellipse rx="241" ry="108" transform="rotate(-28)" />
      </g>
      <g className="orbit__knot" fill="#0b1125" fillOpacity=".42">
        {rings.map(({ i, x, y, angle, radius, hue }) => (
          <ellipse
            key={i}
            cx={x}
            cy={y}
            rx={radius}
            ry="43"
            transform={`rotate(${angle} ${x} ${y})`}
            stroke={`hsl(${hue} 98% 70%)`}
            strokeWidth="1.55"
          />
        ))}
      </g>
      <g className="orbit__stars" fill="#92faff">
        <circle cx="-165" cy="-130" r="4" />
        <circle cx="165" cy="130" r="4" />
        <path d="M142-166l3 11 11 3-11 3-3 11-3-11-11-3 11-3zM-185 86l2 8 8 2-8 2-2 8-2-8-8-2 8-2z" />
      </g>
    </svg>
  );
}
