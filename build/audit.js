async (figma) => {
  await figma.loadAllPagesAsync();
  const page = figma.root.children.find((p) => p.name === "Core Components");
  const sets = page.findAll((n) => n.type === "COMPONENT_SET").map((s) => s.name);
  const counts = {};
  for (const n of sets) counts[n] = (counts[n] || 0) + 1;
  const dups = Object.entries(counts).filter(([k, v]) => v > 1);
  const dbg = figma.root.children.find((p) => p.name === "f8-debug");
  if (dbg) dbg.remove();
  const root = page.findOne((n) => n.name === "Core Components / Root");
  return { ok: true, setCount: sets.length, dups, rootChildren: root.children.map((c) => c.name) };
}
