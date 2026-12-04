async (figma) => {

const DATA = {"REF":{"brand":{"50":"#FFF1F2","100":"#FFE0E2","200":"#FFC4C7","300":"#FF9BA0","400":"#F9646D","500":"#EA232B","600":"#CD1722","700":"#AB1420","800":"#8E1621","900":"#761923","950":"#430A10"},"neutral":{"0":"#FFFFFF","50":"#FAFAFA","100":"#F4F4F5","200":"#E4E4E7","300":"#D4D4D8","400":"#A1A1AA","500":"#71717A","600":"#52525B","700":"#3F3F46","800":"#27272A","900":"#18181B","950":"#09090B"},"success":{"50":"#F0FDF4","100":"#DCFCE7","200":"#BBF7D0","300":"#86EFAC","400":"#4ADE80","500":"#22C55E","600":"#15803D","700":"#167139","800":"#166534","900":"#14532D","950":"#052E16"},"warning":{"50":"#FFFBEB","100":"#FEF3C7","200":"#FDE68A","300":"#FCD34D","400":"#FBBF24","500":"#F59E0B","600":"#B45309","700":"#A14B08","800":"#92400E","900":"#78350F","950":"#451A03"},"danger":{"50":"#FFF1F2","100":"#FFE4E6","200":"#FECDD3","300":"#FDA4AF","400":"#FB7185","500":"#F43F5E","600":"#BE123C","700":"#AF1238","800":"#9F1239","900":"#881337","950":"#4C0519"},"info":{"50":"#EFF6FF","100":"#DBEAFE","200":"#BFDBFE","300":"#93C5FD","400":"#60A5FA","500":"#3B82F6","600":"#1D4ED8","700":"#1E45BB","800":"#1E40AF","900":"#1E3A8A","950":"#172554"},"violet":{"50":"#F5F3FF","100":"#EDE9FE","200":"#DDD6FE","300":"#C4B5FD","400":"#A78BFA","500":"#8B5CF6","600":"#7C3AED","700":"#6D28D9","800":"#5B21B6","900":"#4C1D95","950":"#2E1065"},"cyan":{"50":"#ECFEFF","100":"#CFFAFE","200":"#A5F3FC","300":"#67E8F9","400":"#22D3EE","500":"#06B6D4","600":"#0891B2","700":"#0E7490","800":"#155E75","900":"#164E63","950":"#083344"}},"LIGHT":["action-disabled-bg","action-disabled-border","action-disabled-fg","action-ghost-bg","action-ghost-fg","action-ghost-hover","action-ghost-pressed","action-primary-bg","action-primary-border","action-primary-border-hover","action-primary-border-pressed","action-primary-fg","action-primary-hover","action-primary-pressed","action-secondary-bg","action-secondary-border","action-secondary-fg","action-secondary-hover","action-secondary-pressed","bg-canvas","bg-disabled","bg-hover","bg-inverse","bg-pressed","bg-raised","bg-selected","bg-subtle","bg-sunken","bg-surface","border-control","border-control-hover","border-default","border-selected","border-strong","border-subtle","brand-reference","chart-1","chart-2","chart-3","chart-4","chart-5","chart-6","chart-7","chart-8","chart-axis","chart-grid","control-checked-bg","control-checked-border","control-checked-mark","control-unchecked-bg","control-unchecked-border","danger-bg","danger-border","danger-icon","danger-text","danger-tint","destructive-bg","destructive-border","destructive-border-hover","destructive-border-pressed","destructive-fg","destructive-hover","destructive-pressed","focus-gap","focus-ring","icon-brand","icon-default","icon-disabled","icon-muted","info-bg","info-border","info-icon","info-text","info-tint","input-bg","input-border","input-disabled-bg","input-disabled-fg","input-fg","input-focus-border","input-hover-border","input-invalid-bg","input-invalid-border","input-invalid-text","input-placeholder","input-readonly-bg","input-readonly-fg","link-default","link-hover","link-visited","nav-bg","nav-divider","nav-hover","nav-icon","nav-selected-bg","nav-selected-icon","nav-selected-indicator","nav-selected-text","nav-text","scrollbar-thumb","scrollbar-track","selection-bg","selection-text","skeleton-base","skeleton-highlight","success-bg","success-border","success-icon","success-text","success-tint","table-border","table-header-bg","table-header-text","table-row-alternate-bg","table-row-bg","table-row-hover-bg","table-row-selected-bg","table-text","text-brand","text-disabled","text-inverse","text-muted","text-on-brand","text-on-inverse","text-placeholder","text-primary","text-secondary","tooltip-bg","tooltip-text","warning-bg","warning-border","warning-icon","warning-text","warning-tint"],"DARK":["action-disabled-bg","action-disabled-border","action-disabled-fg","action-ghost-bg","action-ghost-fg","action-ghost-hover","action-ghost-pressed","action-primary-bg","action-primary-border","action-primary-border-hover","action-primary-border-pressed","action-primary-fg","action-primary-hover","action-primary-pressed","action-secondary-bg","action-secondary-border","action-secondary-fg","action-secondary-hover","action-secondary-pressed","bg-canvas","bg-disabled","bg-hover","bg-inverse","bg-pressed","bg-raised","bg-selected","bg-subtle","bg-sunken","bg-surface","border-control","border-control-hover","border-default","border-selected","border-strong","border-subtle","brand-reference","chart-1","chart-2","chart-3","chart-4","chart-5","chart-6","chart-7","chart-8","chart-axis","chart-grid","control-checked-bg","control-checked-border","control-checked-mark","control-unchecked-bg","control-unchecked-border","danger-bg","danger-border","danger-icon","danger-text","danger-tint","destructive-bg","destructive-border","destructive-border-hover","destructive-border-pressed","destructive-fg","destructive-hover","destructive-pressed","focus-gap","focus-ring","icon-brand","icon-default","icon-disabled","icon-muted","info-bg","info-border","info-icon","info-text","info-tint","input-bg","input-border","input-disabled-bg","input-disabled-fg","input-fg","input-focus-border","input-hover-border","input-invalid-bg","input-invalid-border","input-invalid-text","input-placeholder","input-readonly-bg","input-readonly-fg","link-default","link-hover","link-visited","nav-bg","nav-divider","nav-hover","nav-icon","nav-selected-bg","nav-selected-icon","nav-selected-indicator","nav-selected-text","nav-text","scrollbar-thumb","scrollbar-track","selection-bg","selection-text","skeleton-base","skeleton-highlight","success-bg","success-border","success-icon","success-text","success-tint","table-border","table-header-bg","table-header-text","table-row-alternate-bg","table-row-bg","table-row-hover-bg","table-row-selected-bg","table-text","text-brand","text-disabled","text-inverse","text-muted","text-on-brand","text-on-inverse","text-placeholder","text-primary","text-secondary","tooltip-bg","tooltip-text","warning-bg","warning-border","warning-icon","warning-text","warning-tint"],"SPACE":{"0":0,"2":0.125,"4":0.25,"6":0.375,"8":0.5,"12":0.75,"16":1,"24":1.5,"32":2,"48":3,"64":4},"RADIUS":{"small":4.0,"control":8.0,"panel":12.0,"large-container":16.0,"avatar":null,"pill":999.0},"TYPE":{"page-title":{"size":28.0,"weight":600,"lh":36.0},"section-heading":{"size":20.0,"weight":600,"lh":28.0},"subsection-heading":{"size":18.0,"weight":600,"lh":26.0},"body":{"size":16.0,"weight":400,"lh":24.0},"field-label":{"size":14.0,"weight":500,"lh":20.0},"help":{"size":14.0,"weight":400,"lh":20.0},"button":{"size":14.0,"weight":500,"lh":20.0},"navigation":{"size":14.0,"weight":500,"lh":24.0},"table-heading":{"size":14.0,"weight":500,"lh":20.0},"table":{"size":14.0,"weight":400,"lh":20.0}},"DURATIONS":{"immediate":"0ms","micro":"80ms","fast":"120ms","standard":"180ms","slow":"240ms","deliberate":"320ms","emphasis":"480ms"},"EASINGS":{"linear":[0,0,1,1],"ease-in":[0.4,0,1,1],"ease-out":[0,0,0.2,1],"ease-in-out":[0.4,0,0.2,1],"emphasized":[0.2,0,0,1]}};
const ALLV = await figma.variables.getLocalVariablesAsync();
function V(name) {
  const cands = [name, name.replace(/\//g, "."), name.replace(/\./g, "/")];
  for (const c of cands) {
    const hit = ALLV.find((x) => x.name === c);
    if (hit) return hit;
  }
  return null;
}
function paint(hex, opacity) {
  if (!hex) return { type: "SOLID", color: { r: 0, g: 0, b: 0 }, opacity: 0 };
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  return { type: "SOLID", color: { r, g, b }, opacity: opacity === undefined ? 1 : opacity };
}
function bound(varName, opacity) {
  if (!varName) return null;
  const v = V(varName);
  if (!v) return null;
  const p = figma.variables.setBoundVariableForPaint(
    { type: "SOLID", color: { r: 0, g: 0, b: 0 }, opacity: opacity === undefined ? 1 : opacity },
    "color",
    v
  );
  return p;
}
function fillBound(node, varName, opacity) {
  const p = bound(varName, opacity);
  if (p) node.fills = [p];
  return p != null;
}
async function loadFonts() {
  const fam = "IBM Plex Sans Arabic";
  const fallback = "Inter";
  const want = ["Regular", "Medium", "SemiBold", "Semi Bold", "Bold"];
  for (const style of want) {
    for (const family of [fam, fallback]) {
      try { await figma.loadFontAsync({ family, style }); FONT_OK[family + "|" + style] = true; } catch (e) {}
    }
  }
}
const FONT_OK = {};
function famStyle(weight) {
  const fam = "IBM Plex Sans Arabic";
  const style = weight >= 600 ? (FONT_OK[fam + "|SemiBold"] ? "SemiBold" : FONT_OK[fam + "|Semi Bold"] ? "Semi Bold" : "Bold")
    : weight === 500 ? "Medium" : "Regular";
  if (FONT_OK[fam + "|" + style] || FONT_OK[fam + "|Semi Bold"] || FONT_OK[fam + "|SemiBold"] || FONT_OK[fam + "|Medium"] || FONT_OK[fam + "|Regular"]) return { family: fam, style };
  return { family: "Inter", style: weight >= 600 ? "Semi Bold" : weight === 500 ? "Medium" : "Regular" };
}
function txt(chars, size, weight, varName, hexFallback, opacity) {
  const t = figma.createText();
  t.fontName = famStyle(weight);
  t.characters = chars;
  t.fontSize = size;
  const p = bound(varName, opacity);
  if (p) t.fills = [p];
  else t.fills = [paint(hexFallback || "#18181B", opacity)];
  return t;
}
function aframe(name, dir, gap, pad, fill) {
  const f = figma.createFrame();
  f.name = name;
  f.layoutMode = dir;
  f.itemSpacing = gap;
  f.paddingLeft = f.paddingRight = f.paddingTop = f.paddingBottom = pad;
  f.primaryAxisSizingMode = "AUTO";
  f.counterAxisSizingMode = "AUTO";
  f.fills = fill ? [fill] : [];
  return f;
}
function lum(hex) {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
await loadFonts();
await figma.loadAllPagesAsync();
await figma.setCurrentPageAsync(figma.root.children.find((p) => p.name === "Core Components"));
const page = figma.root.children.find((p) => p.name === "Core Components");
const root = page.findOne((n) => n.name === "Core Components / Root");
const L = "sys.color.light.";
// idempotent: drop only this script's family cards and stray sets
for (const child of [...root.children]) {
  if (/^family\/(Dialog|Drawer|Tooltip|Menu)/.test(child.name)) child.remove();
  if (child.type === "COMPONENT_SET" && /^(Dialog|Drawer|Tooltip|Menu)$/.test(child.name)) child.remove();
}

function card(name, titleText) {
  const c = aframe(name, "VERTICAL", 16, 24, bound(L + "bg-surface"));
  c.cornerRadius = 16;
  c.strokes = [bound(L + "border-subtle") || paint("#E4E4E7")];
  c.strokeWeight = 1;
  c.appendChild(txt(titleText, 14, 600, L + "text-primary"));
  root.appendChild(c);
  return c;
}
function radiusBind(node, varName, fallback) {
  const rv = V(varName);
  if (rv) {
    try {
      node.setBoundVariable("topLeftRadius", rv);
      node.setBoundVariable("topRightRadius", rv);
      node.setBoundVariable("bottomLeftRadius", rv);
      node.setBoundVariable("bottomRightRadius", rv);
      return;
    } catch (e) {}
  }
  if (fallback !== undefined) node.cornerRadius = fallback;
}
function makeSet(name, comps, dir, spacing) {
  const set = figma.combineAsVariants(comps, root);
  set.name = name;
  set.layoutMode = dir;
  set.itemSpacing = spacing;
  set.paddingLeft = set.paddingRight = set.paddingTop = set.paddingBottom = 24;
  set.primaryAxisSizingMode = "AUTO";
  set.counterAxisSizingMode = "AUTO";
  set.fills = [];
  return set;
}
function inlineBtn(label, variant) {
  const b = aframe("btn/" + label, "HORIZONTAL", 0, 0, null);
  b.resize(120, 48);
  b.primaryAxisAlignItems = "CENTER";
  b.counterAxisAlignItems = "CENTER";
  radiusBind(b, "sys.radius.control", 8);
  if (variant === "primary") {
    fillBound(b, L + "action-primary-bg");
    b.effects = [{ type: "DROP_SHADOW", color: { r: 9/255, g: 9/255, b: 11/255, a: 0.06 }, offset: { x: 0, y: 1 }, radius: 2, visible: true, blendMode: "NORMAL" }];
    b.appendChild(txt(label, 14, 500, L + "action-primary-fg"));
  } else {
    fillBound(b, L + "action-secondary-bg");
    b.strokes = [bound(L + "action-secondary-border")].filter(Boolean);
    b.strokeWeight = 1;
    b.appendChild(txt(label, 14, 500, L + "action-secondary-fg"));
  }
  return b;
}
function inst(setName, variantName) {
  const set = page.findOne((n) => n.name === setName && n.type === "COMPONENT_SET");
  const kid = set.children.find((c) => c.name === variantName);
  return kid.createInstance();
}
function closeGlyph() {
  const x = txt("\u00D7", 18, 400, L + "icon-default");
  x.name = "close";
  return x;
}
function triggerBtn(label) {
  const t = aframe("trigger", "HORIZONTAL", 0, 0, null);
  t.resize(120, 36);
  t.primaryAxisAlignItems = "CENTER";
  t.counterAxisAlignItems = "CENTER";
  radiusBind(t, "sys.radius.control", 8);
  fillBound(t, L + "bg-surface");
  t.strokes = [bound(L + "border-default")].filter(Boolean);
  t.strokeWeight = 1;
  t.appendChild(txt(label, 14, 500, L + "text-primary"));
  return t;
}

// ---------- DIALOG ----------
function dialogComponent(state) {
  const c = figma.createComponent();
  c.name = "State=" + state;
  c.layoutMode = "HORIZONTAL";
  c.primaryAxisSizingMode = "AUTO";
  c.counterAxisSizingMode = "AUTO";
  c.counterAxisAlignItems = "CENTER";
  c.itemSpacing = 24;
  c.paddingLeft = c.paddingRight = c.paddingTop = c.paddingBottom = 24;
  c.fills = [];
  if (state === "Trigger") {
    c.appendChild(inlineBtn("Open dialog", "primary"));
  } else {
    const scrim = figma.createRectangle();
    scrim.name = "scrim";
    scrim.resize(560, 360);
    scrim.fills = [bound("ref.color.neutral.950", 0.5)].filter(Boolean);
    radiusBind(scrim, "sys.radius.large-container", 24);
    c.appendChild(scrim);
    const dlg = aframe("dialog", "VERTICAL", 12, 0, null);
    dlg.resize(440, dlg.height);
    dlg.paddingLeft = dlg.paddingRight = dlg.paddingTop = dlg.paddingBottom = 24;
    radiusBind(dlg, "sys.radius.large-container", 24);
    fillBound(dlg, L + "bg-raised");
    dlg.effects = [{ type: "DROP_SHADOW", color: { r: 9/255, g: 9/255, b: 11/255, a: 0.16 }, offset: { x: 0, y: 8 }, radius: 24, visible: true, blendMode: "NORMAL" }];
    const head = aframe("header", "HORIZONTAL", 16, 0, null);
    head.primaryAxisAlignItems = "SPACE_BETWEEN";
    head.counterAxisAlignItems = "CENTER";
    head.appendChild(txt("Course details", 20, 700, L + "text-primary"));
    head.appendChild(closeGlyph());
    dlg.appendChild(head);
    head.layoutSizingHorizontal = "FILL";
    const body = txt("Applied Mathematics — MATH 201. Dr. Sahar Hassan. Sunday and Tuesday, 10:00 to 11:30.", 14, 400, L + "text-secondary");
    body.name = "body";
    dlg.appendChild(body);
    const foot = aframe("footer", "HORIZONTAL", 8, 0, null);
    foot.paddingTop = 16;
    foot.primaryAxisAlignItems = "MAX";
    foot.strokes = [bound(L + "border-subtle")].filter(Boolean);
    foot.strokeWeight = 1;
    foot.strokeAlign = "INSIDE";
    foot.appendChild(inlineBtn("Cancel", "secondary"));
    foot.appendChild(inlineBtn("Save changes", "primary"));
    dlg.appendChild(foot);
    foot.layoutSizingHorizontal = "FILL";
    c.appendChild(dlg);
  }
  c.description = "SIS Dialog. Overlay scrim neutral/950 at 50%, card bg-raised radius large-container shadow-high. Code: packages/react/src/Dialog.tsx";
  return c;
}
const dlgSet = makeSet("Dialog", ["Trigger", "Open"].map(dialogComponent), "HORIZONTAL", 24);
const dlgCard = card("family/Dialog", "DIALOG");
dlgCard.appendChild(dlgSet);
const dlgEx = card("family/Dialog examples", "DIALOG — INSTANCES");
const dlgRow = aframe("instances", "VERTICAL", 24, 0, null);
dlgRow.appendChild(inst("Dialog", "State=Trigger"));
dlgRow.appendChild(inst("Dialog", "State=Open"));
dlgEx.appendChild(dlgRow);

// ---------- DRAWER ----------
function drawerComponent(side) {
  const c = figma.createComponent();
  c.name = "Side=" + side;
  c.layoutMode = "HORIZONTAL";
  c.primaryAxisSizingMode = "FIXED";
  c.counterAxisSizingMode = "FIXED";
  c.resize(480, 400);
  c.fills = [];
  const panel = aframe("panel", "VERTICAL", 12, 0, null);
  panel.resize(420, 400);
  panel.paddingLeft = panel.paddingRight = panel.paddingTop = panel.paddingBottom = 24;
  fillBound(panel, L + "bg-raised");
  panel.effects = [{ type: "DROP_SHADOW", color: { r: 9/255, g: 9/255, b: 11/255, a: 0.16 }, offset: { x: 0, y: 8 }, radius: 24, visible: true, blendMode: "NORMAL" }];
  const head = aframe("header", "HORIZONTAL", 16, 0, null);
  head.primaryAxisAlignItems = "SPACE_BETWEEN";
  head.counterAxisAlignItems = "CENTER";
  head.appendChild(txt("Notifications", 20, 700, L + "text-primary"));
  head.appendChild(closeGlyph());
  panel.appendChild(head);
  head.layoutSizingHorizontal = "FILL";
  for (const line of ["Schedule updated for MATH 201", "New message from Dr. Sahar Hassan", "Midterm grades published"]) {
    const row = aframe("item", "HORIZONTAL", 8, 0, null);
    row.paddingBottom = 8;
    row.strokes = [bound(L + "border-subtle")].filter(Boolean);
    row.strokeWeight = 1;
    row.strokeAlign = "INSIDE";
    row.appendChild(txt(line, 14, 400, L + "text-secondary"));
    panel.appendChild(row);
    row.layoutSizingHorizontal = "FILL";
  }
  c.appendChild(panel);
  if (side === "End") c.primaryAxisAlignItems = "MAX";
  c.description = "SIS Drawer (420 wide). bg-raised + shadow-high, slides from inline-start or inline-end. Code: packages/react/src/Drawer.tsx";
  return c;
}
const drawerSet = makeSet("Drawer", ["Start", "End"].map(drawerComponent), "HORIZONTAL", 24);
const drawerCard = card("family/Drawer", "DRAWER");
drawerCard.appendChild(drawerSet);
const drawerEx = card("family/Drawer examples", "DRAWER — INSTANCE");
drawerEx.appendChild(inst("Drawer", "Side=End"));

// ---------- TOOLTIP ----------
function tooltipComponent(state) {
  const c = figma.createComponent();
  c.name = "State=" + state;
  c.layoutMode = "VERTICAL";
  c.primaryAxisSizingMode = "AUTO";
  c.counterAxisSizingMode = "AUTO";
  c.counterAxisAlignItems = "CENTER";
  c.itemSpacing = 8;
  c.paddingLeft = c.paddingRight = c.paddingTop = c.paddingBottom = 16;
  c.fills = [];
  if (state === "Visible") {
    const bubble = aframe("bubble", "HORIZONTAL", 0, 0, null);
    bubble.paddingLeft = bubble.paddingRight = 8;
    bubble.paddingTop = bubble.paddingBottom = 4;
    radiusBind(bubble, "sys.radius.control", 8);
    fillBound(bubble, L + "tooltip-bg");
    bubble.appendChild(txt("Course prereq: GPA 2.0", 14, 400, L + "tooltip-text"));
    c.appendChild(bubble);
  }
  c.appendChild(triggerBtn("Prerequisites"));
  c.description = "SIS Tooltip. Bubble tooltip-bg/tooltip-text above the trigger. Code: packages/react/src/Tooltip.tsx";
  return c;
}
const tipSet = makeSet("Tooltip", ["Hidden", "Visible"].map(tooltipComponent), "HORIZONTAL", 24);
const tipCard = card("family/Tooltip", "TOOLTIP");
tipCard.appendChild(tipSet);
const tipEx = card("family/Tooltip examples", "TOOLTIP — INSTANCE");
tipEx.appendChild(inst("Tooltip", "State=Visible"));

// ---------- MENU ----------
function menuComponent(state) {
  const c = figma.createComponent();
  c.name = "State=" + state;
  c.layoutMode = "VERTICAL";
  c.primaryAxisSizingMode = "AUTO";
  c.counterAxisSizingMode = "AUTO";
  c.counterAxisAlignItems = "MIN";
  c.itemSpacing = 4;
  c.paddingLeft = c.paddingRight = c.paddingTop = c.paddingBottom = 16;
  c.fills = [];
  c.appendChild(triggerBtn("Actions"));
  if (state === "Open") {
    const popup = aframe("popup", "VERTICAL", 2, 0, null);
    popup.resize(200, popup.height);
    popup.paddingLeft = popup.paddingRight = popup.paddingTop = popup.paddingBottom = 4;
    radiusBind(popup, "sys.radius.panel", 12);
    fillBound(popup, L + "bg-raised");
    popup.strokes = [bound(L + "border-subtle")].filter(Boolean);
    popup.strokeWeight = 1;
    popup.effects = [{ type: "DROP_SHADOW", color: { r: 9/255, g: 9/255, b: 11/255, a: 0.16 }, offset: { x: 0, y: 8 }, radius: 24, visible: true, blendMode: "NORMAL" }];
    const items = [["View details", false], ["Edit schedule", true], ["Remove course", false]];
    for (const [label, hover] of items) {
      const it = aframe("item/" + label, "HORIZONTAL", 0, 0, null);
      it.paddingLeft = it.paddingRight = 12;
      it.paddingTop = it.paddingBottom = 8;
      radiusBind(it, "sys.radius.control", 8);
      if (hover) fillBound(it, L + "bg-hover");
      it.appendChild(txt(label, 14, 400, L + "text-primary"));
      popup.appendChild(it);
      it.layoutSizingHorizontal = "FILL";
    }
    c.appendChild(popup);
  }
  c.description = "SIS Menu. Popup bg-raised + border-subtle + radius panel + shadow-high, items hover bg-hover. Code: packages/react/src/Menu.tsx";
  return c;
}
const menuSet = makeSet("Menu", ["Closed", "Open"].map(menuComponent), "HORIZONTAL", 24);
const menuCard = card("family/Menu", "MENU");
menuCard.appendChild(menuSet);
const menuEx = card("family/Menu examples", "MENU — INSTANCES");
const menuRow = aframe("instances", "VERTICAL", 24, 0, null);
menuRow.appendChild(inst("Menu", "State=Open"));
menuEx.appendChild(menuRow);

figma.viewport.scrollAndZoomIntoView([root]);
return { ok: true, sets: { dialog: dlgSet.id, drawer: drawerSet.id, tooltip: tipSet.id, menu: menuSet.id } };

}