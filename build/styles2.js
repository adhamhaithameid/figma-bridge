async (figma) => {
  await figma.loadAllPagesAsync();
  const ALLV = await figma.variables.getLocalVariablesAsync();
  const fams = ["success", "warning", "danger", "info", "violet", "cyan"];
  const existing = new Set((await figma.getLocalPaintStylesAsync()).map((s) => s.name));
  let added = 0;
  for (const fam of fams) {
    for (const step of [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]) {
      const name = "ref/color/" + fam + "/" + step;
      if (existing.has(name)) continue;
      const v = ALLV.find((x) => x.name === name);
      if (!v) continue;
      const st = figma.createPaintStyle();
      st.name = name;
      st.paints = [figma.variables.setBoundVariableForPaint({ type: "SOLID", color: { r: 0, g: 0, b: 0 } }, "color", v)];
      added++;
    }
  }
  return { ok: true, added };
}
