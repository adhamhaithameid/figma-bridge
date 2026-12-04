async (figma) => {
  await figma.loadAllPagesAsync();
  const page = figma.root.children.find((p) => p.name === "Core Components");
  const root = page.findOne((n) => n.name === "Core Components / Root");
  const first = root.children.slice(0, 3).map((c) => ({ name: c.name, type: c.type, id: c.id, kids: "children" in c ? c.children.length : 0 }));
  const strays = page.children.filter((c) => c.id !== root.id).map((c) => ({ name: c.name, type: c.type, id: c.id, x: c.x, y: c.y }));
  const title0 = root.children[0];
  return { ok: true, first, strays, titleKids: title0 && "children" in title0 ? title0.children.map((c) => c.name) : null };
}
