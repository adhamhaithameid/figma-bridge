async (figma) => {
  await figma.loadAllPagesAsync();
  const page = figma.root.children.find((p) => p.name === "Core Components");
  const root = page.findOne((n) => n.name === "Core Components / Root");
  return { ok: true, rootId: root ? root.id : null, children: root ? root.children.map((c) => ({ id: c.id, name: c.name, type: c.type })) : [] };
}
