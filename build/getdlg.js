async (figma) => {
  await figma.loadAllPagesAsync();
  const page = figma.root.children.find((p) => p.name === "Core Components");
  const root = page.findOne((n) => n.name === "Core Components / Root");
  const c = root.findOne((n) => n.name === "family/Dialog");
  return { ok: true, id: c.id };
}
