async (figma) => {
  await figma.loadAllPagesAsync();
  const page = figma.root.children.find((p) => p.name === "Core Components");
  const root = page.findOne((n) => n.name === "Core Components / Root");
  const out = {};
  for (const name of ["family/Tabs", "family/Dialog", "family/DataTable", "family/Pagination"]) {
    const c = root.findOne((n) => n.name === name);
    if (c) out[name] = c.id;
  }
  return { ok: true, out };
}
