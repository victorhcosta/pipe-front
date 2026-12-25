/**
 * @schema 2.17
 * @input open: boolean = true
 * @input accent: color = #066B4D
 */
const rowHeight = 48;
const answerHeight = pencil.input.open ? 72 : 0;
const nodes = [
  { type: "rectangle", x: 0, y: 0, width: pencil.width, height: rowHeight, cornerRadius: 8, fill: "#F4EFED", stroke: pencil.input.accent, strokeWidth: 1 },
];
if (pencil.input.open) {
  nodes.push({ type: "rectangle", x: 0, y: rowHeight, width: pencil.width, height: answerHeight, cornerRadius: 8, fill: "#E8F5F0" });
}
return nodes;
