(() => {
  // Capture the script URL before DOMContentLoaded; legal URLs have no trailing slash.
  const script = document.currentScript;
  const templateBase = new URL("../", script.src);
  const contentBase = new URL(script.dataset.contentBase || templateBase, location.href);
  const storageKey = "digidr:google-nmt:language:" + contentBase.href;
  const languages = {
    en: { label: "Website language", error: "Could not load this language. Please try again." },
    hi: { label: "वेबसाइट की भाषा", error: "भाषा लोड नहीं हो सकी। कृपया फिर कोशिश करें।" },
    bn: { label: "ওয়েবসাইটের ভাষা", error: "ভাষাটি লোড করা যায়নি। আবার চেষ্টা করুন।" },
    or: { label: "ୱେବସାଇଟର ଭାଷା", error: "ଭାଷା ଲୋଡ୍ ହୋଇପାରିଲା ନାହିଁ। ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।" }
  };
  const attributes = ["alt", "title", "placeholder", "aria-label", "data-tooltip", "content"];
  const selector = ["[data-l10n]", "[data-l10n-source]", "[data-l10n-fact]", "[data-message-group]",
    ...attributes.flatMap(a => ["[data-l10n-" + a + "]", "[data-l10n-source-" + a + "]", "[data-l10n-fact-" + a + "]"])].join(",");
  const originals = new WeakMap();
  const originalAttributes = new WeakMap();
  const sources = new WeakMap();
  const pending = new Map();
  const normalize = text => String(text).replace(/\s+/g, " ").trim();
  let active = "en";
  let request = 0;
  let english, catalog;
  let facts = {}, sourceIndex = new Map();
  let commonReport, doctorReport;
  let syncPicker;

  function load(path, base = templateBase) {
    const url = new URL(path, base).href;
    if (!pending.has(url)) pending.set(url, fetch(url, { cache: "no-cache" }).then(response => {
      if (!response.ok) throw new Error("Language file unavailable");
      return response.json();
    }).catch(error => { pending.delete(url); throw error; }));
    return pending.get(url);
  }

  function lookup(dictionary, key) {
    const [group, field] = key.split(".");
    return dictionary?.[group]?.[field];
  }

  function fill(text, element, values = catalog?.display_facts || facts) {
    return text.replace(/\{\{(\w+)\}\}/g, (token, key) => element?.dataset[key] ?? values[key] ?? token);
  }

  function textOf(element) {
    const copy = element.cloneNode(true);
    copy.querySelectorAll("br").forEach(br => br.replaceWith(" "));
    return normalize(copy.textContent);
  }

  function translatedSource(source, element) {
    const key = sourceIndex.get(normalize(source));
    const value = key && lookup(catalog, key);
    return value === undefined ? undefined : fill(value, element);
  }

  // A copied seed catalog must never replace another doctor's identity or content.
  function displayFacts(profile, spellings, lang) {
    return Object.fromEntries(Object.entries(spellings[lang] || {}).filter(([key]) =>
      facts[key] !== undefined && normalize(profile[key] ?? "") === normalize(facts[key])));
  }

  function rebuildIndex() {
    sourceIndex = new Map();
    for (const [group, fields] of Object.entries(english)) {
      if (group === "display_facts") continue;
      for (const [key, value] of Object.entries(fields)) {
        if (typeof value === "string") sourceIndex.set(normalize(fill(value, null, facts)), group + "." + key);
      }
    }
  }

  function message(group, source) {
    if (active === "en") return source;
    const field = Object.keys(english?.[group] || {}).find(key => normalize(fill(english[group][key], null, facts)) === normalize(source));
    const translated = catalog?.[group]?.[field];
    return translated === undefined ? source : fill(translated);
  }

  function setMessage(element, group, source) {
    element.dataset.messageGroup = group;
    element.dataset.messageSource = source;
    element.textContent = message(group, source);
  }

  function renderElement(element) {
    if (element.hasAttribute("data-message-group")) {
      const text = message(element.dataset.messageGroup, element.dataset.messageSource);
      if (element.textContent !== text) element.textContent = text;
    }
    for (const name of attributes) {
      const key = element.getAttribute("data-l10n-" + name);
      const fact = element.getAttribute("data-l10n-fact-" + name);
      if (!key && !fact && !element.hasAttribute("data-l10n-source-" + name)) continue;
      if (!originalAttributes.has(element)) originalAttributes.set(element, {});
      const saved = originalAttributes.get(element);
      if (!(name in saved)) saved[name] = element.getAttribute(name) || "";
      const value = active === "en" ? saved[name] : fact ? catalog.display_facts[fact] ?? saved[name]
        : key ? fill(lookup(catalog, key) ?? lookup(english, key) ?? saved[name], element)
        : translatedSource(saved[name], element) ?? saved[name];
      if (element.getAttribute(name) !== value) element.setAttribute(name, value);
    }
    const key = element.dataset.l10n;
    const fact = element.dataset.l10nFact;
    if ((!key && !fact && !element.hasAttribute("data-l10n-source")) || element.hasAttribute("data-message-group")) return;
    if (!sources.has(element)) sources.set(element, textOf(element));
    if (active === "en") {
      const original = originals.get(element);
      if (original) {
        element.replaceChildren(...original);
        originals.delete(element);
      }
      return;
    }
    const text = fact ? catalog.display_facts[fact] : key ? lookup(catalog, key) : translatedSource(sources.get(element), element);
    if (text === undefined) return;
    if (!originals.has(element)) originals.set(element, Array.from(element.childNodes));
    const original = originals.get(element);
    // Keep links to the clinic's email and phone interactive wherever their tokens move.
    const links = original.flatMap(node => node.nodeType === 1 ? [node, ...node.querySelectorAll("a")].filter(n => n.nodeName === "A") : []);
    if (element.textContent === fill(text, element)) return;
    const linkText = links.map(link => link.textContent).filter(Boolean).sort((a,b) => b.length-a.length)
      .map(value => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    const parts = text.split(new RegExp("(\\{\\{\\w+\\}\\}" + (linkText.length ? "|" + linkText.join("|") : "") + ")", "g")).map(part => {
      const value = fill(part, element);
      return links.find(link => link.textContent === value)?.cloneNode(true) ?? value;
    });
    element.replaceChildren(...parts);
  }

  function render(root) {
    if (root.matches?.(selector)) renderElement(root);
    for (const element of root.querySelectorAll(selector)) renderElement(element);
  }

  async function selectLanguage(lang) {
    if (!Object.hasOwn(languages, lang)) lang = "en";
    const version = ++request;
    const picker = document.getElementById("siteLanguage");
    const status = document.getElementById("languageStatus");
    status.textContent = "";
    try {
      if (lang !== "en") {
        const [base, doctor, profile, labels, copy, spellings] = await Promise.all([
          load("locales/en.json"), load("content/doctor.en.json"), load("content/doctor_facts.json"),
          commonReport?.languages?.includes(lang) ? load("drafts/locales/" + lang + ".json") : {},
          commonReport?.languages?.includes(lang) ? load("drafts/content/doctor." + lang + ".json") : {},
          load("content/doctor_display.json")
        ]);
        let extra = {}, translated = {}, overrides = {};
        if (doctorReport?.languages?.includes(lang)) {
          const [input, output, doctorFacts, doctorSpellings, interfaceLabels] = await Promise.all([
            load("content/doctor.en.json", contentBase), load("drafts/content/doctor." + lang + ".json", contentBase),
            load("content/doctor_facts.json", contentBase), load("content/doctor_display.json", contentBase),
            load("drafts/locales/" + lang + ".json", contentBase).catch(() => ({}))
          ]);
          // A manifest uploaded to the wrong profile must not supply its doctor content.
          if (doctorFacts.doctor_url === facts.doctor_url) {
            extra = input;
            translated = mergeGroups(interfaceLabels, output);
            overrides = displayFacts(doctorFacts, doctorSpellings, lang);
          }
        }
        if (version !== request) return;
        english = mergeGroups(mergeGroups(base, doctor), extra);
        english.display_facts = facts;
        catalog = mergeGroups(mergeGroups(labels, copy), translated);
        catalog.display_facts = { ...facts, ...displayFacts(profile, spellings, lang), ...overrides };
        rebuildIndex();
        if (facts.speciality) catalog.display_facts.speciality = overrides.speciality || translatedSource(facts.speciality) || facts.speciality;
      } else {
        catalog = english;
      }
      active = lang;
      document.documentElement.lang = lang;
      picker.value = lang;
      picker.setAttribute("aria-label", languages[lang].label);
      render(document);
      try { localStorage.setItem(storageKey, lang); } catch {}
      const url = new URL(location.href);
      if (url.searchParams.has("lang") && url.searchParams.get("lang") !== lang) {
        url.searchParams.set("lang", lang);
        history.replaceState(history.state, "", url);
      }
      document.dispatchEvent(new Event("site-language-change"));
      window.DigiDrReadMore?.init();
    } catch {
      if (version !== request) return;
      picker.value = active;
      status.textContent = location.protocol === "file:"
        ? "Open the local website preview to load the language files."
        : languages[active].error;
    } finally {
      if (version === request) syncPicker();
    }
  }

  function installPicker(select) {
    const root = select.parentElement;
    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "language-trigger";
    trigger.setAttribute("aria-haspopup", "listbox");
    trigger.setAttribute("aria-expanded", "false");
    const menu = document.createElement("div");
    menu.id = select.id + "-options";
    menu.className = "language-menu";
    menu.setAttribute("role", "listbox");
    menu.hidden = true;
    trigger.setAttribute("aria-controls", menu.id);

    const rows = Array.from(select.options, option => {
      const row = document.createElement("button");
      row.type = "button";
      row.tabIndex = -1;
      row.className = "language-option";
      row.setAttribute("role", "option");
      row.lang = option.lang;
      row.textContent = option.text;
      row.addEventListener("click", () => {
        close(true);
        select.value = option.value;
        select.dispatchEvent(new Event("change", { bubbles: true }));
      });
      menu.append(row);
      return row;
    });

    function sync() {
      const option = select.selectedOptions[0];
      trigger.textContent = option.text;
      trigger.lang = option.lang;
      trigger.setAttribute("aria-label", languages[active].label + " · " + option.text);
      menu.setAttribute("aria-label", languages[active].label);
      rows.forEach((row, i) => row.setAttribute("aria-selected", String(i === select.selectedIndex)));
    }

    function positionMenu() {
      if (menu.hidden) return;
      menu.classList.remove("align-start");
      if (menu.getBoundingClientRect().left < 8) menu.classList.add("align-start");
    }

    function open() {
      menu.hidden = false;
      positionMenu();
      root.classList.add("is-open");
      trigger.setAttribute("aria-expanded", "true");
      rows[select.selectedIndex].focus({ preventScroll: true });
    }

    function close(restoreFocus = false) {
      if (menu.hidden) return;
      root.classList.remove("is-open");
      trigger.setAttribute("aria-expanded", "false");
      if (restoreFocus) trigger.focus({ preventScroll: true });
      menu.hidden = true;
    }

    trigger.addEventListener("click", () => menu.hidden ? open() : close());
    trigger.addEventListener("keydown", event => {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        open();
      }
    });
    menu.addEventListener("keydown", event => {
      const index = rows.indexOf(document.activeElement);
      let next;
      switch (event.key) {
        case "ArrowDown": next = (index + 1) % rows.length; break;
        case "ArrowUp": next = (index + rows.length - 1) % rows.length; break;
        case "Home": next = 0; break;
        case "End": next = rows.length - 1; break;
        case "Escape": event.preventDefault(); event.stopPropagation(); close(true); return;
        case "Tab": close(true); return;
        default:
          if (event.key.length !== 1 || event.key === " " || event.altKey || event.ctrlKey || event.metaKey) return;
          next = rows.findIndex(row => row.textContent.toLowerCase().startsWith(event.key.toLowerCase()));
          if (next < 0) return;
      }
      event.preventDefault();
      rows[next].focus();
    });
    document.addEventListener("pointerdown", event => {
      if (!root.contains(event.target)) close();
    });
    root.addEventListener("focusout", event => {
      if (!root.contains(event.relatedTarget)) close();
    });
    window.addEventListener("resize", positionMenu);
    root.append(trigger, menu);
    select.hidden = true;
    sync();
    return sync;
  }

  function mergeGroups(labels, copy) {
    const result = { ...labels };
    for (const [group, fields] of Object.entries(copy)) result[group] = { ...result[group], ...fields };
    return result;
  }

  window.micrositeLanguage = { message, setMessage };
  document.addEventListener("DOMContentLoaded", async () => {
    const picker = document.getElementById("siteLanguage");
    if (!picker) return;
    facts = { ...document.getElementById("siteLanguageFacts")?.dataset };
    // The generator writes the report after all catalog files have been saved.
    [commonReport, doctorReport] = await Promise.all([
      load("drafts/review_report.json").catch(() => null),
      contentBase.href !== templateBase.href ? load("drafts/review_report.json", contentBase).catch(() => null) : null
    ]);
    if (doctorReport?.languages?.length) {
      const profile = await load("content/doctor_facts.json", contentBase).catch(() => null);
      if (!profile?.doctor_url || profile.doctor_url !== facts.doctor_url) doctorReport = null;
    }
    const available = new Set(["en", ...(commonReport?.languages || []), ...(doctorReport?.languages || [])]);
    for (const [code, name] of Object.entries({ hi: "हिन्दी", or: "ଓଡ଼ିଆ", bn: "বাংলা" })) {
      if (available.has(code)) {
        const option = new Option(name, code);
        option.lang = code;
        picker.add(option);
      }
    }
    syncPicker = installPicker(picker);
    picker.addEventListener("change", () => selectLanguage(picker.value));
    // Booking and chat insert new, explicitly marked labels after the page loads.
    new MutationObserver(records => {
      if (active === "en") return;
      for (const record of records) {
        if (record.type === "attributes") { renderElement(record.target); continue; }
        for (const node of record.addedNodes) if (node.nodeType === 1 && node.isConnected) render(node);
      }
    }).observe(document.body, { subtree: true, childList: true, attributes: true,
      attributeFilter: ["data-l10n-alt", "data-l10n-aria-label"] });
    function restorePreference() {
      let remembered = "en";
      try { remembered = localStorage.getItem(storageKey) || "en"; } catch {}
      const requested = new URLSearchParams(location.search).get("lang");
      selectLanguage(available.has(requested) ? requested : available.has(remembered) ? remembered : "en");
    }
    restorePreference();
    window.addEventListener("pageshow", event => {
      if (event.persisted) restorePreference();
    });
  });
})();
