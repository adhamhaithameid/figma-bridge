async (figma) => {
  await figma.loadAllPagesAsync();
  const page = figma.root.children.find((p) => p.name === "Core Components");
  const sets = page.findAll((n) => n.type === "COMPONENT_SET").map((s) => ({ id: s.id, name: s.name, kids: s.children.length }));
  const btn = page.findOne((n) => n.name === "Button" && n.type === "COMPONENT_SET");
  return { ok: true, sets, btnFound: !!btn };
}
