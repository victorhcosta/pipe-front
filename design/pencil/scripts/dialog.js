/**
 * @schema 2.17
 * @input open: boolean = true
 * @input title: string = "Confirmar alteração"
 * @input description: string = "Isso atualiza o estado da candidatura selecionada."
 * @input surface: color = #FFFFFF
 * @input page: color = #FBF8F7
 * @input overlay: color = #1A130EB3
 * @input primary: color = #066B4D
 * @input radius: number(min=0, max=24) = 12
 */
const w = pencil.width;
const h = pencil.height;
const text = "#1A130E";
const muted = "#6C605A";
const border = "#E8E1DE";

const page = {
  type: "frame",
  name: "Page",
  x: 0,
  y: 0,
  width: w,
  height: h,
  layout: "vertical",
  gap: 12,
  padding: 24,
  fill: pencil.input.page,
  children: [
    { type: "text", name: "Page Title", content: "Atualização de candidaturas", fontFamily: "IBM Plex Sans", fontSize: 20, fontWeight: "700", fill: text },
    { type: "text", name: "Page Sub", content: "O andamento desta candidatura e os próximos passos.", fontFamily: "IBM Plex Sans", fontSize: 14, fontWeight: "400", fill: muted },
    { type: "rectangle", name: "Row", width: "fill_container", height: 56, cornerRadius: 8, fill: "#FFFFFF" },
    { type: "rectangle", name: "Row", width: "fill_container", height: 56, cornerRadius: 8, fill: "#FFFFFF" },
    { type: "rectangle", name: "Row", width: "fill_container", height: 56, cornerRadius: 8, fill: "#FFFFFF" },
  ],
};

const nodes = [page];

if (pencil.input.open) {
  const panelW = 400;
  const panelX = Math.round((w - panelW) / 2);
  const panelY = Math.round((h - 250) / 2);
  const button = (label, fill, stroke, textColor, x) => ({
    type: "frame",
    name: label,
    layout: "horizontal",
    x,
    y: 0,
    padding: [10, 16],
    cornerRadius: 8,
    fill,
    stroke,
    strokeWidth: 1,
    children: [{ type: "text", name: "Label", content: label, fontFamily: "IBM Plex Sans", fontSize: 14, fontWeight: "600", fill: textColor }],
  });
  const dialog = {
    type: "frame",
    name: "Dialog",
    x: panelX,
    y: panelY,
    width: panelW,
    layout: "vertical",
    gap: 0,
    cornerRadius: pencil.input.radius,
    fill: pencil.input.surface,
    stroke: border,
    strokeWidth: 1,
    effect: [{ type: "shadow", shadowType: "outer", offset: { x: 0, y: 24 }, blur: 48, spread: -12, color: "#1A130E47" }],
    children: [
      {
        type: "frame",
        name: "Header",
        layout: "vertical",
        gap: 4,
        width: "fill_container",
        padding: [20, 20],
        children: [
          { type: "text", name: "Title", content: pencil.input.title, fontFamily: "IBM Plex Sans", fontSize: 18, fontWeight: "700", fill: text },
          { type: "text", name: "Description", textGrowth: "fixed-width", width: "fill_container", content: pencil.input.description, fontFamily: "IBM Plex Sans", fontSize: 14, fontWeight: "400", fill: muted },
        ],
      },
      {
        type: "frame",
        name: "Body",
        layout: "vertical",
        width: "fill_container",
        padding: [0, 20, 20, 20],
        children: [
          { type: "text", name: "Text", textGrowth: "fixed-width", width: "fill_container", content: "Você avançou 3 de 5 etapas desta candidatura. Confirmar vai atualizar o estado e registrar a alteração no histórico.", fontFamily: "IBM Plex Sans", fontSize: 14, fontWeight: "400", fill: text },
        ],
      },
      {
        type: "frame",
        name: "Footer",
        layout: "horizontal",
        justifyContent: "end",
        gap: 8,
        width: "fill_container",
        padding: [16, 20],
        stroke: "#F4EFED",
        strokeWidth: { top: 1 },
        children: [
          button("Cancelar", "#00000000", border, text, 0),
          button("Confirmar", pencil.input.primary, pencil.input.primary, "#FFFFFF", 0),
        ],
      },
    ],
  };
  nodes.push({ type: "rectangle", name: "Overlay", x: 0, y: 0, width: w, height: h, fill: pencil.input.overlay });
  nodes.push(dialog);
}

return nodes;
