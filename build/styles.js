async (figma) => {
  await figma.loadAllPagesAsync();
  // fonts for text styles
  const fam = "IBM Plex Sans Arabic";
  const tryLoad = async (style) => {
    for (const f of [fam, "Inter"]) {
      try { await figma.loadFontAsync({ family: f, style }); return f; } catch (e) {}
    }
    return null;
  };
  const reg = await tryLoad("Regular");
  if (!reg) return { ok: false, error: "no base font loaded" };

  const DATA = {
    TYPE: {"page-title":{"s":28,"lh":36,"w":600},"section-heading":{"s":20,"lh":28,"w":600},"subsection-heading":{"s":18,"lh":26,"w":600},"body":{"s":16,"lh":24,"w":400},"field-label":{"s":14,"lh":20,"w":500},"help":{"s":14,"lh":20,"w":400},"button":{"s":14,"lh":20,"w":500},"navigation":{"s":14,"lh":24,"w":500},"table-heading":{"s":14,"lh":20,"w":500},"table":{"s":14,"lh":20,"w":400}}
  };

  const ALLV = await figma.variables.getLocalVariablesAsync();
  function V(name) {
    return ALLV.find((x) => x.name === name);
  }
  function boundPaint(varName) {
    const v = V(varName);
    if (!v) return null;
    return figma.variables.setBoundVariableForPaint(
      { type: "SOLID", color: { r: 0, g: 0, b: 0 } }, "color", v
    );
  }

  // wipe previous SIS styles (idempotent)
  const oldPaints = await figma.getLocalPaintStylesAsync();
  for (const s of oldPaints) {
    if (/^(ref|sys)\//.test(s.name)) s.remove();
  }
  const oldTexts = await figma.getLocalTextStylesAsync();
  for (const s of oldTexts) {
    if (/^text\//.test(s.name)) s.remove();
  }
  const oldFx = await figma.getLocalEffectStylesAsync();
  for (const s of oldFx) {
    if (/^effect\//.test(s.name)) s.remove();
  }

  let paintCount = 0, missed = [];
  // ref colors -> ref/color/<fam>/<step>
  const REF = {
    brand: {"50":"#FFF1F2","100":"#FFE0E2","200":"#FFC4C7","300":"#FF9BA0","400":"#F9646D","500":"#EA232B","600":"#CD1722","700":"#AB1420","800":"#8E1621","900":"#761923","950":"#430A10"},
    neutral: {"0":"#FFFFFF","50":"#FAFAFA","100":"#F4F4F5","200":"#E4E4E7","300":"#D4D4D8","400":"#A1A1AA","500":"#71717A","600":"#52525B","700":"#3F3F46","800":"#27272A","900":"#18181B","950":"#09090B"}
  };
  for (const fam2 of Object.keys(REF)) {
    for (const step of Object.keys(REF[fam2])) {
      const name = "ref/color/" + fam2 + "/" + step;
      const st = figma.createPaintStyle();
      st.name = name;
      const p = boundPaint(name);
      if (p) { st.paints = [p]; paintCount++; } else { missed.push(name); st.paints = [{ type: "SOLID", color: { r: 1, g: 1, b: 1 } }]; }
    }
  }
  // sys roles -> sys/<theme>/<role>, bound
  const themes = [["light", "sys/color/light/"], ["dark", "sys/color/dark/"]];
  const roleSample = V("sys/color/light/bg-canvas");
  if (roleSample) {
    // enumerate roles from variables
    const roles = ALLV.filter((v) => v.name.startsWith("sys/color/light/")).map((v) => v.name.slice("sys/color/light/".length));
    for (const [theme, prefix] of themes) {
      for (const role of roles) {
        const name = "sys/" + theme + "/" + role;
        const st = figma.createPaintStyle();
        st.name = name;
        const p = boundPaint(prefix + role);
        if (p) { st.paints = [p]; paintCount++; } else { missed.push(name); }
      }
    }
  }

  // text styles — use only font pairs that actually loaded
  const LOADED = {};
  for (const family of [fam, "Inter"]) {
    for (const style of ["Regular", "Medium", "SemiBold", "Semi Bold"]) {
      try { await figma.loadFontAsync({ family, style }); LOADED[family + "|" + style] = true; } catch (e) {}
    }
  }
  function pairFor(w) {
    const styles = w >= 600 ? ["SemiBold", "Semi Bold", "Medium", "Regular"] : w === 500 ? ["Medium", "Regular"] : ["Regular"];
    for (const family of [fam, "Inter"]) {
      for (const style of styles) {
        if (LOADED[family + "|" + style]) return { family, style };
      }
    }
    return { family: "Inter", style: "Regular" };
  }
  let textCount = 0;
  for (const [name, t] of Object.entries(DATA.TYPE)) {
    const st = figma.createTextStyle();
    st.name = "text/" + name;
    st.fontName = pairFor(t.w);
    st.fontSize = t.s;
    st.lineHeight = { value: t.lh, unit: "PIXELS" };
    textCount++;
  }

  // effect styles
  const mk = (name, y, blur, a) => {
    const st = figma.createEffectStyle();
    st.name = name;
    st.effects = [{ type: "DROP_SHADOW", color: { r: 9/255, g: 9/255, b: 11/255, a }, offset: { x: 0, y }, radius: blur, visible: true, blendMode: "NORMAL" }];
    return st;
  };
  mk("effect/shadow-low", 4, 16, 0.12);
  mk("effect/shadow-high", 8, 24, 0.16);
  mk("effect/shadow-low/dark", 4, 16, 0.4);
  mk("effect/shadow-high/dark", 8, 24, 0.5);

  return { ok: true, paintStyles: paintCount, textStyles: textCount, effectStyles: 4, missed: missed.slice(0, 8) };
}
