async (figma) => {
  await figma.loadAllPagesAsync();
  const findPage = (name) => figma.root.children.find((p) => p.name === name);
  const archive = findPage("Archive");
  if (!archive) return { ok: false, error: "Archive page not found" };
  const report = [];
  for (const name of ["Foundations", "Core Components"]) {
    const page = findPage(name);
    if (!page) {
      report.push({ name, missing: true });
      continue;
    }
    let moved = 0;
    for (const child of [...page.children]) {
      archive.appendChild(child);
      moved++;
    }
    report.push({ name, moved });
  }
  return { ok: true, report, archiveChildren: archive.children.length };
}
