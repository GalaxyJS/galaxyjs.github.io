import { boot, ref } from "../galaxyjs/galaxy.js";
import hljs from "highlight.js/lib/core";
import javascript from "highlight.js/lib/languages/javascript";
import xml from "highlight.js/lib/languages/xml";
import {
  createElement, Orbit, Rocket, Zap, GitBranch, List, Box, Waves,
  Route, Layers, CodeXml, ListChecks, Boxes, Search, Menu, Sun, Moon, ArrowRight,
  ArrowLeft, Copy, Download, ExternalLink, X, ArrowUpRight,
} from "lucide";
import { guides } from "./guides.js";
import * as demos from "./examples.js";
import source from "./examples.js?raw";

hljs.registerLanguage("js", javascript);
hljs.registerLanguage("html", xml);
const icons = {
  orbit: Orbit, rocket: Rocket, zap: Zap, branch: GitBranch,
  list: List, box: Box, motion: Waves, route: Route, layers: Layers, code: CodeXml,
  check: ListChecks, boxes: Boxes,
};
const repo = "https://github.com/GalaxyJS/galaxy";
const icon = (shape) => ({ tag: createElement(shape, { width: 17, height: 17, "aria-hidden": "true" }) });
const span = text => ({ tag: "span", text });
const sectionId = text => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
const snippets = Object.fromEntries(source.split("// @example ").slice(1).map(part => {
  const [name, ...lines] = part.trim().split("\n");
  return [name, lines.join("\n")];
}));

function codeBlock(code, lang = "js", file = `example.${lang}`) {
  const highlight = lang === "shell" ? { text: code } : { html: hljs.highlight(code, { language: lang }).value };
  return { class: "code", children: [
    { class: "bar", children: [
      { tag: "span", class: `filename ${lang}`, text: file },
      { tag: "button", "aria-label": "Copy code", title: "Copy code", children: [icon(Copy)],
        on: { async click() {
          try {
            await navigator.clipboard.writeText(code);
            this.node.textContent = "Copied";
          } catch {
            const range = document.createRange();
            range.selectNodeContents(this.node.closest(".code").querySelector("code"));
            const selection = window.getSelection();
            selection.removeAllRanges();
            selection.addRange(range);
            this.node.textContent = "Selected";
          }
        } },
      },
    ] },
    { tag: "pre", children: { tag: "code", ...highlight } },
  ] };
}

function example(value, scope, view) {
  if (value === "download") return {
    tag: "a", class: "primary", download: "galaxy.js",
    href: import.meta.env.DEV ? "/galaxyjs/galaxy.js" : "/galaxy.js",
    children: [icon(Download), span("Download galaxy.js")],
  };
  if (typeof value === "object") return codeBlock(value.source, value.lang);
  const compact = value === "counter";
  const code = codeBlock(`import { ref } from "./galaxy.js";\n\n${snippets[value]}`, "js", `${value}.js`);
  const result = { class: `preview ${value}`, children: [
    { class: "bar", text: "Live preview" },
    { class: "stage", children: demos[value](scope, view) },
  ] };
  return { class: compact ? "sample split" : "sample", children: compact ? [code, result] : [result, code] };
}

function renderGuide(guide, scope, view) {
  const index = guides.indexOf(guide);
  const toc = guide.sections.map(([title]) => ({
    tag: "a", href: "#" + sectionId(title), text: title,
  }));
  const hero = index === 0 ? {
    class: "hero",
    children: [
      { tag: "h1", text: "GalaxyJS" },
      { tag: "p", text: guide.intro },
      { class: "actions", children: [
        { tag: "a", class: "primary", href: "/learn/", children: [span("Quick start"), icon(ArrowRight)] },
        { tag: "a", class: "secondary", href: repo, children: [span("GitHub"), icon(ArrowUpRight)] },
      ] },
    ],
  } : {
    class: "intro", children: [
      { tag: "small", text: guides.slice(0, index + 1).findLast(item => item.group).group },
      { tag: "h1", text: guide.title },
      { tag: "p", text: guide.intro },
    ],
  };
  return { tag: "main", children: [
    { tag: "article", children: [
      hero,
      ...guide.sections.map(([title, body, demo]) => ({
        tag: "section", id: sectionId(title),
        children: [
          { tag: "h2", text: title }, { tag: "p", text: body },
          ...(demo ? [example(demo, scope, view)] : []),
        ],
      })),
      { tag: "footer", children: [
        ...(index > 0 ? [{ tag: "a", href: guides[index - 1].path, children: [icon(ArrowLeft), span(guides[index - 1].title)] }] : []),
        ...(index + 1 < guides.length ? [{ tag: "a", href: guides[index + 1].path, children: [span(guides[index + 1].title), icon(ArrowRight)] }] : []),
      ] },
    ] },
    { tag: "aside", children: [
      { tag: "h3", text: "On this page" }, ...toc,
      { tag: "a", class: "source", href: repo + "/tree/3d319a20a12efe382ff6d54ae5a1c8a43d43e8b3", children: [span("Framework source"), icon(ExternalLink)] },
    ] },
  ] };
}

function site(scope) {
  const view = scope.useView();
  const router = scope.useRouter();
  const root = document.documentElement;
  scope.data = { menu: false, query: "", dark: root.dataset.theme === "dark" };
  const links = guides.flatMap(({path, title, group, icon: name}) => [
    ...(group ? [{ tag: "h3", text: group }] : []),
    { tag: "a", href: path, "aria-current": () => ref.router.activePath() === path ? "page" : null,
      children: [icon(icons[name]), span(title)] },
  ]);
  const toggleMenu = () => { scope.data.menu = !scope.data.menu; };
  const [dialog] = view.blueprint([
    { tag: "dialog", "aria-label": "Search documentation", children: [
      { tag: "form", on: { submit(event) {
        event.preventDefault();
        this.node.querySelector("a")?.click();
      } }, children: [
        { class: "search-field", children: [
          icon(Search), { tag: "input", type: "search", "aria-label": "Search guides",
            placeholder: "Search guides…", value: ref.data.query },
          { tag: "button", type: "button", "aria-label": "Close search", children: [icon(X)],
            on: { click: () => dialog.node.close() } },
        ] },
        { class: "results", children: [
          { tag: "a", repeat: { as: "result", data: () => {
            const query = ref.data.query().trim().toLowerCase();
            return guides.filter(g => [g.title, g.intro, ...g.sections.map(s => s[0])].join(" ").toLowerCase().includes(query))
              .sort((a, b) => Number(b.title.toLowerCase().startsWith(query)) - Number(a.title.toLowerCase().startsWith(query)))
              .map(({ title, path }) => ({ title, path }));
          } }, href: ref.result.path, text: ref.result.title },
          { tag: "p", text: "No matching guides." },
        ] },
      ] },
    ] },
  ]);
  function search() {
    scope.data.query = "";
    dialog.node.showModal();
    dialog.node.querySelector("input").focus();
  }
  view.blueprint([
    { tag: "header", children: [
      { class: "top", children: [
        { tag: "button", class: "menu", "aria-label": "Menu", children: [icon(Menu)], on: { click: toggleMenu } },
        { tag: "a", href: "/", class: "brand", children: [
          { tag: "img", src: "/mark.svg", alt: "" }, span("GalaxyJS"), { tag: "small", text: "v4.0.0" },
        ] },
        { tag: "button", class: "search", "aria-label": "Search docs", on: { click: search },
          children: [icon(Search), span("Search docs"), { tag: "kbd", text: /Mac/.test(navigator.platform) ? "⌘ K" : "Ctrl K" }] },
        { tag: "a", class: "github", href: repo, children: [span("GitHub"), icon(ArrowUpRight)] },
        { tag: "button", class: "theme", "aria-label": "Toggle color theme", children: [icon(Sun), icon(Moon)],
          on: { click() {
            scope.data.dark = !scope.data.dark;
            root.dataset.theme = scope.data.dark ? "dark" : "light";
            localStorage.setItem("theme", root.dataset.theme);
          } } },
      ] },
    ] },
    { tag: "nav", "aria-label": "Guides", class: { open: ref.data.menu }, children: links },
  ]);

  let current;
  function show(guide) {
    current?.destroy();
    current = view.blueprint(renderGuide(guide, scope, view));
    window.scrollTo(0, 0);
    if (location.hash) requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
  }
  router.setup(guides.map(guide => ({
    path: guide.path, pageTitle: `${guide.title} · GalaxyJS`, handle: () => show(guide),
  })));
  const path = location.pathname.replace(/\/?$/, "/");
  if (path === "/start/") history.replaceState({}, "", "/");
  router.start();
  if (!current) {
    current = view.blueprint({ tag: "main", children: { tag: "article", children: [
      { tag: "h1", text: "Guide not found" }, { tag: "a", href: "/", text: "Back to the introduction" },
    ] } });
  }
  document.addEventListener("keydown", event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      search();
    }
    if (event.key === "Escape") scope.data.menu = false;
  });
  document.addEventListener("click", event => {
    const link = event.target.closest("a");
    if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
        link.origin !== location.origin || link.hash || link.download) return;
    event.preventDefault();
    dialog.node.close();
    scope.data.menu = false;
    router.navigateToPath(link.pathname);
  });
}

export async function mount(element) {
  const app = await boot({ element, constructor: site });
  app.start();
}
