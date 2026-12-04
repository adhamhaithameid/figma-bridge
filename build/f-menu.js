// Build the Menu family on Core Components per docs/ai/figma-design-system-brief.md
(async () => {
  for (const s of ["Regular", "Medium", "Semi Bold", "Bold"]) {
    await figma.loadFontAsync({ family: "Inter", style: s });
  }
  const root = figma.currentPage.findOne(n => n.name === "Core Components / Root");
  if (!root) throw new Error("root not found");
  if (figma.currentPage.findOne(n => n.name === "family/Menu")) {
    return "family/Menu already exists — aborting to stay idempotent";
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
  const SHADOW_HIGH = [{ type: "DROP_SHADOW", color: { r: 9/255, g: 9/255, b: 11/255, a: 0.16 }, offset: { x: 0, y: 8 }, radius: 24, spread: 0, visible: true, blendMode: "NORMAL" }];

  // trigger button: 36 tall, padding 0/12, radius control, bg-surface, border-default
  const buildTriggerFrame = async () => {
    const f = figma.createFrame();
    f.name = "trigger";
    f.layoutMode = "HORIZONTAL";
    f.counterAxisAlignItems = "CENTER";
    f.paddingTop = 0; f.paddingBottom = 0; f.paddingLeft = 12; f.paddingRight = 12;
    f.itemSpacing = 8;
    f.fills = [await boundPaint("sys/color/light/bg-surface")];
    f.strokes = [await boundPaint("sys/color/light/border-default")];
    f.strokeWeight = 1;
    await bindRadius(f, "sys/radius/control");
    f.appendChild(await mkText("Actions", "Medium", 14, "sys/color/light/text-primary", "label"));
    f.primaryAxisSizingMode = "AUTO";
    f.counterAxisSizingMode = "FIXED";
    f.resize(f.width, 36);
    return f;
  };

  const trig = figma.createComponent();
  trig.name = "State=Trigger";
  const trigInner = await buildTriggerFrame();
  trig.appendChild(trigInner);
  trig.fills = [];
  trig.layoutMode = "HORIZONTAL";
  trig.primaryAxisSizingMode = "AUTO";
  trig.counterAxisSizingMode = "AUTO";
  trig.description = "SIS Menu trigger. 36px, padding 0/12, bg-surface, 1px border-default, radius control, label 14/500 text-primary, hover bg-hover. Code: packages/react/src/Menu.tsx";

  // open: trigger with popup below
  const open = figma.createComponent();
  open.name = "State=Open";
  open.layoutMode = "VERTICAL";
  open.itemSpacing = 4;
  open.paddingTop = 16; open.paddingBottom = 16; open.paddingLeft = 16; open.paddingRight = 16;
  open.counterAxisAlignItems = "MIN";
  open.counterAxisSizingMode = "AUTO";
  open.fills = [];
  open.appendChild(await buildTriggerFrame());

  const popup = figma.createFrame();
  popup.name = "popup";
  popup.layoutMode = "VERTICAL";
  popup.itemSpacing = 2;
  popup.paddingTop = 4; popup.paddingBottom = 4; popup.paddingLeft = 4; popup.paddingRight = 4;
  popup.fills = [await boundPaint("sys/color/light/bg-raised")];
  popup.strokes = [await boundPaint("sys/color/light/border-subtle")];
  popup.strokeWeight = 1;
  popup.effects = SHADOW_HIGH;
  await bindRadius(popup, "sys/radius/panel");
  popup.resize(200, 100);
  for (const label of ["View profile", "Edit settings", "Sign out"]) {
    const item = figma.createFrame();
    item.name = "item/" + label;
    item.layoutMode = "HORIZONTAL";
    item.counterAxisAlignItems = "CENTER";
    item.paddingTop = 8; item.paddingBottom = 8; item.paddingLeft = 12; item.paddingRight = 12;
    item.fills = [];
    await bindRadius(item, "sys/radius/control");
    item.appendChild(await mkText(label, "Regular", 14, "sys/color/light/text-primary", label));
    popup.appendChild(item);
    item.layoutSizingHorizontal = "FILL";
    item.counterAxisSizingMode = "AUTO";
    item.primaryAxisSizingMode = "AUTO";
    item.layoutSizingHorizontal = "FILL";
  }
  open.appendChild(popup);
  popup.layoutSizingHorizontal = "FIXED";
  popup.layoutSizingVertical = "HUG";
  open.description = "SIS Menu. Popup min-width 180, bg-raised, 1px border-subtle, radius panel, shadow-high, padding 4; items 14/400 text-primary, padding 8/12, radius control, hover bg-hover. Code: packages/react/src/Menu.tsx";

  const set = figma.combineAsVariants([trig, open], figma.currentPage);
  set.name = "Menu";
  set.layoutMode = "HORIZONTAL";
  set.itemSpacing = 24;
  set.paddingLeft = set.paddingRight = set.paddingTop = set.paddingBottom = 24;
  set.primaryAxisSizingMode = "AUTO";
  set.counterAxisSizingMode = "AUTO";
  set.fills = [];

  const fam = figma.createFrame();
  fam.name = "family/Menu";
  fam.layoutMode = "VERTICAL";
  fam.itemSpacing = 16;
  fam.paddingTop = 24; fam.paddingBottom = 24; fam.paddingLeft = 24; fam.paddingRight = 24;
  fam.layoutSizingHorizontal = "HUG";
  fam.layoutSizingVertical = "HUG";
  fam.fills = [await boundPaint("sys/color/light/bg-surface")];
  fam.strokes = [await boundPaint("sys/color/light/border-subtle")];
  fam.strokeWeight = 1;
  await bindRadius(fam, "sys/radius/large-container");
  fam.appendChild(await mkText("MENU", "Semi Bold", 14, "sys/color/light/text-primary", "MENU"));
  fam.appendChild(set);
  root.appendChild(fam);

  const ex = figma.createFrame();
  ex.name = "family/Menu examples";
  ex.layoutMode = "VERTICAL";
  ex.itemSpacing = 16;
  ex.paddingTop = 24; ex.paddingBottom = 24; ex.paddingLeft = 24; ex.paddingRight = 24;
  ex.layoutSizingHorizontal = "HUG";
  ex.layoutSizingVertical = "HUG";
  ex.fills = [await boundPaint("sys/color/light/bg-surface")];
  ex.strokes = [await boundPaint("sys/color/light/border-subtle")];
  ex.strokeWeight = 1;
  await bindRadius(ex, "sys/radius/large-container");
  ex.appendChild(await mkText("MENU — INSTANCES", "Semi Bold", 14, "sys/color/light/text-primary", "MENU — INSTANCES"));
  const inst = figma.createFrame();
  inst.name = "instances";
  inst.layoutMode = "HORIZONTAL";
  inst.itemSpacing = 16;
  inst.fills = [];
  inst.layoutSizingHorizontal = "HUG";
  inst.layoutSizingVertical = "HUG";
  inst.appendChild(trig.createInstance());
  inst.appendChild(open.createInstance());
  ex.appendChild(inst);
  root.appendChild(ex);

  return [
    `set ${set.id}: ${set.children.map(c => `${c.id} "${c.name}" ${Math.round(c.width)}x${Math.round(c.height)}`).join(" | ")}`,
    `family/Menu ${fam.id} ${Math.round(fam.width)}x${Math.round(fam.height)}`,
    `family/Menu examples ${ex.id} ${Math.round(ex.width)}x${Math.round(ex.height)}`
  ].join("\n");
})()
