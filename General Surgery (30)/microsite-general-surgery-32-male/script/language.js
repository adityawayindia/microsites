if (location.protocol !== 'file:') {
/* DigiDr JSON localization. No Google key and no translation-provider calls in the browser. */
(() => {
    "use strict";
    const normalize = value => String(value ?? "").replace(/\s+/gu, " ").trim();
    // Namespaced keys prevent profile.title and services.title (or UI and doctor keys) colliding.
    const flatten = (dictionary, prefix = "") => {
        const result = Object.create(null);
        for (const [group, fields] of Object.entries(dictionary || {})) {
            if (!fields || typeof fields !== "object" || Array.isArray(fields)) continue;
            for (const [key, value] of Object.entries(fields))
                if (typeof value === "string") result[prefix + group + "." + key] = value;
        }
        return result;
    };
    const fill = (value, facts = {}, element = null) => String(value ?? "").replace(/\{\{(\w+)\}\}/g,
        (token, key) => element?.dataset?.[key] ?? facts[key] ?? token);
    const buildLookup = (english, translated, originalFacts = {}, translatedFacts = originalFacts) => {
        const result = new Map();
        for (const [key, source] of Object.entries(english)) {
            if (typeof source !== "string" || typeof translated[key] !== "string") continue;
            const original = fill(source, originalFacts);
            const target = fill(translated[key], translatedFacts);
            if (!original.includes("{{") && !target.includes("{{")) result.set(normalize(original), target);
        }
        return result;
    };
    // Pure helpers for the regression tests.
    if (typeof module !== "undefined" && module.exports) {
        module.exports = { normalize, flatten, fill, buildLookup };
        return;
    }
    if (window.__DIGIDR_I18N_INSTALLED__) return;
    const script = document.currentScript;
    const configNode = document.getElementById("digidr-i18n-config");
    let config;
    try {
        if (configNode) config = JSON.parse(configNode.textContent);
        else {
            const supplied = script?.dataset?.contentBase;
            const base = new URL(supplied && !supplied.includes("{{") ? supplied : "../", script?.src || location.href);
            if (!base.pathname.endsWith("/")) base.pathname += "/";
            config = { manifestUrl: new URL("drafts/language_manifest.json", base).href, catalogBaseUrl: base.href };
        }
    } catch { return; }
    window.__DIGIDR_I18N_INSTALLED__ = true;
    const storageKey = `digidr:microsite:${config.micrositeId ?? config.catalogBaseUrl}:language`;
    const skipSelector = "script,style,noscript,template,code,pre,svg,canvas,iframe," +
        "[translate='no'],.notranslate,[data-i18n-ignore],#siteLanguage,#languageStatus," +
        ".language-picker,#siteLanguageFacts,.chatbot-messages,#chatMessages,#chatbotMessages,[contenteditable='true']";
    const attributes = ["alt", "title", "placeholder", "aria-label", "data-tooltip"];
    const textState = new WeakMap();
    const attributeState = new WeakMap();
    const loaded = new Map();
    let lookup = new Map();
    let english = {}, target = {}, facts = {}, displayFacts = {};
    let active = "en";
    // A pending language is a preference, not a request to permanently switch to English.
    let requestedLanguage = "en";
    let requestNumber = 0;
    let manifest, picker, status, observer;
    let observing = false;
    const ignored = element => !element || !!element.closest(skipSelector);
    const translated = text => active === "en" ? text : lookup.get(normalize(text)) ?? text;

    // Honor explicit bindings in the supplied test template, but never overwrite current doctor
    // data with a stale sample value. For rich/inline markup the normal text-node walk preserves links.
    function boundValue(element, original, attribute = "") {
        if (active === "en") return original;
        const suffix = attribute ? "-" + attribute : "";
        const fact = element.getAttribute("data-l10n-fact" + suffix);
        if (fact && facts[fact] !== undefined && normalize(facts[fact]) === normalize(original))
            return displayFacts[fact] ?? original;
        const key = element.getAttribute("data-l10n" + suffix);
        if (key) for (const prefix of ["ui.", "doctor."]) {
            const path = prefix + key;
            if (typeof english[path] !== "string" || typeof target[path] !== "string") continue;
            const source = fill(english[path], facts, element);
            const output = fill(target[path], displayFacts, element);
            if (!output.includes("{{") && normalize(source) === normalize(original)) return output;
        }
        return translated(original);
    }

    function groupMessage(group, source) {
        if (active === "en") return source;
        for (const prefix of ["ui.", "doctor."]) {
            const start = prefix + group + ".";
            for (const [key, value] of Object.entries(english)) {
                if (key.startsWith(start) && normalize(fill(value, facts)) === normalize(source) && typeof target[key] === "string") {
                    const output = fill(target[key], displayFacts);
                    if (!output.includes("{{")) return output;
                }
            }
        }
        return translated(source);
    }

    function textNode(node) {
        if (ignored(node.parentElement) || node.parentElement.localName === "textarea") return;
        let state = textState.get(node);
        // Another script may have replaced a message after the first translation.
        if (!state || (node.data !== state.output && node.data !== state.source)) {
            state = { source: node.data, output: node.data };
            textState.set(node, state);
        }
        const source = state.source;
        const value = node.parentElement.childElementCount === 0 ? boundValue(node.parentElement, source) : translated(source);
        const output = value === source ? source :
            (source.match(/^\s*/u)?.[0] || "") + value + (source.match(/\s*$/u)?.[0] || "");
        state.output = output;
        if (node.data !== output) node.data = output;
    }

    function elementAttributes(element) {
        if (ignored(element)) return;
        let states = attributeState.get(element);
        if (!states) { states = new Map(); attributeState.set(element, states); }
        const names = [...attributes];
        if (element.localName === "meta") {
            const name = element.getAttribute("name") || element.getAttribute("property");
            if (["description", "og:title", "og:description", "twitter:title", "twitter:description"].includes(name)) names.push("content");
        }
        for (const name of names) {
            const current = element.getAttribute(name);
            if (current == null) continue;
            let state = states.get(name);
            if (!state || (current !== state.output && current !== state.source)) {
                state = { source: current, output: current }; states.set(name, state);
            }
            state.output = boundValue(element, state.source, name);
            if (current !== state.output) element.setAttribute(name, state.output);
        }
    }

    function render(root = document) {
        if (root.nodeType === Node.TEXT_NODE) { textNode(root); return; }
        if (root.nodeType === Node.ELEMENT_NODE && ignored(root)) return;
        if (root.nodeType === Node.ELEMENT_NODE) elementAttributes(root);
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
            acceptNode(node) {
                if (node.nodeType === Node.ELEMENT_NODE) return ignored(node) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
                return NodeFilter.FILTER_ACCEPT;
            }
        });
        while (walker.nextNode()) {
            const node = walker.currentNode;
            if (node.nodeType === Node.TEXT_NODE) textNode(node); else elementAttributes(node);
        }
    }

    function observe() {
        if (observing || !observer) return;
        observer.observe(document.documentElement, {
            subtree: true, childList: true, characterData: true, attributes: true,
            attributeFilter: [...attributes, "content"]
        });
        observing = true;
    }
    function withoutObservation(action) {
        observer?.disconnect(); observing = false;
        try { action(); } finally { observe(); }
    }

    // Compatible with the booking/chat/read-more integration in the testing ZIP.
    window.micrositeLanguage = {
        message(group, source) { return groupMessage(group, String(source ?? "")); },
        setMessage(element, group, source) {
            if (!element) return;
            source = String(source ?? "");
            element.dataset.messageGroup = group;
            element.dataset.messageSource = source;
            withoutObservation(() => updateMessage(element));
        },
        selectLanguage: language => selectLanguage(language)
    };

    function updateMessage(element) {
        if (element.closest("[translate='no'],.notranslate,[data-i18n-ignore],[contenteditable='true']")) return;
        const source = element.dataset.messageSource || "";
        const output = groupMessage(element.dataset.messageGroup || "", source);
        if (element.textContent !== output) element.textContent = output;
        if (element.firstChild?.nodeType === Node.TEXT_NODE) {
            textState.set(element.firstChild, { source, output });
        }
    }

    class CatalogVersionError extends Error { }

    async function getJson(url, expectedHash = null) {
        const requestUrl = new URL(url, location.href);
        // A manifest must always be fresh. The two catalog hashes are independent,
        // so a doctor-content change does not invalidate unchanged UI translations.
        if (expectedHash) requestUrl.searchParams.set("v", expectedHash);

        async function read(cacheMode) {
            const response = await fetch(requestUrl.href, { cache: cacheMode, credentials: "omit" });
            if (!response.ok) {
                if (expectedHash && (response.status === 409 || response.status === 404))
                    throw new CatalogVersionError("Language catalog changed or is not available.");
                throw new Error(`Language file returned ${response.status}: ${requestUrl.href}`);
            }
            return response.arrayBuffer();
        }

        let bytes = await read(expectedHash ? "default" : "no-store");
        if (expectedHash) {
            const hash = async value => Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", value)),
                b => b.toString(16).padStart(2, "0")).join("");
            if (await hash(bytes) !== expectedHash) {
                // Defend against a bad cached response from an old deployment/intermediary.
                // Bypass the cache once; never render bytes for a different version.
                bytes = await read("reload");
                if (await hash(bytes) !== expectedHash)
                    throw new CatalogVersionError("Language catalog checksum does not match its version.");
            }
        }
        return JSON.parse(new TextDecoder().decode(bytes));
    }
    function validManifest(value) {
        const pageId = config.micrositeId ?? document.body?.dataset?.micrositeid;
        if (value?.schemaVersion !== 2 || !value.languages?.en ||
            (pageId && /^\d+$/.test(String(pageId)) && String(value.micrositeId) !== String(pageId)))
            throw new Error("Language manifest is missing or belongs to another microsite.");
        return value;
    }
    const ready = (code, record) => record?.status === "ready" && record.sourceHash === manifest?.sourceHash &&
        /^[a-f0-9]{64}$/u.test(record.uiHash || "") && /^[a-f0-9]{64}$/u.test(record.doctorHash || "");
    function catalogs(language, record) {
        if (!/^[a-z]{2,3}(?:-[A-Za-z0-9]+)*$/u.test(language) || !ready(language, record))
            return Promise.reject(new Error("Language is not ready"));
        const key = `${language}:${record.uiHash}:${record.doctorHash}`;
        if (!loaded.has(key)) {
            const base = config.catalogBaseUrl + (language === "en" ? "" : "drafts/");
            loaded.set(key, Promise.all([
                getJson(base + `locales/${language}.json`, record.uiHash),
                getJson(base + `content/doctor.${language}.json`, record.doctorHash)
            ]).then(([ui, doctor]) => ({ ...flatten(ui, "ui."), ...flatten(doctor, "doctor.") }))
                .catch(error => { loaded.delete(key); throw error; }));
        }
        return loaded.get(key);
    }

    async function selectLanguage(language, allowRefresh = true) {
        const version = ++requestNumber;
        const available = manifest?.languages || {};
        const requested = typeof language === "string" && Object.hasOwn(available, language) ? language : "en";
        requestedLanguage = requested;
        const record = available[requested];
        // Keep the page in English while the worker prepares a requested language.
        language = requested !== "en" && !ready(requested, record) ? "en" : requested;
        if (status) status.textContent = requested !== language ? "This language is being prepared." : "";
        try {
            let next = new Map();
            let nextEnglish = {}, nextTarget = {}, nextFacts = { ...facts };
            if (language !== "en") {
                [nextEnglish, nextTarget] = await Promise.all([
                    catalogs("en", manifest.languages.en), catalogs(language, record)
                ]);
                if (version !== requestNumber) return;
                for (const [key, original] of Object.entries(facts)) {
                    const path = "doctor.display_facts." + key;
                    if (typeof nextEnglish[path] === "string" && normalize(nextEnglish[path]) === normalize(original) && typeof nextTarget[path] === "string")
                        nextFacts[key] = nextTarget[path];
                }
                next = buildLookup(nextEnglish, nextTarget, facts, nextFacts);
            }
            if (version !== requestNumber) return;
            active = language; lookup = next; english = nextEnglish; target = nextTarget; displayFacts = nextFacts;
            withoutObservation(() => {
                render(document);
                // Only explicit system/UI messages participate; patient/chat text stays excluded.
                document.querySelectorAll("[data-message-source]").forEach(updateMessage);
            });
            document.documentElement.lang = language;
            document.documentElement.dir = manifest.languages[language]?.direction || "ltr";
            if (picker) picker.value = language;
            try { localStorage.setItem(storageKey, requested); } catch { /* storage may be blocked */ }
            const url = new URL(location.href);
            if (url.searchParams.has("lang")) {
                url.searchParams.set("lang", requested);
                history.replaceState(history.state, "", url);
            }
            document.dispatchEvent(new Event("site-language-change"));
            window.DigiDrReadMore?.init();
        } catch (error) {
            if (version !== requestNumber) return;
            if (allowRefresh && error instanceof CatalogVersionError) {
                // A flat file can be updated between reading the manifest and fetching it.
                // Refresh the manifest and retry once, without enqueuing translation work.
                try {
                    const next = validManifest(await getJson(config.manifestUrl));
                    if (version !== requestNumber) return;
                    if (JSON.stringify(next) !== JSON.stringify(manifest)) {
                        manifest = next;
                        preparePicker();
                        await selectLanguage(requested, false);
                        scheduleManifestRefresh(true);
                        return;
                    }
                } catch { /* Keep the last successfully rendered language. */ }
                if (version !== requestNumber) return;
            }
            if (picker) picker.value = active;
            if (status) status.textContent = "Could not load this language. Please try again.";
            console.warn("DigiDr language load failed", error);
        }
    }

    function preparePicker() {
        picker = document.getElementById("siteLanguage");
        if (!picker) {
            const root = document.createElement("div");
            root.className = "language-picker";
            root.setAttribute("data-i18n-ignore", "");
            const label = document.createElement("label");
            label.htmlFor = "siteLanguage"; label.textContent = "Website language ";
            picker = document.createElement("select"); picker.id = "siteLanguage";
            root.append(label, picker);
            const host = document.querySelector("header nav, header, body");
            host?.prepend(root);
        }
        picker.hidden = false;
        picker.setAttribute("aria-label", "Website language");
        picker.setAttribute("translate", "no");
        status = document.getElementById("languageStatus");
        if (!status) {
            status = document.createElement("span"); status.id = "languageStatus";
            picker.insertAdjacentElement("afterend", status);
        }
        status.setAttribute("role", "status");
        status.setAttribute("data-i18n-ignore", "");
        const options = [];
        for (const [code, value] of Object.entries(manifest.languages || {})) {
            const option = document.createElement("option");
            option.value = code; option.lang = code;
            option.textContent = value.label || code;
            option.disabled = code !== "en" && !ready(code, value);
            if (option.disabled) option.textContent += " (preparing)";
            options.push(option);
        }
        picker.replaceChildren(...options);
        picker.value = Object.hasOwn(manifest.languages, active) ? active : "en";
    }

    // Bounded polling for newly selected languages that the background worker is preparing.
    // Never starts translation, and stops once all entries are ready.
    let manifestChecks = 0;
    let manifestRefreshScheduled = false;
    function scheduleManifestRefresh(reset = false) {
        if (manifestRefreshScheduled || !manifest ||
            !Object.values(manifest.languages).some(x => x.status !== "ready")) return;
        if (reset) manifestChecks = 0;
        if (manifestChecks >= 6) return;
        manifestRefreshScheduled = true;
        setTimeout(async () => {
            manifestChecks++;
            try {
                const next = validManifest(await getJson(config.manifestUrl));
                if (JSON.stringify(next) !== JSON.stringify(manifest)) {
                    manifest = next;
                    preparePicker();
                    await selectLanguage(requestedLanguage, false);
                }
            } catch { /* Keep the last successful language and retry within the existing limit. */ }
            finally {
                manifestRefreshScheduled = false;
                scheduleManifestRefresh();
            }
        }, 10000);
    }

    async function init() {
        try {
            facts = { ...document.getElementById("siteLanguageFacts")?.dataset };
            manifest = validManifest(await getJson(config.manifestUrl));
            preparePicker();
            picker.addEventListener("change", () => selectLanguage(picker.value));
            observer = new MutationObserver(records => {
                if (active === "en") return;
                withoutObservation(() => {
                    for (const record of records) {
                        if (record.type === "characterData") textNode(record.target);
                        else if (record.type === "attributes") elementAttributes(record.target);
                        else for (const node of record.addedNodes) if (node.isConnected) render(node);
                    }
                });
            });
            observe();
            let saved = "en";
            try { saved = localStorage.getItem(storageKey) || "en"; } catch { /* optional */ }
            const requested = new URLSearchParams(location.search).get("lang") || saved;
            await selectLanguage(requested);
            scheduleManifestRefresh(true);
        } catch (error) {
            console.warn("DigiDr translation manifest is unavailable; keeping the source page.", error);
            const existing = document.getElementById("siteLanguage");
            if (existing) {
                const en = document.createElement("option"); en.value = "en"; en.textContent = "English";
                existing.replaceChildren(en); existing.value = "en";
            }
        }
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
    else init();
})();

}
