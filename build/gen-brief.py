#!/usr/bin/env python3
"""Generate the standalone Figma design-system brief (no repo context needed)."""
import json
import re
import pathlib

ROOT = pathlib.Path("/Users/adhamhaithameid/Desktop/code/SIS-Product-Design/packages/sis-tokens/dist")
OUT = pathlib.Path("/Users/adhamhaithameid/Desktop/code/SIS-Product-Design/docs/ai/figma-design-system-brief.md")

legacy = json.load(open(ROOT / "tokens-studio-legacy.json"))
w3c = json.load(open(ROOT / "tokens-studio.json"))

def to_px(val):
    if isinstance(val, (int, float)):
        return float(val) * 16  # legacy JSON stores unitless rem floats
    if val.endswith("rem"):
        return float(val[:-3]) * 16
    if val.endswith("px"):
        return float(val[:-2])
    return None

# ---- resolve ref colors ----
REF = {}
for k, v in legacy.items():
    m = re.match(r"ref\.color\.([a-z]+)\.(\d+)$", k)
    if m:
        REF.setdefault(m.group(1), {})[m.group(2)] = v["value"].upper()

def resolve(val, depth=0):
    s = val.strip()
    m = re.fullmatch(r"\{(.+)\}", s)
    if m and depth < 6:
        key = m.group(1)
        if key in legacy:
            return resolve(legacy[key]["value"], depth + 1)
        return val
    return val

def role_rows(prefix):
    rows = []
    for k in sorted(legacy):
        if k.startswith(prefix + "."):
            role = k.split(".")[-1]
            raw = legacy[k]["value"]
            rows.append((role, raw, resolve(raw)))
    return rows

LIGHT = role_rows("sys.color.light")
DARK = role_rows("sys.color.dark")

SPACE = {}
for k, v in legacy.items():
    m = re.match(r"ref\.space\.(\d+)$", k)
    if m:
        SPACE[int(m.group(1))] = to_px(v["value"])

RADIUS = {}
for k, v in legacy.items():
    m = re.match(r"sys\.radius\.([a-z-]+)$", k)
    if m:
        RADIUS[m.group(1)] = (to_px(v["value"]), v["value"])

TYPE = []
for name, role in w3c["roles"].items():
    val = role.get("$value", role)
    fs = to_px(val["fontSize"]["$value"])
    lh = to_px(val["lineHeight"]["$value"])
    TYPE.append((name, fs, lh, val["fontWeight"]))

DUR = [(k, v["$value"]) for k, v in w3c["duration"].items() if not k.startswith("$")]
EASE = [(k, v["$value"]) for k, v in w3c["easing"].items() if not k.startswith("$")]

lines = []
A = lines.append

# ================= HEAD =================
A("""# SIS design system — complete build brief for a Figma AI

You are a design agent working inside the Figma file "SIS - Product Design
Workspace". This document is your only context. It contains the complete SIS
design system: brand rules, every token value, the exact specification of
every component, and the conventions for how the Figma library is organized.
Follow it exactly. When this document and your own taste disagree, this
document wins.

## The system in one paragraph

SIS is a bilingual design system for an Arabic-first university product
(English LTR and Arabic RTL are both first-class). It uses IBM Plex Sans
Arabic for all text. Its face is "Soft elevation" (decision D22): white
surfaces on a warm gray canvas, subtle shadows carry depth, controls are airy
with generous radii, and the brand red is used with discipline. Everything is
token-driven: no color is ever chosen by eye — every fill, stroke, and radius
maps to a named role.

## Pages and what lives on each

| Page | Content |
|---|---|
| Cover & Design Governance | Cover and governance text. Do not modify. |
| Foundations | Color ramps, semantic role cards (light and dark), spacing, radius, type scale, motion. |
| Core Components | Native component sets with variants, plus instance example rows. |
| Patterns / Application Shell / Product Flows / High-Fidelity Screens / Prototypes | Composed screens. Out of scope for you. |
| Handoff & QA | Specs and QA frames. Out of scope. |
| Archive | Superseded material. Never delete anything; move it here. |

The Foundations and Core Components pages already contain a complete first
pass (details below). Your job is to verify it against this document, fix any
deviation, and complete anything missing.
""")

# ================= FOUNDATIONS SPEC =================
A("""## Foundations page — layout spec

One vertical auto-layout frame named "Foundations / Root" (padding 64, gap
48, fill bound to the light `bg-canvas` role) holds stacked section cards
(padding 24, gap 16, fill `bg-surface`, radius panel 12, 1px stroke
`border-subtle`). Title: "Foundations" at 28/600, subtitle at 14/400
`text-secondary`.

1. **Color ramps** — one row per family below. Each swatch: 92 wide, radius
   8, fill bound to the ref variable, with the step number (11/600) and hex
   (9/400) inside, label text white on dark steps and ink on light steps.
2. **Semantic roles** — two cards side by side: "light roles" on `bg-surface`
   and "dark roles" on the dark `bg-surface` value. Each lists roles as rows
   of chips: a 24px color dot bound to the role variable plus the role name at
   11/400.
3. **Spacing** — rows of label + bar; bar width equals the token value in px,
   height 14, radius 3, fill `neutral/300`.
4. **Radius** — 96×56 rectangles with all four corners bound to each
   `sys/radius` variable, labeled with name and value.
5. **Type scale** — one row per role: role name (11, muted), a bilingual
   specimen "النظام يقرأ بالعربية — The system reads in both directions" set
   in the role's size/weight/line-height, and a size/line/weight caption.
6. **Motion** — chips for each duration and easing name with their values.

## Core Components page — conventions

One vertical auto-layout frame "Core Components / Root" (same canvas and
title treatment) holds family cards. Each family card contains:

- The **component set** (a real Figma COMPONENT_SET named exactly as the
  family, e.g. `Button`). Variant property names are capitalized nouns:
  `Type`, `State`, `Tone`, `Value`, `Size`. Member components are named
  `Type=Primary, State=Default` style.
- An **INSTANCES card** with one instance per variant in a row (gap 16),
  labeled "<FAMILY> — INSTANCES".
- Every component carries a description naming its tokens and source file.

All fills, strokes, and radii bind to the variables in the `global`
collection (462 variables are already in this file). Variable names use
slashes: `ref/color/brand/500`, `sys/color/light/action-primary-bg`,
`sys/radius/control`. If your tooling cannot bind variables, use the exact
hex values from the tables below — never invent colors.
""")

# ================= TOKEN TABLES =================
A("## Reference color ramps (variable names and hex)\n")
A("Variable names follow `ref/color/<family>/<step>`.\n")
A("| family | steps (step = hex) |")
A("|---|---|")
for fam, steps in REF.items():
    cells = [f"{s} `{h}`" for s, h in steps.items()]
    A(f"| {fam} | " + " · ".join(cells) + " |")

A("\n## Semantic roles — light theme\n")
A("Variable name: `sys/color/light/<role>`. Value column shows the resolved hex (aliases resolved).\n")
A("| role | value |")
A("|---|---|")
for role, raw, hexv in LIGHT:
    A(f"| {role} | `{hexv}` |")

A("\n## Semantic roles — dark theme\n")
A("Variable name: `sys/color/dark/<role>`.\n")
A("| role | value |")
A("|---|---|")
for role, raw, hexv in DARK:
    A(f"| {role} | `{hexv}` |")

A("\n## Spacing (`ref/space/<n>`, px)\n")
A("| token | px |")
A("|---|---|")
for k in sorted(SPACE):
    A(f"| space-{k} | {SPACE[k]} |")

A("\n## Radius (`sys/radius/<name>`)\n")
A("| name | value |")
A("|---|---|")
for name, (px, raw) in RADIUS.items():
    A(f"| {name} | {raw} |")

A("\n## Shadows (decision D22, soft elevation)\n")
A("| token | light value | dark value |")
A("|---|---|---|")
sh = w3c["sys"]["shadow"]
def shadow_str(s):
    v = s["$value"]
    c = v["color"]["components"]
    a = v["color"]["alpha"]
    return f"{v['offsetX']} {v['offsetY']} {v['blur']} rgba({round(c[0]*255)},{round(c[1]*255)},{round(c[2]*255)},{a})"
for tier in ["low", "high"]:
    A(f"| shadow-{tier} | `{shadow_str(sh['light'][tier])}` | `{shadow_str(sh['dark'][tier])}` |")

A("\n## Motion durations / easings\n")
A("| duration | value | | easing | value |")
A("|---|---|---|---|---|")
for i in range(max(len(DUR), len(EASE))):
    d = f"{DUR[i][0]} | {DUR[i][1]}" if i < len(DUR) else " | "
    if i < len(EASE):
        v = EASE[i][1]
        ev = f"cubic-bezier({', '.join(str(x) for x in v)})" if isinstance(v, list) else str(v)
        e = f"{EASE[i][0]} | {ev}"
    else:
        e = " | "
    A(f"| {d} | | {e} |")

A("\n## Type scale — IBM Plex Sans Arabic (decision D07, D10)\n")
A("All ten roles, bilingual. Sizes in px, then line-height, weight.\n")
A("| role | size/line | weight |")
A("|---|---|---|")
def n(x):
    return int(x) if x == int(x) else x
for name, fs, lh, w in TYPE:
    A(f"| {name} | {n(fs)}/{n(lh)} | {w} |")
A("\nFont styles to use: Regular (400), Medium (500), SemiBold (600). "
  "Arabic line-height may relax by up to 2px, never tighter.\n")

# ================= COMPONENT SPECS =================
A("""## Component specifications

Every spec below is exact. Sizes are px. "Role" names refer to the semantic
role tables. Text is IBM Plex Sans Arabic. Control height is 48 unless stated.
Focus treatment everywhere: 2px outside stroke in `focus-ring` with a 2px gap.

### Button — set `Button`, props `Type` × `State`
Structure: horizontal auto-layout, padding 0/16, gap 8, height 48, radius
`control` (8), label 14/500. Shadow `0 1px 2px rgba(9,9,11,0.06)` except
Ghost and Disabled. Variants (6 exist):
| variant | fill | label | stroke |
|---|---|---|---|
| Primary/Default | `action-primary-bg` | `action-primary-fg` | none |
| Secondary/Default | `action-secondary-bg` | `action-secondary-fg` | 1px `action-secondary-border` |
| Ghost/Default | none | `action-ghost-fg` | none |
| Destructive/Default | `destructive-bg` | `destructive-fg` | none |
| Primary/Loading | `action-primary-bg` | `action-primary-fg` | none |
| Primary/Disabled | `action-disabled-bg` | `action-disabled-fg` | none |
Loading adds a 16px spinner before the label: a 2px ring in the label color
at 35% opacity plus a 120° arc wedge (innerRadius 0.62) in full label color.
Labels: Primary "Get started", Secondary "Cancel", Ghost "Skip",
Destructive "Delete".

### Badge — set `Badge`, prop `Tone` (neutral, success, warning, danger, info)
Pill (radius 999), height 28, padding 0/8, label 14/500, 1px stroke. Tones:
neutral = `bg-subtle`/`text-secondary`/`border-subtle`; the four feedback
tones use `<tone>-bg` / `<tone>-text` / `<tone>-border`.

### TextField — set `TextField`, prop `State` (Default, Focus, Invalid, Disabled)
Vertical auto-layout, width 280, gap 6: label "Email" 14/500 (`text-primary`,
`text-disabled` when disabled); input 280×48 radius `control`, padding 0/12,
value 14/400 (`input-fg` / `input-disabled-fg`); hint 14/400 (`text-muted`,
or `danger-text` for the error). States: Default = fill `input-bg`, 1px
`input-border`; Focus = 2px `input-focus-border`; Invalid = fill
`input-invalid-bg`, 1px `input-invalid-border`, value "not-an-email", hint
"Enter a valid email address."; Disabled = fill `input-disabled-bg`, 1px
`border-subtle`.

### Alert — set `Alert`, prop `Tone` (success, warning, danger, info)
Horizontal, width 420, padding 12/16, gap 8, radius `panel`, fill `<tone>-bg`,
1px stroke `<tone>-border`. Body: title 14/600 and content 14/400, both
`<tone>-text`; trailing dismiss "×" at 18/400.

### Checkbox — set `Checkbox`, prop `State` (Unchecked, Checked)
Horizontal, gap 8: 20×20 control radius 6, 1.5px stroke. Unchecked: fill
`control-unchecked-bg`, stroke `control-unchecked-border`. Checked: fill
`control-checked-bg`, stroke `control-checked-border`, 2px rounded checkmark
in `control-checked-mark`. Label 14/400 `text-primary` ("Remember me").

### Switch — set `Switch`, prop `State` (Off, On)
Track 40×24, radius pill, 1.5px stroke, 2px padding, thumb 18 circle. Off:
fill `control-unchecked-bg`, stroke `control-unchecked-border`, thumb
`text-primary` at the start. On: fill `control-checked-bg`, stroke
`control-checked-border`, thumb `control-checked-mark` at the end. Label
14/400 `text-secondary`. RTL note: the On thumb position mirrors in RTL.

### Radio — set `Radio`, prop `State` (Unchecked, Selected)
20×20 circle control, 1.5px stroke, same control roles as Checkbox; Selected
adds an 8px centered dot in `control-checked-mark`. Label 14/400.

### Avatar — set `Avatar`, prop `Size` (sm, md, lg)
Circle (radius `avatar`). sm 32px with 13/600 initials, md 40px with 15/600,
lg 48px with 18/600. Fill `bg-selected`, initials `text-brand` ("AH").

### Card — component `Card`
Vertical, width 320, padding 16, gap 8, radius `panel`, fill `bg-surface`,
shadow-low. Title 16/600 `text-primary`, body 14/400 `text-secondary`.

### Progress — set `Progress`, prop `Value` (25, 50, 75, 100)
Track 240×8, radius pill, fill `bg-subtle`; inner bar radius pill, fill
`action-primary-bg`, width = value %. Trailing label 12/400 `text-muted`.

### Toast — set `Toast`, prop `Tone` (success, warning, danger, info)
Horizontal, hug width, padding 12/16, gap 12, radius `panel`, fill
`<tone>-bg`, 1px `<tone>-border`, shadow-high. Message 14/400 and dismiss "×"
18/400 in `<tone>-text`.

### Tabs
Tabs list: horizontal, gap 4, 1px bottom stroke `border-subtle`. Tab: 14/500,
padding 8/12, color `text-secondary`, 2px transparent bottom border. Selected
tab: color `text-brand`, bottom border `action-primary-bg`. Panel below with
gap 12.

### Dialog
Overlay: fill `neutral/950` at opacity `scrim` (0.5). Dialog: width 440 max,
padding 24, gap 12, radius `large-container` (24), fill `bg-raised`,
shadow-high. Header: title 20/700 + close button (44px hit area, icon
`icon-default`, hover `bg-hover`). Body 14/400 `text-secondary`, scrollable.
Footer: right-aligned row, gap 8, top padding 16 with 1px `border-subtle`
top stroke.

### Drawer
Panel 420 wide (max 90vw), full height, fill `bg-raised`, shadow-high,
padding 24, gap 12. Header: title 20/700 + close. Edge variants:
inline-start / inline-end.

### Tooltip
Bubble above the trigger, centered: fill `tooltip-bg`, text `tooltip-text`,
14/400, padding 4/8, radius `control`, max width 32ch. Trigger shows on hover
or focus.

### Pagination
Row of 36×36 buttons, radius `control`, fill `bg-surface`, 1px
`border-subtle`, tabular numerals 14/500 `text-primary`. Current page: fill
`action-primary-bg`, no border, label `action-primary-fg`. Hover `bg-hover`.
Disabled label `text-disabled`. Gap 4; arrows use the same button.

### Menu
Trigger: height 36, padding 0/12, radius `control`, fill `bg-surface`, 1px
`border-default`, 14/500 `text-primary`, hover `bg-hover`. Popup: min width
180, fill `bg-raised`, 1px `border-subtle`, radius `panel`, shadow-high,
padding 4, vertical stack of items. Item: 14/400 `text-primary`, padding
8/12, radius `control`, hover `bg-hover`.

### Breadcrumbs
Horizontal list, gap 4, 14/400. Separator "/" in `text-muted`. Links
`link-default`, hover `link-hover`. Current page 14/500 `text-primary`.

### Accordion
Vertical stack, gap 4. Item: fill `bg-surface`, 1px `border-subtle`, radius
`panel`, clipped. Summary row: 14/500 `text-primary`, padding 12/16, hover
`bg-hover`, with a chevron that rotates when open. Content: 14/400
`text-secondary`, padding 0/16/12.

### Skeleton
Rectangle radius `small`, fill `skeleton-base` with a horizontal shimmer
gradient to `skeleton-highlight` (1.6s loop). Group: vertical stack gap 8.
Common preset: text line 200×12, avatar circle 40, block 320×120.

### FileUpload
Drop zone: padding 24, radius `panel`, 1.5px dashed `border-default`, canvas
fill; text centered 14/400 `text-secondary` with a link-styled trigger
`link-default` 14/500. Hover/drag: stroke `input-focus-border`, fill
`bg-subtle`. File rows: fill `bg-subtle`, radius `control`, padding 6/8,
14/400, with a remove "×" (18px, `text-secondary`).

### DateField / NumberField
Same anatomy as TextField. NumberField uses tabular numerals. DateField adds
a calendar affordance icon in `icon-muted` at the end of the input.

### DataTable
Header row: fill `table-header-bg`, 14/500 `table-header-text`. Rows: fill
`table-row-bg`, 14/400 `table-text`, 1px bottom `table-border`; alternate
`table-row-alternate-bg`; hover `table-row-hover-bg`; selected
`table-row-selected-bg`. Cells padding 12/16, left-aligned (start-aligned in
RTL).
""")

# ================= CHECKLIST =================
A("""## Acceptance checklist

- Every color in your output traces to a variable name or a hex from the
  tables above. Zero invented colors.
- Every component set uses the exact family name, variant property names, and
  variant values from this document.
- Text is IBM Plex Sans Arabic; weights are only 400, 500, 600 (700 for
  dialog and drawer titles).
- Heights: controls 48, badges 28, small buttons/inputs 36 where stated,
  checkbox/radio controls 20, switch 40×24.
- Radii: control 8, panel 12, pill 999, small 4, large-container 24.
- Bilingual specimen text renders RTL correctly (Arabic strings unbroken).
- Nothing outside Foundations, Core Components, and Archive was touched.
- Nothing was deleted; superseded frames moved to Archive.

Report at the end: what you verified, what you fixed, what you added, and
anything in this document that the file contradicts.""")
"""
"""

OUT.write_text("\n".join(lines) + "\n")
print(f"wrote {OUT} ({OUT.stat().st_size} bytes, {len(lines)} lines)")
