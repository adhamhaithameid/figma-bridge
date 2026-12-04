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
await figma.setCurrentPageAsync(figma.root.children.find((p) => p.name === "Core Components"));
const page = figma.root.children.find((p) => p.name === "Core Components");
const root = page.findOne((n) => n.name === "Core Components / Root");
const L = "sys.color.light.";
// idempotent: drop only this script's family cards
for (const child of [...root.children]) {
  if (/^family\/(Switch|Radio|Avatar|Card|Progress|Toast)/.test(child.name)) child.remove();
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
function examplesCard(key, title) {
  const exCard = card("family/" + key + " examples", title + " — INSTANCES");
  const row = aframe("instances", "HORIZONTAL", 16, 0, null);
  const set = page.findOne((n) => n.name === key && n.type === "COMPONENT_SET");
  for (const v of set.children) row.appendChild(v.createInstance());
  exCard.appendChild(row);
  return exCard;
}

// ---------- SWITCH ----------
function switchComponent(state) {
  const c = figma.createComponent();
  c.name = "State=" + state;
  c.layoutMode = "HORIZONTAL";
  c.primaryAxisSizingMode = "AUTO";
  c.counterAxisSizingMode = "AUTO";
  c.counterAxisAlignItems = "CENTER";
  c.itemSpacing = 8;
  c.fills = [];
  const track = figma.createFrame();
  track.name = "track";
  track.resize(40, 24);
  radiusBind(track, "sys.radius.pill", 12);
  track.layoutMode = "HORIZONTAL";
  track.primaryAxisAlignItems = state === "On" ? "MAX" : "MIN";
  track.counterAxisAlignItems = "CENTER";
  track.paddingLeft = track.paddingRight = 2;
  if (state === "On") {
    fillBound(track, L + "control-checked-bg");
    track.strokes = [bound(L + "control-checked-border")].filter(Boolean);
  } else {
    fillBound(track, L + "control-unchecked-bg");
    track.strokes = [bound(L + "control-unchecked-border")].filter(Boolean);
  }
  track.strokeWeight = 1.5;
  const thumb = figma.createEllipse();
  thumb.name = "thumb";
  thumb.resize(18, 18);
  fillBound(thumb, L + (state === "On" ? "control-checked-mark" : "text-primary"));
  track.appendChild(thumb);
  c.appendChild(track);
  const label = txt(state === "On" ? "Enabled" : "Disabled", 14, 400, L + "text-secondary");
  label.name = "label";
  c.appendChild(label);
  c.description = "SIS Switch (" + state + "). Binds sys.color.light.control-* variables. Code: packages/react/src/Switch.tsx";
  return c;
}
const switchSet = makeSet("Switch", ["Off", "On"].map(switchComponent), "HORIZONTAL", 24);
const swCard = card("family/Switch", "SWITCH");
swCard.appendChild(switchSet);
examplesCard("Switch", "SWITCH");

// ---------- RADIO ----------
function radioComponent(state) {
  const c = figma.createComponent();
  c.name = "State=" + state;
  c.layoutMode = "HORIZONTAL";
  c.primaryAxisSizingMode = "AUTO";
  c.counterAxisSizingMode = "AUTO";
  c.counterAxisAlignItems = "CENTER";
  c.itemSpacing = 8;
  c.fills = [];
  const box = figma.createFrame();
  box.name = "control";
  box.resize(20, 20);
  box.cornerRadius = 10;
  if (state === "Selected") {
    fillBound(box, L + "control-checked-bg");
    box.strokes = [bound(L + "control-checked-border")].filter(Boolean);
    box.strokeWeight = 1.5;
    const dot = figma.createEllipse();
    dot.name = "dot";
    dot.resize(8, 8);
    fillBound(dot, L + "control-checked-mark");
    box.appendChild(dot);
    dot.x = 6; dot.y = 6;
  } else {
    fillBound(box, L + "control-unchecked-bg");
    box.strokes = [bound(L + "control-unchecked-border")].filter(Boolean);
    box.strokeWeight = 1.5;
  }
  c.appendChild(box);
  const label = txt(state === "Selected" ? "Selected option" : "Option", 14, 400, L + "text-primary");
  label.name = "label";
  c.appendChild(label);
  c.description = "SIS Radio (" + state + "). Binds sys.color.light.control-* variables. Code: packages/react/src/Radio.tsx";
  return c;
}
const radioSet = makeSet("Radio", ["Unchecked", "Selected"].map(radioComponent), "HORIZONTAL", 24);
const radioCard = card("family/Radio", "RADIO");
radioCard.appendChild(radioSet);
examplesCard("Radio", "RADIO");

// ---------- AVATAR ----------
function avatarComponent(size) {
  const dims = { sm: [32, 13], md: [40, 15], lg: [48, 18] }[size];
  const c = figma.createComponent();
  c.name = "Size=" + size;
  c.layoutMode = "HORIZONTAL";
  c.primaryAxisSizingMode = "FIXED";
  c.counterAxisSizingMode = "FIXED";
  c.resize(dims[0], dims[0]);
  c.primaryAxisAlignItems = "CENTER";
  c.counterAxisAlignItems = "CENTER";
  radiusBind(c, "sys.radius.avatar", 999);
  fillBound(c, L + "bg-selected");
  const initials = txt("AH", dims[1], 600, L + "text-brand");
  initials.name = "initials";
  c.appendChild(initials);
  c.description = "SIS Avatar (" + size + "). Binds bg-selected / text-brand. Code: packages/react/src/Avatar.tsx";
  return c;
}
const avatarSet = makeSet("Avatar", ["sm", "md", "lg"].map(avatarComponent), "HORIZONTAL", 24);
const avatarCard = card("family/Avatar", "AVATAR");
avatarCard.appendChild(avatarSet);
examplesCard("Avatar", "AVATAR");

// ---------- CARD ----------
const cardComp = figma.createComponent();
cardComp.name = "Card";
cardComp.layoutMode = "VERTICAL";
cardComp.primaryAxisSizingMode = "AUTO";
cardComp.counterAxisSizingMode = "FIXED";
cardComp.resize(320, cardComp.height);
cardComp.itemSpacing = 8;
cardComp.paddingLeft = cardComp.paddingRight = cardComp.paddingTop = cardComp.paddingBottom = 16;
radiusBind(cardComp, "sys.radius.panel", 12);
fillBound(cardComp, L + "bg-surface");
cardComp.effects = [{ type: "DROP_SHADOW", color: { r: 9/255, g: 9/255, b: 11/255, a: 0.08 }, offset: { x: 0, y: 1 }, radius: 3, visible: true, blendMode: "NORMAL" }];
cardComp.strokes = [bound(L + "border-subtle")].filter(Boolean);
cardComp.strokeWeight = 1;
const cardTitle = txt("Card title", 16, 600, L + "text-primary");
cardTitle.name = "title";
cardComp.appendChild(cardTitle);
const cardBody = txt("Supporting content sits under the title with the standard card gap.", 14, 400, L + "text-secondary");
cardBody.name = "body";
cardComp.appendChild(cardBody);
cardComp.description = "SIS Card. Binds bg-surface + radius panel. Code: packages/react/src/Card.tsx";
const cardWrap = card("family/Card", "CARD");
cardWrap.appendChild(cardComp);
const cardEx = card("family/Card examples", "CARD — INSTANCE");
const cardInst = cardComp.createInstance();
cardEx.appendChild(cardInst);

// ---------- PROGRESS ----------
function progressComponent(value) {
  const c = figma.createComponent();
  c.name = "Value=" + value;
  c.layoutMode = "HORIZONTAL";
  c.primaryAxisSizingMode = "FIXED";
  c.counterAxisSizingMode = "AUTO";
  c.resize(240, c.height);
  c.fills = [];
  const track = figma.createFrame();
  track.name = "track";
  track.layoutMode = "HORIZONTAL";
  track.primaryAxisSizingMode = "FIXED";
  track.counterAxisSizingMode = "FIXED";
  track.resize(240, 8);
  radiusBind(track, "sys.radius.pill", 4);
  fillBound(track, L + "bg-subtle");
  track.clipsContent = true;
  const fillBar = figma.createRectangle();
  fillBar.name = "fill";
  fillBar.resize(Math.round(240 * value / 100), 8);
  radiusBind(fillBar, "sys.radius.pill", 4);
  fillBound(fillBar, L + "action-primary-bg");
  track.appendChild(fillBar);
  c.appendChild(track);
  const label = txt(value + "%", 12, 400, L + "text-muted");
  label.name = "label";
  c.appendChild(label);
  c.description = "SIS Progress (" + value + "%). Track bg-subtle, fill action-primary-bg. Code: packages/react/src/Progress.tsx";
  return c;
}
const progressSet = makeSet("Progress", [25, 50, 75, 100].map(progressComponent), "VERTICAL", 16);
const progressCard = card("family/Progress", "PROGRESS");
progressCard.appendChild(progressSet);
examplesCard("Progress", "PROGRESS");

// ---------- TOAST ----------
function toastComponent(tone) {
  const c = figma.createComponent();
  c.name = "Tone=" + tone;
  c.layoutMode = "HORIZONTAL";
  c.primaryAxisSizingMode = "AUTO";
  c.counterAxisSizingMode = "AUTO";
  c.counterAxisAlignItems = "CENTER";
  c.itemSpacing = 12;
  c.paddingLeft = c.paddingRight = 16;
  c.paddingTop = c.paddingBottom = 12;
  radiusBind(c, "sys.radius.panel", 12);
  fillBound(c, L + tone + "-bg");
  c.strokes = [bound(L + tone + "-border")].filter(Boolean);
  c.strokeWeight = 1;
  c.effects = [{ type: "DROP_SHADOW", color: { r: 9/255, g: 9/255, b: 11/255, a: 0.14 }, offset: { x: 0, y: 8 }, radius: 24, visible: true, blendMode: "NORMAL" }];
  const msg = txt("Changes saved " + tone, 14, 400, L + tone + "-text");
  msg.name = "message";
  c.appendChild(msg);
  const dismiss = txt("\u00D7", 18, 400, L + tone + "-text");
  dismiss.name = "dismiss";
  c.appendChild(dismiss);
  c.description = "SIS Toast (" + tone + "). Binds {tone}-* role variables. Code: packages/react/src/Toast.tsx";
  return c;
}
const toastSet = makeSet("Toast", ["success", "warning", "danger", "info"].map(toastComponent), "VERTICAL", 16);
const toastCard = card("family/Toast", "TOAST");
toastCard.appendChild(toastSet);
examplesCard("Toast", "TOAST");

figma.viewport.scrollAndZoomIntoView([root]);
return { ok: true, sets: { switch: switchSet.id, radio: radioSet.id, avatar: avatarSet.id, progress: progressSet.id, toast: toastSet.id, card: cardComp.id } };

}