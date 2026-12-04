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
// idempotent: drop only this script's family cards
for (const child of [...root.children]) {
  if (/^family\/(Skeleton|FileUpload|DateField|NumberField|DataTable)/.test(child.name)) child.remove();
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
function inst(setName, variantName) {
  const set = page.findOne((n) => n.name === setName && n.type === "COMPONENT_SET");
  const kid = set.children.find((c) => c.name === variantName);
  return kid.createInstance();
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
function bareCheckbox() {
  const box = figma.createFrame();
  box.name = "control";
  box.resize(20, 20);
  box.cornerRadius = 6;
  fillBound(box, L + "control-unchecked-bg");
  box.strokes = [bound(L + "control-unchecked-border")].filter(Boolean);
  box.strokeWeight = 1.5;
  return box;
}
function calendarIcon() {
  const g = figma.createFrame();
  g.name = "calendar";
  g.resize(16, 16);
  g.fills = [];
  const body = figma.createRectangle();
  body.resize(14, 12);
  body.x = 1; body.y = 3;
  body.cornerRadius = 2;
  body.fills = [];
  body.strokes = [bound(L + "icon-muted")].filter(Boolean);
  body.strokeWeight = 1.5;
  g.appendChild(body);
  const tick1 = figma.createRectangle();
  tick1.resize(1.5, 4);
  tick1.x = 4.5; tick1.y = 1;
  tick1.cornerRadius = 1;
  fillBound(tick1, L + "icon-muted");
  g.appendChild(tick1);
  const tick2 = figma.createRectangle();
  tick2.resize(1.5, 4);
  tick2.x = 10; tick2.y = 1;
  tick2.cornerRadius = 1;
  fillBound(tick2, L + "icon-muted");
  g.appendChild(tick2);
  const bar = figma.createRectangle();
  bar.resize(14, 1.5);
  bar.x = 1; bar.y = 7;
  fillBound(bar, L + "icon-muted");
  g.appendChild(bar);
  return g;
}

// ---------- SKELETON ----------
function skeletonComponent(type) {
  const c = figma.createComponent();
  c.name = "Type=" + type;
  c.layoutMode = "HORIZONTAL";
  c.primaryAxisSizingMode = "AUTO";
  c.counterAxisSizingMode = "AUTO";
  c.paddingLeft = c.paddingRight = c.paddingTop = c.paddingBottom = 8;
  c.fills = [];
  const bar = type === "Avatar" ? figma.createEllipse() : figma.createRectangle();
  bar.name = "shimmer";
  if (type === "Text") bar.resize(200, 12);
  if (type === "Avatar") bar.resize(40, 40);
  if (type === "Block") bar.resize(320, 120);
  if (type !== "Avatar") radiusBind(bar, type === "Block" ? "sys.radius.panel" : "sys.radius.small", 4);
  fillBound(bar, L + "skeleton-base");
  c.appendChild(bar);
  c.description = "SIS Skeleton. skeleton-base with shimmer to skeleton-highlight (motion in code). Code: packages/react/src/Skeleton.tsx";
  return c;
}
const skelSet = makeSet("Skeleton", ["Text", "Avatar", "Block"].map(skeletonComponent), "HORIZONTAL", 24);
const skelCard = card("family/Skeleton", "SKELETON");
skelCard.appendChild(skelSet);
const skelEx = card("family/Skeleton examples", "SKELETON — INSTANCES");
const skelRow = aframe("instances", "VERTICAL", 12, 0, null);
skelRow.appendChild(inst("Skeleton", "Type=Text"));
skelRow.appendChild(inst("Skeleton", "Type=Avatar"));
skelRow.appendChild(inst("Skeleton", "Type=Block"));
skelEx.appendChild(skelRow);

// ---------- FILE UPLOAD ----------
const up = figma.createComponent();
up.name = "FileUpload";
up.layoutMode = "VERTICAL";
up.primaryAxisSizingMode = "FIXED";
up.counterAxisSizingMode = "FIXED";
up.resize(480, 150);
up.primaryAxisAlignItems = "CENTER";
up.counterAxisAlignItems = "CENTER";
up.itemSpacing = 8;
radiusBind(up, "sys.radius.panel", 12);
fillBound(up, L + "bg-canvas");
up.strokes = [bound(L + "border-default")].filter(Boolean);
up.strokeWeight = 1.5;
up.dashPattern = [6, 6];
const upRow = aframe("cta", "HORIZONTAL", 0, 0, null);
upRow.counterAxisAlignItems = "CENTER";
upRow.appendChild(txt("Choose a file or drop it ", 14, 400, L + "text-secondary"));
upRow.appendChild(txt("here", 14, 500, L + "link-default"));
up.appendChild(upRow);
up.appendChild(txt("PDF or image, up to 10 MB", 12, 400, L + "text-muted"));
up.description = "SIS FileUpload zone. 1.5px dashed border-default on bg-canvas; trigger link-default. Code: packages/react/src/FileUpload.tsx";
const upCard = card("family/FileUpload", "FILE UPLOAD");
upCard.appendChild(up);
const upEx = card("family/FileUpload examples", "FILE UPLOAD — INSTANCE");
upEx.appendChild(up.createInstance());

// ---------- DATE FIELD ----------
function dateComponent(state) {
  const c = figma.createComponent();
  c.name = "State=" + state;
  c.layoutMode = "VERTICAL";
  c.primaryAxisSizingMode = "AUTO";
  c.counterAxisSizingMode = "FIXED";
  c.resize(280, c.height);
  c.itemSpacing = 6;
  c.fills = [];
  c.appendChild(txt("Start date", 14, 500, L + "text-primary"));
  const input = aframe("input", "HORIZONTAL", 8, 0, null);
  input.resize(280, 48);
  input.counterAxisAlignItems = "CENTER";
  input.primaryAxisAlignItems = "SPACE_BETWEEN";
  input.paddingLeft = input.paddingRight = 12;
  radiusBind(input, "sys.radius.control", 8);
  if (state === "Invalid") {
    fillBound(input, L + "input-invalid-bg");
    input.strokes = [bound(L + "input-invalid-border")].filter(Boolean);
  } else {
    fillBound(input, L + "input-bg");
    input.strokes = [bound(L + "input-border")].filter(Boolean);
  }
  input.strokeWeight = 1;
  input.appendChild(txt("yyyy/mm/dd", 14, 400, L + "input-placeholder"));
  input.appendChild(calendarIcon());
  c.appendChild(input);
  input.layoutSizingHorizontal = "FILL";
  c.appendChild(state === "Invalid"
    ? txt("Enter a valid date.", 14, 400, L + "danger-text")
    : txt("Used for the term start.", 14, 400, L + "text-muted"));
  c.description = "SIS DateField. TextField anatomy with a calendar affordance in icon-muted. Code: packages/react/src/DateField.tsx";
  return c;
}
const dateSet = makeSet("DateField", ["Default", "Invalid"].map(dateComponent), "HORIZONTAL", 24);
const dateCard = card("family/DateField", "DATE FIELD");
dateCard.appendChild(dateSet);
const dateEx = card("family/DateField examples", "DATE FIELD — INSTANCES");
const dateRow = aframe("instances", "VERTICAL", 16, 0, null);
dateRow.appendChild(inst("DateField", "State=Default"));
dateRow.appendChild(inst("DateField", "State=Invalid"));
dateEx.appendChild(dateRow);

// ---------- NUMBER FIELD ----------
function numberComponent(state) {
  const c = figma.createComponent();
  c.name = "State=" + state;
  c.layoutMode = "VERTICAL";
  c.primaryAxisSizingMode = "AUTO";
  c.counterAxisSizingMode = "FIXED";
  c.resize(200, c.height);
  c.itemSpacing = 6;
  c.fills = [];
  c.appendChild(txt("Credit hours", 14, 500, L + (state === "Disabled" ? "text-disabled" : "text-primary")));
  const input = aframe("input", "HORIZONTAL", 0, 0, null);
  input.resize(200, 48);
  input.counterAxisAlignItems = "CENTER";
  input.paddingLeft = input.paddingRight = 12;
  radiusBind(input, "sys.radius.control", 8);
  if (state === "Disabled") {
    fillBound(input, L + "input-disabled-bg");
    input.strokes = [bound(L + "border-subtle")].filter(Boolean);
    input.appendChild(txt("3", 14, 400, L + "input-disabled-fg"));
  } else {
    fillBound(input, L + "input-bg");
    input.strokes = [bound(L + "input-border")].filter(Boolean);
    input.appendChild(txt("3", 14, 400, L + "input-fg"));
  }
  input.strokeWeight = 1;
  c.appendChild(input);
  input.layoutSizingHorizontal = "FILL";
  c.appendChild(txt("1 to 6 hours.", 14, 400, L + "text-muted"));
  c.description = "SIS NumberField. TextField anatomy, tabular numerals. Code: packages/react/src/NumberField.tsx";
  return c;
}
const numSet = makeSet("NumberField", ["Default", "Disabled"].map(numberComponent), "HORIZONTAL", 24);
const numCard = card("family/NumberField", "NUMBER FIELD");
numCard.appendChild(numSet);
const numEx = card("family/NumberField examples", "NUMBER FIELD — INSTANCE");
numEx.appendChild(inst("NumberField", "State=Default"));

// ---------- DATA TABLE ----------
const table = figma.createComponent();
table.name = "DataTable";
table.layoutMode = "VERTICAL";
table.primaryAxisSizingMode = "AUTO";
table.counterAxisSizingMode = "FIXED";
table.resize(480, table.height);
table.itemSpacing = 0;
table.fills = [];
radiusBind(table, "sys.radius.panel", 12);
table.strokes = [bound(L + "table-border")].filter(Boolean);
table.strokeWeight = 1;
table.clipsContent = true;
const head = aframe("header", "HORIZONTAL", 16, 0, null);
head.resize(480, 44);
head.paddingLeft = head.paddingRight = 16;
head.counterAxisAlignItems = "CENTER";
fillBound(head, L + "table-header-bg");
const h1 = txt("Student", 14, 500, L + "table-header-text");
head.appendChild(h1);
h1.layoutSizingHorizontal = "FILL";
const h2 = txt("Grade", 14, 500, L + "table-header-text");
head.appendChild(h2);
table.appendChild(head);
head.layoutSizingHorizontal = "FILL";
const rows = [["Omar Khaled", "96", false], ["Mariam Adel", "78", true], ["Youssef Nabil", "85", false]];
for (const [name, grade, alt] of rows) {
  const row = aframe("row/" + name, "HORIZONTAL", 16, 0, null);
  row.resize(480, 44);
  row.paddingLeft = row.paddingRight = 16;
  row.counterAxisAlignItems = "CENTER";
  fillBound(row, L + (alt ? "table-row-alternate-bg" : "table-row-bg"));
  row.appendChild(bareCheckbox());
  const nm = txt(name, 14, 400, L + "table-text");
  row.appendChild(nm);
  nm.layoutSizingHorizontal = "FILL";
  row.appendChild(txt(grade, 14, 400, L + "table-text"));
  table.appendChild(row);
  row.layoutSizingHorizontal = "FILL";
}
table.description = "SIS DataTable. Header table-header-bg, rows table-row-bg with alternate-bg, controls and text per role. Code: packages/react/src/DataTable.tsx";
const tableCard = card("family/DataTable", "DATA TABLE");
tableCard.appendChild(table);
const tableEx = card("family/DataTable examples", "DATA TABLE — INSTANCE");
tableEx.appendChild(table.createInstance());

figma.viewport.scrollAndZoomIntoView([root]);
return { ok: true, sets: { skeleton: skelSet.id, date: dateSet.id, number: numSet.id, table: table.id } };

}