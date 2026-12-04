// Build the Tooltip family on Core Components per docs/ai/figma-design-system-brief.md
(async () => {
  for (const s of ["Regular", "Medium", "Semi Bold", "Bold"]) {
    await figma.loadFontAsync({ family: "Inter", style: s });
  }
  const out = [];
  const root = figma.currentPage.findOne(n => n.name === "Core Components / Root");
  if (!root) throw new Error("root not found");
  if (figma.currentPage.findOne(n => n.name === "family/Tooltip")) {
    return "family/Tooltip already exists — aborting to stay idempotent";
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
  const bind = async (node, field, name) => {
    const v = await getVar(name);
    const paint = figma.variables.setBoundVariableForPaint({ type: "SOLID", color: { r: 0, g: 0, b: 0 } }, "color", v);
    if (field === "fills") node.fills = [paint];
    else if (field === "strokes") node.strokes = [paint];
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
    await bind(t, "fills", fillVar);
    return t;
  };

  // --- trigger: 16px info circle, icon-muted mark, text-inverse glyph ---
  const trig = figma.createComponent();
  trig.name = "State=Trigger";
  trig.layoutMode = "HORIZONTAL";
  trig.primaryAxisAlignItems = "CENTER";
  trig.counterAxisAlignItems = "CENTER";
  trig.resize(16, 16);
  trig.layoutSizingHorizontal = "FIXED";
  trig.layoutSizingVertical = "FIXED";
  await bind(trig, "fills", "sys/color/light/icon-muted");
  await bindRadius(trig, "sys/radius/avatar");
  const glyph = await mkText("i", "Bold", 11, "sys/color/light/text-inverse", "glyph");
  trig.appendChild(glyph);
  trig.description = "SIS Tooltip trigger. Info mark icon-muted with text-inverse glyph; appears on hover or focus. Code: packages/react/src/Tooltip.tsx";

  // --- open: bubble above the trigger, centered ---
  const open = figma.createComponent();
  open.name = "State=Open";
  open.layoutMode = "VERTICAL";
  open.counterAxisAlignItems = "CENTER";
  open.itemSpacing = 8;
  open.paddingTop = 16; open.paddingBottom = 16; open.paddingLeft = 16; open.paddingRight = 16;
  open.fills = [];

  const bubble = figma.createFrame();
  bubble.name = "bubble";
  bubble.layoutMode = "VERTICAL";
  bubble.paddingTop = 4; bubble.paddingBottom = 4; bubble.paddingLeft = 8; bubble.paddingRight = 8;
  await bindRadius(bubble, "sys/radius/control");
  await bind(bubble, "fills", "sys/color/light/tooltip-bg");
  bubble.resize(248, 10);
  bubble.layoutSizingHorizontal = "FIXED";
  bubble.layoutSizingVertical = "HUG";
  const msg = await mkText("Your university ID is the number printed under the barcode on your card.", "Regular", 14, "sys/color/light/tooltip-text", "message");
  bubble.appendChild(msg);
  open.appendChild(bubble);

  const trig2 = figma.createFrame();
  trig2.name = "trigger";
  trig2.layoutMode = "HORIZONTAL";
  trig2.primaryAxisAlignItems = "CENTER";
  trig2.counterAxisAlignItems = "CENTER";
  trig2.resize(16, 16);
  trig2.layoutSizingHorizontal = "FIXED";
  trig2.layoutSizingVertical = "FIXED";
  await bind(trig2, "fills", "sys/color/light/icon-muted");
  await bindRadius(trig2, "sys/radius/avatar");
  const glyph2 = await mkText("i", "Bold", 11, "sys/color/light/text-inverse", "glyph");
  trig2.appendChild(glyph2);
  open.appendChild(trig2);
  open.description = "SIS Tooltip. Bubble tooltip-bg with tooltip-text 14/400, padding 4/8, radius control, max width 32ch, centered above the trigger. Code: packages/react/src/Tooltip.tsx";

  // --- set ---
  const set = figma.combineAsVariants([trig, open], figma.currentPage);
  set.name = "Tooltip";
  set.layoutMode = "HORIZONTAL";
  set.itemSpacing = 24;
  set.paddingLeft = set.paddingRight = set.paddingTop = set.paddingBottom = 24;
  set.primaryAxisSizingMode = "AUTO";
  set.counterAxisSizingMode = "AUTO";
  set.fills = [];

  // --- family card ---
  const fam = figma.createFrame();
  fam.name = "family/Tooltip";
  fam.layoutMode = "VERTICAL";
  fam.itemSpacing = 16;
  fam.paddingTop = 24; fam.paddingBottom = 24; fam.paddingLeft = 24; fam.paddingRight = 24;
  fam.layoutSizingHorizontal = "HUG";
  fam.layoutSizingVertical = "HUG";
  await bind(fam, "fills", "sys/color/light/bg-surface");
  await bind(fam, "strokes", "sys/color/light/border-subtle");
  fam.strokeWeight = 1;
  await bindRadius(fam, "sys/radius/large-container");
  fam.appendChild(await mkText("TOOLTIP", "Semi Bold", 14, "sys/color/light/text-primary", "TOOLTIP"));
  fam.appendChild(set);
  root.appendChild(fam);

  // --- examples card ---
  const ex = figma.createFrame();
  ex.name = "family/Tooltip examples";
  ex.layoutMode = "VERTICAL";
  ex.itemSpacing = 16;
  ex.paddingTop = 24; ex.paddingBottom = 24; ex.paddingLeft = 24; ex.paddingRight = 24;
  ex.layoutSizingHorizontal = "HUG";
  ex.layoutSizingVertical = "HUG";
  await bind(ex, "fills", "sys/color/light/bg-surface");
  await bind(ex, "strokes", "sys/color/light/border-subtle");
  ex.strokeWeight = 1;
  await bindRadius(ex, "sys/radius/large-container");
  ex.appendChild(await mkText("TOOLTIP — INSTANCES", "Semi Bold", 14, "sys/color/light/text-primary", "TOOLTIP — INSTANCES"));
  const inst = figma.createFrame();
  inst.name = "instances";
  inst.layoutMode = "VERTICAL";
  inst.itemSpacing = 16;
  inst.paddingTop = 0; inst.paddingBottom = 0; inst.paddingLeft = 0; inst.paddingRight = 0;
  inst.fills = [];
  inst.layoutSizingHorizontal = "HUG";
  inst.layoutSizingVertical = "HUG";
  inst.appendChild(trig.createInstance());
  inst.appendChild(open.createInstance());
  ex.appendChild(inst);
  root.appendChild(ex);

  out.push(`set ${set.id} members: ${set.children.map(c => `${c.id} "${c.name}" ${Math.round(c.width)}x${Math.round(c.height)}`).join(" | ")}`);
  out.push(`family/Tooltip ${fam.id} ${Math.round(fam.width)}x${Math.round(fam.height)}`);
  out.push(`family/Tooltip examples ${ex.id} ${Math.round(ex.width)}x${Math.round(ex.height)}`);
  return out.join("\n");
})()
