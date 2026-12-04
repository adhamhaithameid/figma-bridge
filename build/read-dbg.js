async (figma) => {
  await figma.loadAllPagesAsync();
  const dbg = figma.root.children.find((p) => p.name === "f8-debug");
  if (!dbg) return { ok: false, why: "no debug page" };
  const marks = [];
  for (const c of dbg.children) {
    if (c.type === "TEXT") marks.push(c.characters);
  }
  return { ok: true, marks };
}
