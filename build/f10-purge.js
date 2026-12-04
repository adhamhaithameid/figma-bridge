async (figma) => {
  await figma.loadAllPagesAsync();
  const page = figma.root.children.find((p) => p.name === "Core Components");
  const root = page.findOne((n) => n.name === "Core Components / Root");
  let removed = 0;
  for (const child of [...root.children]) {
    if (child.name !== "Title") { child.remove(); removed++; }
  }
  return { ok: true, removed };
}
