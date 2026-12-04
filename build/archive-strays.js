async (figma) => {
  await figma.loadAllPagesAsync();
  const page = figma.root.children.find((p) => p.name === "Core Components");
  const archive = figma.root.children.find((p) => p.name === "Archive");
  const root = page.findOne((n) => n.name === "Core Components / Root");
  const strays = page.children.filter((c) => c.id !== root.id);
  for (const s of strays) archive.appendChild(s);
  return { ok: true, archived: strays.length, pageChildren: page.children.map((c) => c.name) };
}
