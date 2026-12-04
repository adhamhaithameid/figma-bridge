// Build the Drawer family on Core Components per docs/ai/figma-design-system-brief.md
(async () => {
  for (const s of ["Regular", "Medium", "Semi Bold", "Bold"]) {
    await figma.loadFontAsync({ family: "Inter", style: s });
  }
  const root = figma.currentPage.findOne(n => n.name === "Core Components / Root");
  if (!root) throw new Error("root not found");
  if (figma.currentPage.findOne(n => n.name === "family/Drawer")) {
    return "family/Drawer already exists — aborting to stay idempotent";
  }

  const varCache = {};
  let allVars = null;
  const getVar = async (name) => {
    if (varCache[name]) return varCache[name];
    if (!allVars) allVars = await figma.variables.getLocalVariablesAsync();
    const v = allVars.find(x => x.name === name);
    if (!v) throw new Error("variable not found: " + name);
    varCache[name] = v;
    return v;
  };
  const boundPaint = async (name) => {
    const v = await getVar(name);
    return figma.variables.setBoundVariableForPaint({ type: "SOLID", color: { r: 0, g: 0, b: 0 } }, "color", v);
  };
  const bindRadius = async (node, name) => {
    const v = await getVar(name);
    for (const f of ["topLeftRadius", "topRightRadius", "bottomLeftRadius", "bottomRightRadius"]) {
      node.setBoundVariable(f, v);
    }
  };
  const mkText = async (chars, style, size, fillVar, name) => {
    const t = figma.createText();
    t.fontName = { family: "Inter", style };
    t.fontSize = size;
    t.characters = chars;
    t.name = name || chars;
    t.fills = [await boundPaint(fillVar)];
    return t;
  };

  const W = 720, H = 480, PANEL = 420;
  const DESC = "SIS Drawer. Panel bg-raised 420px full-height, padding 24, gap 12, shadow-high; scrim neutral/950 at 50%. Code: packages/react/src/Drawer.tsx";

  const buildDrawer = async (side) => {
    const c = figma.createComponent();
    c.name = "Side=" + side;
    c.resize(W, H);
    c.fills = [];

    const scrim = figma.createRectangle();
    scrim.name = "scrim";
    scrim.resize(W, H);
    scrim.x = 0; scrim.y = 0;
    scrim.fills = [await boundPaint("ref/color/neutral/950")];
    scrim.opacity = 0.5;
    c.appendChild(scrim);

    const panel = figma.createFrame();
    panel.name = "panel";
    panel.resize(PANEL, H);
    panel.x = side === "Start" ? 0 : W - PANEL;
    panel.y = 0;
    panel.fills = [await boundPaint("sys/color/light/bg-raised")];
    panel.effects = [{ type: "DROP_SHADOW", color: { r: 9/255, g: 9/255, b: 11/255, a: 0.16 }, offset: { x: 0, y: 8 }, radius: 24, spread: 0, visible: true, blendMode: "NORMAL" }];
    panel.layoutMode = "VERTICAL";
    panel.itemSpacing = 12;
    panel.paddingTop = 24; panel.paddingBottom = 24; panel.paddingLeft = 24; panel.paddingRight = 24;
    c.appendChild(panel);

    const header = figma.createFrame();
    header.name = "header";
    header.layoutMode = "HORIZONTAL";
    header.itemSpacing = 16;
    header.counterAxisAlignItems = "CENTER";
    header.fills = [];
    header.appendChild(await mkText("Panel title", "Bold", 20, "sys/color/light/text-primary", "title"));
    header.appendChild(await mkText("×", "Regular", 18, "sys/color/light/icon-default", "close"));
    panel.appendChild(header);
    header.layoutSizingHorizontal = "FILL";
    header.layoutSizingVertical = "HUG";

    const body = await mkText("The drawer panel keeps its own scroll region. Inline-start anchors to the reading edge; inline-end anchors to the far edge.", "Regular", 14, "sys/color/light/text-secondary", "body");
    body.textAutoResize = "HEIGHT";
    panel.appendChild(body);
    body.layoutSizingHorizontal = "FILL";

    // auto-layout resets sizing to hug — restore the fixed full-height panel
    panel.primaryAxisSizingMode = "FIXED";
    panel.counterAxisSizingMode = "FIXED";
    panel.resize(PANEL, H);

    c.description = DESC;
    return c;
  };

  const start = await buildDrawer("Start");
  const end = await buildDrawer("End");

  const set = figma.combineAsVariants([start, end], figma.currentPage);
  set.name = "Drawer";
  set.layoutMode = "HORIZONTAL";
  set.itemSpacing = 24;
  set.paddingLeft = set.paddingRight = set.paddingTop = set.paddingBottom = 24;
  set.primaryAxisSizingMode = "AUTO";
  set.counterAxisSizingMode = "AUTO";
  set.fills = [];

  const fam = figma.createFrame();
  fam.name = "family/Drawer";
  fam.layoutMode = "VERTICAL";
  fam.itemSpacing = 16;
  fam.paddingTop = 24; fam.paddingBottom = 24; fam.paddingLeft = 24; fam.paddingRight = 24;
  fam.layoutSizingHorizontal = "HUG";
  fam.layoutSizingVertical = "HUG";
  fam.fills = [await boundPaint("sys/color/light/bg-surface")];
  fam.strokes = [await boundPaint("sys/color/light/border-subtle")];
  fam.strokeWeight = 1;
  await bindRadius(fam, "sys/radius/large-container");
  fam.appendChild(await mkText("DRAWER", "Semi Bold", 14, "sys/color/light/text-primary", "DRAWER"));
  fam.appendChild(set);
  root.appendChild(fam);

  const ex = figma.createFrame();
  ex.name = "family/Drawer examples";
  ex.layoutMode = "VERTICAL";
  ex.itemSpacing = 16;
  ex.paddingTop = 24; ex.paddingBottom = 24; ex.paddingLeft = 24; ex.paddingRight = 24;
  ex.layoutSizingHorizontal = "HUG";
  ex.layoutSizingVertical = "HUG";
  ex.fills = [await boundPaint("sys/color/light/bg-surface")];
  ex.strokes = [await boundPaint("sys/color/light/border-subtle")];
  ex.strokeWeight = 1;
  await bindRadius(ex, "sys/radius/large-container");
  ex.appendChild(await mkText("DRAWER — INSTANCES", "Semi Bold", 14, "sys/color/light/text-primary", "DRAWER — INSTANCES"));
  const inst = figma.createFrame();
  inst.name = "instances";
  inst.layoutMode = "VERTICAL";
  inst.itemSpacing = 24;
  inst.fills = [];
  inst.layoutSizingHorizontal = "HUG";
  inst.layoutSizingVertical = "HUG";
  inst.appendChild(start.createInstance());
  inst.appendChild(end.createInstance());
  ex.appendChild(inst);
  root.appendChild(ex);

  return [
    `set ${set.id}: ${set.children.map(c => `${c.id} "${c.name}" ${Math.round(c.width)}x${Math.round(c.height)}`).join(" | ")}`,
    `set ${Math.round(set.width)}x${Math.round(set.height)}`,
    `family/Drawer ${fam.id} ${Math.round(fam.width)}x${Math.round(fam.height)}`,
    `family/Drawer examples ${ex.id} ${Math.round(ex.width)}x${Math.round(ex.height)}`
  ].join("\n");
})()
