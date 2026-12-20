// Measures text heights for the data-fit system and compares page layouts between /en and /si.
// Not served by the app. To use it, run the dev server, open any page of it in a browser, and paste
// this file into the DevTools console. Then:
//   copy(JSON.stringify(await __fit("/about")))   → paste into a .json file, then
//   python scripts/i18n-fit.py that-file.json     → updates src/i18n/fit-heights.json and fit.css
//   await __diff("/about")                        → boxes that differ between English and Sinhala
//
// __fit(path, widths) -> { id: { width: em } } natural heights of [data-fit] blocks (max of both languages).
// __diff(path, widths) -> elements whose box differs between /en and /si.
// A path may end in "#prep" to run __prep[prep](doc) after loading, e.g. "/register#customer2".
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
window.__prep = {
  fill(d, name, value) {
    const el = d.querySelector(`[name="${name}"]`);
    const proto = el.tagName === "TEXTAREA" ? HTMLTextAreaElement : el.tagName === "SELECT" ? HTMLSelectElement : HTMLInputElement;
    Object.getOwnPropertyDescriptor(proto.prototype, "value").set.call(el, value);
    el.dispatchEvent(new Event(el.tagName === "SELECT" ? "change" : "input", { bubbles: true }));
  },
  async next(d) { d.querySelector('form button[type="submit"]').click(); await wait(300); },
  async role(d, i) { d.querySelectorAll("form button[aria-pressed]")[i].click(); await wait(300); },
  async customer1(d) { await __prep.role(d, 0); },
  async customer2(d) {
    await __prep.customer1(d);
    d.querySelector('input[name="title"]').click();
    for (const [n, v] of [["firstName", "Kamal"], ["lastName", "Perera"], ["phone", "0771234567"], ["email", "a@b.co"], ["password", "12345678"]]) __prep.fill(d, n, v);
    await wait(100); await __prep.next(d);
  },
  async provider1(d) { await __prep.role(d, 1); },
  async provider2(d) {
    await __prep.provider1(d);
    const input = d.querySelector('input[name="photo"]');
    const blob = await (await fetch("/favicon.ico")).blob();
    const dt = new DataTransfer(); dt.items.add(new File([blob], "me.png", { type: "image/png" }));
    input.files = dt.files; input.dispatchEvent(new Event("change", { bubbles: true }));
    for (const [n, v] of [["firstName", "Sunil"], ["lastName", "Silva"], ["phone", "0771234567"], ["email", "a@b.co"], ["password", "12345678"]]) __prep.fill(d, n, v);
    await wait(100); await __prep.next(d);
  },
  async provider3(d) {
    await __prep.provider2(d);
    __prep.fill(d, "permanentAddress", "1 Main St, Colombo");
    d.querySelector('input[name="sameAddress"]').click();
    [...d.querySelectorAll("button")].find((b) => b.closest("fieldset") && b.className.includes("min-h-11") && b.textContent).click();
    await wait(100); await __prep.next(d);
  },
  async provider4(d) {
    await __prep.provider3(d);
    d.querySelector('input[name="workFields"]').click();
    d.querySelector('input[name="experience"]').click();
    d.querySelector('input[name="employment"]').click();
    await wait(100); await __prep.next(d);
  },
};

window.__load = async (path, lang, w, h = 900) => {
  const [route, prep] = path.split("#");
  path = route;
  const f = document.createElement("iframe");
  f.style.cssText = `position:fixed;left:-20000px;top:0;width:${w}px;height:${h}px;border:0`;
  f.src = `/${lang}${path}`;
  document.body.append(f);
  await new Promise((r) => (f.onload = r));
  const d = f.contentDocument;
  await d.fonts.ready;
  // Make sure the Sinhala and Latin faces are both in, even on a page that hides one language.
  await Promise.all([...d.fonts].map((x) => x.load().catch(() => {})));
  await wait(400);
  if (prep) { await __prep[prep](d); await d.fonts.ready; await wait(300); }
  return { f, d };
};

const pos = (el) => {
  let x = 0, y = 0, e = el;
  while (e) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; }
  return [x, y];
};

window.__fit = async (path, widths = [320, 640, 768, 1024, 1280]) => {
  const out = {};
  for (const w of widths) for (const lang of ["en", "si"]) {
    const { f, d } = await __load(path, lang, w);
    const els = [...d.querySelectorAll("[data-fit]")].filter((el) => el.getClientRects().length);
    els.forEach((el) => (el.style.minHeight = "0px"));
    for (const el of els) {
      const cs = getComputedStyle(el);
      const fs = parseFloat(cs.fontSize);
      // Layout height of the border box (what min-height sets, as preflight uses border-box),
      // unaffected by animation transforms.
      const h = parseFloat(cs.height);
      const id = el.dataset.fit;
      out[id] ??= {};
      out[id][w] = Math.max(out[id][w] ?? 0, Math.ceil((h / fs) * 100) / 100);
    }
    f.remove();
  }
  return out;
};

window.__diff = async (path, widths = [375, 768, 1280], tol = 0.5) => {
  const report = {};
  for (const w of widths) {
    const snap = {};
    for (const lang of ["en", "si"]) {
      const { f, d } = await __load(path, lang, w);
      const all = [...d.body.querySelectorAll("*")].filter(
        (el) => !el.closest("span[lang], svg, script, style, noscript, iframe, template") && el.getClientRects().length,
      );
      snap[lang] = all.map((el) => {
        const [x, y] = pos(el);
        const label = (el.getAttribute("aria-label") || el.innerText || "").trim().replace(/\s+/g, " ").slice(0, 32);
        return { tag: el.tagName.toLowerCase(), x, y, w: el.offsetWidth, h: el.offsetHeight, label, fit: el.dataset.fit };
      });
      snap[lang + "H"] = d.documentElement.scrollHeight;
      f.remove();
    }
    const en = snap.en, si = snap.si;
    const rows = [];
    if (en.length !== si.length) rows.push(`element count ${en.length} vs ${si.length}`);
    for (let i = 0; i < Math.min(en.length, si.length); i++) {
      const a = en[i], b = si[i];
      const size = Math.abs(a.w - b.w) > tol || Math.abs(a.h - b.h) > tol;
      const move = Math.abs(a.x - b.x) > tol || Math.abs(a.y - b.y) > tol;
      if (size || move) rows.push(`${a.tag}${a.fit ? "[" + a.fit + "]" : ""} "${a.label}" ${size ? `size ${a.w}x${a.h}->${b.w}x${b.h}` : ""}${move ? ` pos ${a.x},${a.y}->${b.x},${b.y}` : ""}`);
    }
    report[w] = { pageHeight: `${snap.enH} vs ${snap.siH}`, checked: en.length, changed: rows.length, rows };
  }
  return report;
};
"ok";
