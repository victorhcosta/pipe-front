/**
 * @schema 2.17
 * @input value: number(min=0, max=100) = 64
 * @input track: color = #E8E1DE
 * @input fill: color = #087F5B
 */
const width = pencil.width;
const height = pencil.height;
return [
  { type: "rectangle", x: 0, y: 0, width, height, cornerRadius: height / 2, fill: pencil.input.track },
  { type: "rectangle", x: 0, y: 0, width: width * pencil.input.value / 100, height, cornerRadius: height / 2, fill: pencil.input.fill },
];
