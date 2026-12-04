async (figma) => {
  await figma.loadAllPagesAsync();
  const page = figma.root.children.find((p) => p.name === "Core Components");
  const root = page.findOne((n) => n.name === "Core Components / Root");
  const titles = root.children.filter((c) => c.name === "Title");
  let removed = 0;
  for (const t of titles.slice(1)) { t.remove(); removed++; }
  return { ok: true, removed, remaining: root.children.length };
}
