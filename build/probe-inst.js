async (figma) => {
  await figma.loadAllPagesAsync();
  const page = figma.root.children.find((p) => p.name === "Core Components");
  const set = page.findOne((n) => n.name === "Button" && n.type === "COMPONENT_SET");
  if (!set) return { ok: false, why: "no Button set" };
  const kid = set.children.find((c) => c.name === "Type=Primary, State=Default");
  if (!kid) return { ok: false, why: "no variant", names: set.children.map((c) => c.name) };
  const i = kid.createInstance();
  i.x = 2000; i.y = 2000;
  page.appendChild(i);
  i.remove();
  return { ok: true, variantNames: set.children.map((c) => c.name) };
}
