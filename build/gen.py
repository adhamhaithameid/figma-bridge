#!/usr/bin/env python3
"""Generate SIS Figma build scripts with embedded token data.

Reads the legacy token map (what Tokens Studio imported into Figma) and the
W3C token file (type roles, motion), emits four bridge scripts under build/.
"""
import json
import re
import pathlib

ROOT = pathlib.Path("/Users/adhamhaithameid/Desktop/code/SIS-Product-Design/packages/sis-tokens/dist")
OUT = pathlib.Path("/Users/adhamhaithameid/Desktop/code/figma-bridge/build")

legacy = json.load(open(ROOT / "tokens-studio-legacy.json"))
w3c = json.load(open(ROOT / "tokens-studio.json"))

# ref colors: fam -> step -> hex
REF = {}
for k, v in legacy.items():
    m = re.match(r"ref\.color\.([a-z]+)\.(\d+)$", k)
    if m:
        REF.setdefault(m.group(1), {})[m.group(2)] = v["value"]

LIGHT = sorted(k.split(".")[-1] for k in legacy if k.startswith("sys.color.light."))
DARK = sorted(k.split(".")[-1] for k in legacy if k.startswith("sys.color.dark."))

def to_px(val):
    if isinstance(val, (int, float)):
        return float(val) * 16  # legacy JSON stores unitless rem floats
    if val.endswith("rem"):
        return float(val[:-3]) * 16
    if val.endswith("px"):
        return float(val[:-2])
    if val.endswith("%"):
        return None
    return float(val)

SPACE = {}
for k, v in legacy.items():
    m = re.match(r"ref\.space\.(\d+)$", k)
    if m:
        px = to_px(v["value"])
        if px is not None:
            SPACE[m.group(1)] = int(px) if px == int(px) else px

RADIUS = {}
for k, v in legacy.items():
    m = re.match(r"sys\.radius\.([a-z-]+)$", k)
    if m:
        px = to_px(v["value"])
        RADIUS[m.group(1)] = px  # None for percentages (pill)

TYPE = {}
for name, role in w3c["roles"].items():
    val = role.get("$value", role)
    fs = val["fontSize"]["$value"]
    lh = val["lineHeight"]["$value"]
    px = lambda s: float(s[:-3]) * 16 if s.endswith("rem") else float(s[:-2])
    TYPE[name] = {"size": px(fs), "weight": val["fontWeight"], "lh": px(lh)}

DURATIONS = {k: v["$value"] for k, v in w3c["duration"].items() if not k.startswith("$")}
EASINGS = {k: v["$value"] for k, v in w3c["easing"].items() if not k.startswith("$")}

DATA = {
    "REF": REF,
    "LIGHT": LIGHT,
    "DARK": DARK,
    "SPACE": SPACE,
    "RADIUS": RADIUS,
    "TYPE": TYPE,
    "DURATIONS": DURATIONS,
    "EASINGS": EASINGS,
}

HELPERS = """
const DATA = __DATA__;
const ALLV = await figma.variables.getLocalVariablesAsync();
function V(name) {
  const cands = [name, name.replace(/\\//g, "."), name.replace(/\\./g, "/")];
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
"""

def js(name, body, data):
    payload = json.dumps(data, separators=(",", ":"))
    src = "async (figma) => {\n" + HELPERS.replace("__DATA__", payload) + body + "\n}"
    (OUT / name).write_text(src)
    print(name, len(src), "bytes")

# ---------------- f1: ramps ----------------
F1 = """
await loadFonts();
const page = figma.root.children.find((p) => p.name === "Foundations");
await figma.setCurrentPageAsync(page);
const old = page.findOne((n) => n.name === "Foundations / Root");
if (old) old.remove();
const root = aframe("Foundations / Root", "VERTICAL", 48, 64, bound("sys.color.light.bg-canvas") || paint("#FAFAFA"));
root.name = "Foundations / Root";
root.counterAxisSizingMode = "AUTO";
root.x = 100; root.y = 100;
page.appendChild(root);

// Title block
const title = aframe("Title", "VERTICAL", 8, 0, null);
title.appendChild(txt("Foundations", 28, 600, "sys.color.light.text-primary"));
title.appendChild(txt("Reference ramps bind every swatch to its ref.color variable. Generated from packages/sis-tokens.", 14, 400, "sys.color.light.text-secondary"));
root.appendChild(title);

const inkOnDarkRoles = "#FFFFFF";
for (const fam of Object.keys(DATA.REF)) {
  const steps = DATA.REF[fam];
  const row = aframe("ramp/" + fam, "HORIZONTAL", 16, 0, null);
  row.counterAxisAlignItems = "CENTER";
  const label = aframe("label", "VERTICAL", 2, 0, null);
  label.layoutSizingHorizontal = "FIXED";
  label.resize(120, label.height);
  label.appendChild(txt(fam, 14, 600, "sys.color.light.text-primary"));
  label.appendChild(txt(Object.keys(steps).length + " steps", 11, 400, "sys.color.light.text-muted"));
  row.appendChild(label);
  const swatches = aframe("swatches", "HORIZONTAL", 6, 0, null);
  for (const step of Object.keys(steps)) {
    const hex = steps[step];
    const sw = aframe("sw/" + step, "VERTICAL", 2, 8, null);
    sw.cornerRadius = 8;
    sw.layoutSizingHorizontal = "FIXED";
    sw.resize(92, sw.height);
    fillBound(sw, "ref.color." + fam + "." + step);
    sw.strokes = [paint(lum(hex) > 0.82 ? "#00000022" : "#FFFFFF22")];
    sw.strokeWeight = 1;
    const onDark = lum(hex) < 0.45;
    sw.appendChild(txt(step, 11, 600, null, onDark ? "#FFFFFF" : "#18181B"));
    sw.appendChild(txt(hex.toUpperCase(), 9, 400, null, onDark ? "#FFFFFFCC" : "#18181BAA"));
    swatches.appendChild(sw);
  }
  row.appendChild(swatches);
  root.appendChild(row);
}
figma.viewport.scrollAndZoomIntoView([root]);
return { ok: true, root: root.id, families: Object.keys(DATA.REF).length };
"""

# ---------------- f2: semantic roles ----------------
F2 = """
await loadFonts();
const page = figma.root.children.find((p) => p.name === "Foundations");
await figma.setCurrentPageAsync(page);
let root = page.findOne((n) => n.name === "Foundations / Root");
if (!root) return { ok: false, error: "run f1 first" };

// KEY ROLES chosen for the sheet: the roles components actually consume
const KEY = ["bg-canvas","bg-surface","bg-raised","bg-subtle","bg-hover","text-primary","text-secondary","text-muted","border-subtle","border-default","border-strong","action-primary-bg","action-primary-fg","action-secondary-bg","action-secondary-fg","action-ghost-fg","destructive-bg","destructive-fg","success-bg","success-text","warning-bg","warning-text","info-bg","info-text","focus-ring","link-default"];
function roleCard(prefix, roles, canvasVar) {
  const card = aframe(prefix + " card", "VERTICAL", 16, 24, bound(canvasVar));
  card.cornerRadius = 16;
  card.strokes = [bound("sys.color.light.border-subtle") || paint("#E4E4E7")];
  card.strokeWeight = 1;
  card.appendChild(txt(prefix.replace("sys.color.", "") + " roles", 14, 600, prefix + ".text-primary"));
  const grid = aframe("grid", "VERTICAL", 8, 0, null);
  for (let i = 0; i < roles.length; i += 3) {
    const line = aframe("row", "HORIZONTAL", 8, 0, null);
    for (const role of roles.slice(i, i + 3)) {
      const chip = aframe("chip/" + role, "HORIZONTAL", 10, 10, null);
      chip.cornerRadius = 10;
      chip.counterAxisAlignItems = "CENTER";
      chip.layoutSizingHorizontal = "FIXED";
      chip.resize(200, chip.height);
      const dot = figma.createEllipse();
      dot.resize(24, 24);
      dot.name = "swatch";
      fillBound(dot, prefix + "." + role);
      dot.strokes = [paint("#00000022")];
      dot.strokeWeight = 1;
      chip.appendChild(dot);
      chip.appendChild(txt(role, 11, 400, prefix + ".text-secondary"));
      line.appendChild(chip);
    }
    grid.appendChild(line);
  }
  card.appendChild(grid);
  return card;
}
const oldRow = root.findOne((n) => n.name === "Semantic roles");
if (oldRow) oldRow.remove();
const row = aframe("Semantic roles", "HORIZONTAL", 24, 0, null);
row.appendChild(roleCard("sys.color.light", KEY, "sys.color.light.bg-surface"));
row.appendChild(roleCard("sys.color.dark", KEY, "sys.color.dark.bg-surface"));
root.appendChild(row);
return { ok: true, roles: KEY.length * 2 };
"""

# ---------------- f3: spacing, radius, type, motion ----------------
F3 = """
await loadFonts();
const page = figma.root.children.find((p) => p.name === "Foundations");
await figma.setCurrentPageAsync(page);
const root = page.findOne((n) => n.name === "Foundations / Root");
if (!root) return { ok: false, error: "run f1 first" };

for (const nm of ["Spacing", "Radius", "Type scale", "Motion"]) {
  const old = root.findOne((n) => n.name === nm);
  if (old) old.remove();
}
// Section card helper
function card(name, titleText) {
  const c = aframe(name, "VERTICAL", 16, 24, bound("sys.color.light.bg-surface"));
  c.cornerRadius = 16;
  c.strokes = [bound("sys.color.light.border-subtle") || paint("#E4E4E7")];
  c.strokeWeight = 1;
  c.appendChild(txt(titleText, 14, 600, "sys.color.light.text-primary"));
  return c;
}

// SPACING
const spacing = card("Spacing", "SPACING — ref.space (px)");
const sgrid = aframe("grid", "VERTICAL", 6, 0, null);
for (const step of Object.keys(DATA.SPACE).sort((a, b) => DATA.SPACE[a] - DATA.SPACE[b])) {
  const px = DATA.SPACE[step];
  const line = aframe("row", "HORIZONTAL", 12, 0, null);
  line.counterAxisAlignItems = "CENTER";
  const label = txt("space-" + step, 11, 400, "sys.color.light.text-secondary");
  label.layoutSizingHorizontal = "FIXED";
  label.resize(110, label.height);
  line.appendChild(label);
  const bar = figma.createRectangle();
  bar.name = "bar";
  bar.resize(Math.max(px, 2), 14);
  bar.cornerRadius = 3;
  fillBound(bar, "ref.color.neutral.300");
  line.appendChild(bar);
  const val = txt(px + "px", 10, 400, "sys.color.light.text-muted");
  line.appendChild(val);
  sgrid.appendChild(line);
}
spacing.appendChild(sgrid);
root.appendChild(spacing);

// RADIUS
const rad = card("Radius", "RADIUS — sys.radius bound to corners");
const rrow = aframe("grid", "HORIZONTAL", 16, 0, null);
for (const name of Object.keys(DATA.RADIUS)) {
  const px = DATA.RADIUS[name];
  const cell = aframe("cell/" + name, "VERTICAL", 6, 0, null);
  cell.counterAxisAlignItems = "CENTER";
  const box = figma.createRectangle();
  box.name = name;
  box.resize(96, 56);
  box.fills = [bound("ref.color.neutral.100") || paint("#F4F4F5")];
  box.strokes = [bound("ref.color.neutral.300") || paint("#D4D4D8")];
  box.strokeWeight = 1;
  const v = V("sys.radius." + name);
  if (v) {
    try {
      box.setBoundVariable("topLeftRadius", v);
      box.setBoundVariable("topRightRadius", v);
      box.setBoundVariable("bottomLeftRadius", v);
      box.setBoundVariable("bottomRightRadius", v);
    } catch (e) { if (px != null) box.cornerRadius = px; }
  } else if (px != null) { box.cornerRadius = px; }
  cell.appendChild(box);
  const cap = aframe("cap", "VERTICAL", 0, 0, null);
  cap.counterAxisAlignItems = "CENTER";
  cap.appendChild(txt(name, 10, 500, "sys.color.light.text-secondary"));
  cap.appendChild(txt(px == null ? "50%" : px + "px", 9, 400, "sys.color.light.text-muted"));
  cell.appendChild(cap);
  rrow.appendChild(cell);
}
rad.appendChild(rrow);
root.appendChild(rad);

// TYPE SCALE
const typec = card("Type scale", "TYPE — IBM Plex Sans Arabic, roles from foundations");
const tgrid = aframe("grid", "VERTICAL", 14, 0, null);
const SAMPLE = "النظام يقرأ بالعربية — The system reads in both directions";
for (const name of Object.keys(DATA.TYPE)) {
  const t = DATA.TYPE[name];
  const line = aframe("row/" + name, "HORIZONTAL", 16, 0, null);
  line.counterAxisAlignItems = "BASELINE";
  const label = txt(name, 11, 400, "sys.color.light.text-muted");
  label.layoutSizingHorizontal = "FIXED";
  label.resize(170, label.height);
  line.appendChild(label);
  const spec = txt(SAMPLE, t.size, t.weight, "sys.color.light.text-primary");
  spec.lineHeight = { value: t.lh, unit: "PIXELS" };
  line.appendChild(spec);
  const meta = txt(t.size + "/" + t.lh + " · " + t.weight, 10, 400, "sys.color.light.text-muted");
  line.appendChild(meta);
  tgrid.appendChild(line);
}
typec.appendChild(tgrid);
root.appendChild(typec);

// MOTION
const motion = card("Motion", "MOTION — durations and easings (from foundations)");
const mgrid = aframe("grid", "HORIZONTAL", 8, 0, null);
mgrid.layoutWrap = "WRAP";
mgrid.counterAxisSizingMode = "FIXED";
mgrid.resize(1400, mgrid.height);
for (const name of Object.keys(DATA.DURATIONS)) {
  const chip = aframe("dur/" + name, "HORIZONTAL", 8, 8, bound("sys.color.light.bg-subtle"));
  chip.cornerRadius = 8;
  chip.appendChild(txt(name, 11, 500, "sys.color.light.text-secondary"));
  chip.appendChild(txt(DATA.DURATIONS[name], 11, 400, "sys.color.light.text-muted"));
  mgrid.appendChild(chip);
}
motion.appendChild(mgrid);
const erow = aframe("easing", "HORIZONTAL", 8, 0, null);
erow.layoutWrap = "WRAP";
erow.counterAxisSizingMode = "FIXED";
erow.resize(1400, erow.height);
erow.itemSpacing = 8;
for (const name of Object.keys(DATA.EASINGS)) {
  const chip = aframe("ease/" + name, "HORIZONTAL", 8, 8, bound("sys.color.light.bg-subtle"));
  chip.cornerRadius = 8;
  chip.appendChild(txt(name, 11, 500, "sys.color.light.text-secondary"));
  chip.appendChild(txt(String(DATA.EASINGS[name]).replace(/\\s+/g, " "), 10, 400, "sys.color.light.text-muted"));
  erow.appendChild(chip);
}
motion.appendChild(erow);
root.appendChild(motion);

figma.viewport.scrollAndZoomIntoView([root]);
return { ok: true, sections: 4 };
"""

# ---------------- button component family ----------------
F4 = """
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
"""

js("f1-ramps.js", F1, DATA)
js("f2-roles.js", F2, DATA)
js("f3-scale.js", F3, DATA)
js("f4-button.js", F4, DATA)

