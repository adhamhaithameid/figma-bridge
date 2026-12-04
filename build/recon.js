async (figma) => {
  await figma.loadAllPagesAsync();
  const collections = await figma.variables.getLocalVariableCollectionsAsync();
  const vars = await figma.variables.getLocalVariablesAsync();
  const groups = {};
  for (const v of vars) {
    const parts = v.name.split("/");
    const key = parts.slice(0, 2).join("/");
    if (!groups[key]) groups[key] = { count: 0, sample: [] };
    groups[key].count++;
    if (groups[key].sample.length < 4) groups[key].sample.push(v.name);
  }
  const pages = figma.root.children.map((p) => ({
    id: p.id,
    name: p.name,
    children: p.children.length,
  }));
  return {
    collections: collections.map((c) => ({
      name: c.name,
      modes: c.modes.map((m) => m.name),
      varCount: c.variableIds.length,
    })),
    groups,
    pages,
  };
}
