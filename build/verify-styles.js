async (figma) => {
  const paints = await figma.getLocalPaintStylesAsync();
  const texts = await figma.getLocalTextStylesAsync();
  const fx = await figma.getLocalEffectStylesAsync();
  const groups = {};
  for (const s of paints) {
    const k = s.name.split("/").slice(0, 2).join("/");
    groups[k] = (groups[k] || 0) + 1;
  }
  // spot-check: does a style carry a bound variable?
  const probe = paints.find((s) => s.name === "sys/light/action-primary-bg");
  let bound = false;
  if (probe) {
    const p = probe.paints[0];
    bound = p && p.boundVariables && p.boundVariables.color !== undefined;
  }
  return { ok: true, paints: paints.length, texts: texts.length, effects: fx.length, groups, textNames: texts.map((t) => t.name), probeBound: bound };
}
