/**
 * @schema 2.17
 * @input color: color = #087F5B
 * @input thickness: number(min=1, max=8) = 3
 */
const size = Math.min(pencil.width, pencil.height);
const center = size / 2;
const inner = size * 0.2;
const outer = size * 0.44;
const nodes = [];
for (let i = 0; i < 12; i++) {
  const angle = (Math.PI * 2 * i) / 12 - Math.PI / 2;
  const opacity = Math.round((0.15 + (i / 12) * 0.85) * 255).toString(16).padStart(2, "0");
  const x1 = center + Math.cos(angle) * inner;
  const y1 = center + Math.sin(angle) * inner;
  const x2 = center + Math.cos(angle) * outer;
  const y2 = center + Math.sin(angle) * outer;
  nodes.push({
    type: "path",
    name: "Tick " + i,
    geometry: "M " + x1 + " " + y1 + " L " + x2 + " " + y2,
    viewBox: [0, 0, size, size],
    width: size,
    height: size,
    fill: "#00000000",
    stroke: pencil.input.color + opacity,
    strokeWidth: pencil.input.thickness,
    strokeLinecap: "round",
  });
}
return nodes;