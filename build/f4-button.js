async (figma) => {

const DATA = {"REF":{"brand":{"50":"#FFF1F2","100":"#FFE0E2","200":"#FFC4C7","300":"#FF9BA0","400":"#F9646D","500":"#EA232B","600":"#CD1722","700":"#AB1420","800":"#8E1621","900":"#761923","950":"#430A10"},"neutral":{"0":"#FFFFFF","50":"#FAFAFA","100":"#F4F4F5","200":"#E4E4E7","300":"#D4D4D8","400":"#A1A1AA","500":"#71717A","600":"#52525B","700":"#3F3F46","800":"#27272A","900":"#18181B","950":"#09090B"},"success":{"50":"#F0FDF4","100":"#DCFCE7","200":"#BBF7D0","300":"#86EFAC","400":"#4ADE80","500":"#22C55E","600":"#15803D","700":"#167139","800":"#166534","900":"#14532D","950":"#052E16"},"warning":{"50":"#FFFBEB","100":"#FEF3C7","200":"#FDE68A","300":"#FCD34D","400":"#FBBF24","500":"#F59E0B","600":"#B45309","700":"#A14B08","800":"#92400E","900":"#78350F","950":"#451A03"},"danger":{"50":"#FFF1F2","100":"#FFE4E6","200":"#FECDD3","300":"#FDA4AF","400":"#FB7185","500":"#F43F5E","600":"#BE123C","700":"#AF1238","800":"#9F1239","900":"#881337","950":"#4C0519"},"info":{"50":"#EFF6FF","100":"#DBEAFE","200":"#BFDBFE","300":"#93C5FD","400":"#60A5FA","500":"#3B82F6","600":"#1D4ED8","700":"#1E45BB","800":"#1E40AF","900":"#1E3A8A","950":"#172554"},"violet":{"50":"#F5F3FF","100":"#EDE9FE","200":"#DDD6FE","300":"#C4B5FD","400":"#A78BFA","500":"#8B5CF6","600":"#7C3AED","700":"#6D28D9","800":"#5B21B6","900":"#4C1D95","950":"#2E1065"},"cyan":{"50":"#ECFEFF","100":"#CFFAFE","200":"#A5F3FC","300":"#67E8F9","400":"#22D3EE","500":"#06B6D4","600":"#0891B2","700":"#0E7490","800":"#155E75","900":"#164E63","950":"#083344"}},"LIGHT":["action-disabled-bg","action-disabled-border","action-disabled-fg","action-ghost-bg","action-ghost-fg","action-ghost-hover","action-ghost-pressed","action-primary-bg","action-primary-border","action-primary-border-hover","action-primary-border-pressed","action-primary-fg","action-primary-hover","action-primary-pressed","action-secondary-bg","action-secondary-border","action-secondary-fg","action-secondary-hover","action-secondary-pressed","bg-canvas","bg-disabled","bg-hover","bg-inverse","bg-pressed","bg-raised","bg-selected","bg-subtle","bg-sunken","bg-surface","border-control","border-control-hover","border-default","border-selected","border-strong","border-subtle","brand-reference","chart-1","chart-2","chart-3","chart-4","chart-5","chart-6","chart-7","chart-8","chart-axis","chart-grid","control-checked-bg","control-checked-border","control-checked-mark","control-unchecked-bg","control-unchecked-border","danger-bg","danger-border","danger-icon","danger-text","danger-tint","destructive-bg","destructive-border","destructive-border-hover","destructive-border-pressed","destructive-fg","destructive-hover","destructive-pressed","focus-gap","focus-ring","icon-brand","icon-default","icon-disabled","icon-muted","info-bg","info-border","info-icon","info-text","info-tint","input-bg","input-border","input-disabled-bg","input-disabled-fg","input-fg","input-focus-border","input-hover-border","input-invalid-bg","input-invalid-border","input-invalid-text","input-placeholder","input-readonly-bg","input-readonly-fg","link-default","link-hover","link-visited","nav-bg","nav-divider","nav-hover","nav-icon","nav-selected-bg","nav-selected-icon","nav-selected-indicator","nav-selected-text","nav-text","scrollbar-thumb","scrollbar-track","selection-bg","selection-text","skeleton-base","skeleton-highlight","success-bg","success-border","success-icon","success-text","success-tint","table-border","table-header-bg","table-header-text","table-row-alternate-bg","table-row-bg","table-row-hover-bg","table-row-selected-bg","table-text","text-brand","text-disabled","text-inverse","text-muted","text-on-brand","text-on-inverse","text-placeholder","text-primary","text-secondary","tooltip-bg","tooltip-text","warning-bg","warning-border","warning-icon","warning-text","warning-tint"],"DARK":["action-disabled-bg","action-disabled-border","action-disabled-fg","action-ghost-bg","action-ghost-fg","action-ghost-hover","action-ghost-pressed","action-primary-bg","action-primary-border","action-primary-border-hover","action-primary-border-pressed","action-primary-fg","action-primary-hover","action-primary-pressed","action-secondary-bg","action-secondary-border","action-secondary-fg","action-secondary-hover","action-secondary-pressed","bg-canvas","bg-disabled","bg-hover","bg-inverse","bg-pressed","bg-raised","bg-selected","bg-subtle","bg-sunken","bg-surface","border-control","border-control-hover","border-default","border-selected","border-strong","border-subtle","brand-reference","chart-1","chart-2","chart-3","chart-4","chart-5","chart-6","chart-7","chart-8","chart-axis","chart-grid","control-checked-bg","control-checked-border","control-checked-mark","control-unchecked-bg","control-unchecked-border","danger-bg","danger-border","danger-icon","danger-text","danger-tint","destructive-bg","destructive-border","destructive-border-hover","destructive-border-pressed","destructive-fg","destructive-hover","destructive-pressed","focus-gap","focus-ring","icon-brand","icon-default","icon-disabled","icon-muted","info-bg","info-border","info-icon","info-text","info-tint","input-bg","input-border","input-disabled-bg","input-disabled-fg","input-fg","input-focus-border","input-hover-border","input-invalid-bg","input-invalid-border","input-invalid-text","input-placeholder","input-readonly-bg","input-readonly-fg","link-default","link-hover","link-visited","nav-bg","nav-divider","nav-hover","nav-icon","nav-selected-bg","nav-selected-icon","nav-selected-indicator","nav-selected-text","nav-text","scrollbar-thumb","scrollbar-track","selection-bg","selection-text","skeleton-base","skeleton-highlight","success-bg","success-border","success-icon","success-text","success-tint","table-border","table-header-bg","table-header-text","table-row-alternate-bg","table-row-bg","table-row-hover-bg","table-row-selected-bg","table-text","text-brand","text-disabled","text-inverse","text-muted","text-on-brand","text-on-inverse","text-placeholder","text-primary","text-secondary","tooltip-bg","tooltip-text","warning-bg","warning-border","warning-icon","warning-text","warning-tint"],"SPACE":{"0":0,"2":2,"4":4,"6":6,"8":8,"12":12,"16":16,"24":24,"32":32,"48":48,"64":64},"RADIUS":{"small":64.0,"control":128.0,"panel":192.0,"large-container":256.0,"avatar":null,"pill":15984.0},"TYPE":{"page-title":{"size":28.0,"weight":600,"lh":36.0},"section-heading":{"size":20.0,"weight":600,"lh":28.0},"subsection-heading":{"size":18.0,"weight":600,"lh":26.0},"body":{"size":16.0,"weight":400,"lh":24.0},"field-label":{"size":14.0,"weight":500,"lh":20.0},"help":{"size":14.0,"weight":400,"lh":20.0},"button":{"size":14.0,"weight":500,"lh":20.0},"navigation":{"size":14.0,"weight":500,"lh":24.0},"table-heading":{"size":14.0,"weight":500,"lh":20.0},"table":{"size":14.0,"weight":400,"lh":20.0}},"DURATIONS":{"immediate":"0ms","micro":"80ms","fast":"120ms","standard":"180ms","slow":"240ms","deliberate":"320ms","emphasis":"480ms"},"EASINGS":{"linear":[0,0,1,1],"ease-in":[0.4,0,1,1],"ease-out":[0,0,0.2,1],"ease-in-out":[0.4,0,0.2,1],"emphasized":[0.2,0,0,1]}};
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
const page = figma.root.children.find((p) => p.name === "Core Components");
await figma.setCurrentPageAsync(page);
let root = page.findOne((n) => n.name === "Core Components / Root");
if (root) {
  for (const nm of ["family/Button", "family/Button examples"]) {
    const old = root.findOne((n) => n.name === nm);
    if (old) old.remove();
  }
} else {
  root = aframe("Core Components / Root", "VERTICAL", 48, 64, bound("sys.color.light.bg-canvas") || paint("#FAFAFA"));
  root.counterAxisSizingMode = "AUTO";
  root.x = 100; root.y = 100;
  page.appendChild(root);
  const t0 = aframe("Title", "VERTICAL", 8, 0, null);
  t0.appendChild(txt("Core Components", 28, 600, "sys.color.light.text-primary"));
  t0.appendChild(txt("Native components bound to sys.color.light variables. Source of truth: packages/react/src.", 14, 400, "sys.color.light.text-secondary"));
  root.appendChild(t0);
}
const title = aframe("Title", "VERTICAL", 8, 0, null);
title.appendChild(txt("Core Components", 28, 600, "sys.color.light.text-primary"));
title.appendChild(txt("Native components bound to sys.color.light variables. Source of truth: packages/react/src.", 14, 400, "sys.color.light.text-secondary"));
root.appendChild(title);

// ---- BUTTON ----
const L = "sys.color.light.";
function btnComponent(type, state) {
  const c = figma.createComponent();
  c.name = "Type=" + type + ", State=" + state;
  c.layoutMode = "HORIZONTAL";
  c.primaryAxisSizingMode = "AUTO";
  c.counterAxisSizingMode = "FIXED";
  c.resize(120, 48);
  c.counterAxisAlignItems = "CENTER";
  c.itemSpacing = 8;
  c.paddingLeft = c.paddingRight = 16;
  c.paddingTop = c.paddingBottom = 0;
  c.cornerRadius = 8;
  const rv = V("sys.radius.control");
  if (rv) { try {
    c.setBoundVariable("topLeftRadius", rv); c.setBoundVariable("topRightRadius", rv);
    c.setBoundVariable("bottomLeftRadius", rv); c.setBoundVariable("bottomRightRadius", rv);
  } catch (e) {} }
  const ghost = type === "Ghost";
  if (state === "Disabled") {
    fillBound(c, L + "action-disabled-bg");
  } else if (ghost) {
    c.fills = [];
  } else {
    fillBound(c, L + (type === "Primary" || state === "Loading" ? "action-primary-bg" : type === "Secondary" ? "action-secondary-bg" : "destructive-bg"));
  }
  if (!ghost && state !== "Disabled") {
    c.effects = [{ type: "DROP_SHADOW", color: { r: 9/255, g: 9/255, b: 11/255, a: 0.06 }, offset: { x: 0, y: 1 }, radius: 2, visible: true, blendMode: "NORMAL" }];
  }
  if (type === "Secondary") {
    c.strokes = [bound(L + "action-secondary-border")].filter(Boolean);
    c.strokeWeight = 1;
  }
  const fgVar = state === "Disabled" ? "action-disabled-fg" : type === "Primary" || state === "Loading" ? "action-primary-fg" : type === "Secondary" ? "action-secondary-fg" : type === "Ghost" ? "action-ghost-fg" : "destructive-fg";
  if (state === "Loading") {
    const spin = figma.createFrame();
    spin.name = "spinner";
    spin.resize(16, 16);
    spin.fills = [];
    spin.layoutMode = "NONE";
    const ring = figma.createEllipse();
    ring.name = "ring";
    ring.resize(16, 16);
    ring.fills = [];
    ring.strokes = [bound(L + "action-primary-fg", 0.35)].filter(Boolean);
    ring.strokeWeight = 2;
    spin.appendChild(ring);
    ring.x = 0; ring.y = 0;
    const arc = figma.createEllipse();
    arc.name = "arc";
    arc.resize(16, 16);
    arc.arcData = { startingAngle: -Math.PI / 2, endingAngle: Math.PI / 2.5, innerRadius: 0.62 };
    fillBound(arc, L + "action-primary-fg");
    spin.appendChild(arc);
    arc.x = 0; arc.y = 0;
    c.appendChild(spin);
  }
  const label = txt(type === "Destructive" ? "Delete" : type === "Ghost" ? "Skip" : type === "Secondary" ? "Cancel" : "Get started", 14, 500, L + fgVar);
  label.name = "label";
  c.appendChild(label);
  c.description = "SIS Button (" + type + ", " + state + "). Binds sys.color.light.* variables. Code: packages/react/src/Button.tsx — variants primary/secondary/ghost/destructive, loading, disabled.";
  return c;
}
const variants = [];
for (const type of ["Primary", "Secondary", "Ghost", "Destructive"]) variants.push(btnComponent(type, "Default"));
variants.push(btnComponent("Primary", "Loading"));
variants.push(btnComponent("Primary", "Disabled"));
const set = figma.combineAsVariants(variants, root);
set.name = "Button";
set.layoutMode = "HORIZONTAL";
set.itemSpacing = 24;
set.paddingLeft = set.paddingRight = set.paddingTop = set.paddingBottom = 24;
set.primaryAxisSizingMode = "AUTO";
set.counterAxisSizingMode = "AUTO";
set.fills = [];
const famCard = aframe("family/Button", "VERTICAL", 16, 24, bound("sys.color.light.bg-surface"));
famCard.cornerRadius = 16;
famCard.strokes = [bound("sys.color.light.border-subtle") || paint("#E4E4E7")];
famCard.strokeWeight = 1;
famCard.appendChild(txt("BUTTON", 14, 600, "sys.color.light.text-primary"));
root.appendChild(famCard);
famCard.appendChild(set);

// Examples row
const exCard = aframe("family/Button examples", "VERTICAL", 12, 24, bound("sys.color.light.bg-surface"));
exCard.cornerRadius = 16;
exCard.strokes = [bound("sys.color.light.border-subtle") || paint("#E4E4E7")];
exCard.strokeWeight = 1;
exCard.appendChild(txt("BUTTON — INSTANCES", 14, 600, "sys.color.light.text-primary"));
const exRow = aframe("instances", "HORIZONTAL", 16, 0, null);
for (const v of set.children) {
  const inst = v.createInstance();
  exRow.appendChild(inst);
}
exCard.appendChild(exRow);
root.appendChild(exCard);
figma.viewport.scrollAndZoomIntoView([root]);
return { ok: true, set: set.id, variants: variants.length };

}