async (figma) => {
  await figma.loadAllPagesAsync();
  const out = {};
  for (const name of ["Foundations", "Core Components"]) {
    const page = figma.root.children.find((p) => p.name === name);
    const root = page.findOne((n) => n.name === name + " / Root");
    out[name] = root ? root.id : null;
  }
  return { ok: true, out };
}
