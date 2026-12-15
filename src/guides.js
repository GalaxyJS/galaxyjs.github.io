// Paths are also used to emit a real index.html for each GitHub Pages URL.
export const guides = [
  {
    path: "/", title: "Introduction", icon: "orbit", group: "Get started",
    intro: "Build animated interfaces with plain JavaScript objects.",
    sections: [
      ["A blueprint you can run", "Describe the DOM as a tree of objects. A direct ref connects the count to the output. Click Increment to change the data and watch the result.", "counter"],
      ["How it works", "A scope owns the state. A view turns your blueprint into DOM nodes. A ref describes a path, so the same blueprint can read different values in different components."],
      ["Motion is part of the tree", "GalaxyJS queues creation from parent to child and removal from child to parent. That gives nested elements an order for entering and leaving, even when state changes during a transition. Load GSAP before GalaxyJS to enable animation."],
    ],
  },
  {
    path: "/learn/", title: "Quick start", icon: "rocket",
    intro: "Start with a single HTML page. No compiler, template language or package installation required.",
    sections: [
      ["Get the module", "Download the ES module and save it as galaxy.js next to index.html. Use this build for both boot and ref. The unscoped galaxyjs name on npm points to a different project.", "download"],
      ["Create index.html", "Save this page next to the module. The constructor runs once when GalaxyJS initializes the root scope. Start the returned module to fire its start event.", {lang:"html", source:`<!doctype html>
<main id="app"></main>
<script type="module">
  import { boot, ref } from "./galaxy.js";

  const app = await boot({
    element: document.querySelector("#app"),
    constructor(scope) {
      const view = scope.useView();
      scope.data = { name: "Ada" };
      view.blueprint([
        { tag: "input", value: ref.data.name },
        { tag: "h1", text: () => "Hello, " + ref.data.name() }
      ]);
    }
  });
  app.start();
</script>`}],
      ["Serve the files", "ES modules need an HTTP origin. From this directory, run the command and visit http://localhost:8080. Type a name to see the heading change.", {lang:"shell",source:"python3 -m http.server 8080"}],
      ["Use Vite", "In an existing Vite app, put galaxy.js beside your entry file and move the module script into that entry. Keep a single copy of GalaxyJS so every ref belongs to the renderer that consumes it."],
    ],
  },
  {
    path: "/migration/", title: "Migrate to v4", icon: "arrow",
    intro: "Version 4 removes string bindings and function-argument parsing. The state and the blueprint are still ordinary JavaScript.",
    sections: [
      ["Replace strings", "Import ref alongside boot. A legacy string now renders literally. Pass a direct ref for the model on an input, checkbox or select.", {source:`// v3
{ tag: "input", value: "<>data.name" }

// v4
{ tag: "input", value: ref.data.name }`}],
      ["Move reads into the body", "Call a ref inside a property expression. Don't call it when constructing the object. There is no computed wrapper and no need to list dependencies.", {source:`// v3
text: (name = "<>data.name") => name.toUpperCase()

// v4
text: () => ref.data.name().toUpperCase()`}],
      ["Preserve scope", "Map router.activePath to ref.router.activePath, this.label to ref.this.label and an item alias to ref.item.title. The prefix is the scope name, not a variable holding a particular component instance."],
      ["Check behavior", "Write through scope.data in events. Test both branches of conditions, replacing nested objects, adding and removing rows, and leaving a route. Search for old strings, including <self> and <props>; there is no mode flag in v4. Select a specific leaf to narrow the dependency."],
    ],
  },
  {
    path: "/reactivity/", title: "Reactivity", icon: "zap", group: "Core concepts",
    intro: "A ref without parentheses is a path. A ref with parentheses reads a value and tracks it inside an expression.",
    sections: [
      ["Direct and derived values", "Type a name, then switch to guest mode. Edit the name again: the saved value changes, but the greeting no longer reads it. Switch back to see the latest name.", "greeting"],
      ["What triggers an update?", "Direct bindings use the property setter. Expressions run once initially, then once per microtask batch of changes to the refs read on their most recent run. Reading scope.data directly does not subscribe. A ref read must happen synchronously, before any await."],
      ["Write through the scope", "Use normal assignment in an event handler. Calling a ref with a value is an error. Initialize the parent object before editing a nested property. A missing leaf can be undefined; check spelling if a value is unexpectedly blank.", {source:`scope.data.user = { name: "Ada" };
const name = ref.data.user.name;
view.blueprint({
  tag: "button",
  text: () => "Hello, " + name(),
  on: { click: () => { scope.data.user.name = "Lin"; } }
});`}],
      ["Class and style", "Use paths and expressions inside class, style and data maps. On regular elements the data map becomes the HTML dataset.", {source:`{ tag: "p",
  class: { active: ref.data.ready },
  style: { color: () => ref.data.ready() ? "green" : "gray" },
  data: { state: () => ref.data.ready() ? "ready" : "idle" }
}`}],
    ],
  },
  {
    path: "/conditional-rendering/", title: "Conditions", icon: "branch",
    intro: "Choose between detaching a node and keeping it in the DOM but hiding it.",
    sections: [
      ["Toggle a node", "The if property accepts a direct ref or an expression. Inspect the preview while toggling: a placeholder keeps the node’s place when it leaves.", "condition"],
      ["Choose if or visible", "Use if to detach and reattach a subtree. Use visible to toggle its display while keeping the element in the DOM. Neither is a permanent destroy. Bindings can continue to update while the element is hidden.", {source:`{ tag: "aside", visible: ref.data.open,
  text: () => ref.data.count() + " results" }`}],
      ["Animate the transition", "Supply both enter and leave to restore properties such as opacity when the element returns. The DOM change is scheduled, not necessarily complete on the next line of an event handler."],
    ],
  },
  {
    path: "/list-rendering/", title: "Lists", icon: "list",
    intro: "Describe one row and give its item a local name. GalaxyJS creates a scope for each row.",
    sections: [
      ["Repeat a blueprint", "The alias planet resolves independently in each row. Add or remove an item to see the list and count update together.", "list"],
      ["Update an array", "Use push, pop, splice, shift, unshift, reverse or sort for incremental notifications. Replace the array to reset it. Avoid assigning directly to an index or length. The name data is reserved and cannot be a row alias."],
      ["Filter by expression", "A derived list computes a snapshot. Use a direct array ref when you only need to display its mutations.", {source:`{ tag: "li",
  repeat: {
    data: () => ref.data.tasks().filter(task => !task.done),
    as: "task"
  },
  text: ref.task.title
}`}],
    ],
  },
  {
    path: "/components/", title: "Components", icon: "box",
    intro: "Register a factory that returns one root blueprint. Props can be literal values, paths or callbacks.",
    sections: [
      ["Register a component", "Each instance gets a child scope. Edit either field: the same ref.label path resolves to a different parent property for each instance.", "components"],
      ["Pass a callback", "Functions in props are callbacks, not computed values. Use the factory’s props object to attach a callback. For derived text, call a ref in the returned blueprint.", {source:`view.components({
  "save-button": props => ({
    tag: "button", text: ref.caption,
    on: { click: props.save }
  })
});
view.blueprint({
  tag: "save-button",
  props: { caption: "Save", save: () => console.log(scope.data) }
});`}],
      ["Node-local data", "A normal function in _create receives the view node as this and its local data as the first argument. Use ref.this to read that data. _render runs after rendering; _destroy runs on removal.", {source:`{ tag: "p",
  _create(local) { local.label = "Ready"; },
  text: ref.this.label
}`}],
    ],
  },
  {
    path: "/animations/", title: "Animations", icon: "motion",
    intro: "Define GSAP motion beside the elements it belongs to. GalaxyJS handles the order of DOM changes.",
    sections: [
      ["Replay an entrance", "Replace the row data to run the entrance again. Each dot has a different delay. Click Replay while the dots are still moving to see the new set enter.", "motion"],
      ["Load GSAP first", "GalaxyJS checks window.gsap when its module evaluates. Load GSAP before importing GalaxyJS. In a bundler, use a dynamic import after assigning the global.", {source:`import { gsap } from "gsap";
window.gsap = gsap;
const { boot, ref } = await import("./galaxy.js");`}],
      ["Enter and leave", "Parents enter before children. On removal, children leave before their parent. For a simple animation, place the completion callback on enter or leave, not inside to. Durations are in seconds.", {source:`animations: {
  enter: {
    from: { y: 12, opacity: 0 },
    to: { y: 0, opacity: 1, duration: 0.3 },
    onComplete() { console.log("Entered"); }
  },
  leave: { to: { y: -8, opacity: 0, duration: 0.2 } }
}`}],
      ["Respect reduced motion", "If matchMedia('(prefers-reduced-motion: reduce)').matches, omit nonessential animations or use zero duration. Provide a usable final state when GSAP is absent."],
    ],
  },
  {
    path: "/router/", title: "Routing", icon: "route",
    intro: "Configure routes on a scope, mount the viewport and start listening for URL changes.",
    sections: [
      ["Set up routes", "Pass module paths as strings inside viewports. The router’s main blueprint already binds to ref.router.activeModule. Render it before calling start.", {source:`const view = scope.useView();
const router = scope.useRouter();
router.setup([
  { path: "/", viewports: { main: "home.js" } },
  { path: "/items/:id", viewports: { main: "item.js" } }
]);
view.blueprint([
  { tag: "p", text: ref.router.activePath },
  router.viewports.main
]);
router.start();`}],
      ["Read parameters", "activePath is the matched pattern. For /items/42 the pattern is /items/:id and parameters.id is the string 42. The parameter may be initially undefined. Read it in the scope that owns the router.", {source:`view.blueprint({
  tag: "button",
  text: () => "Item " + (ref.router.parameters.id() ?? "–"),
  on: { click: () => router.navigateToPath("/items/42") }
});`}],
      ["Deploy deep links", "The router uses browser history. Serve the app entry for each route or configure a fallback. These docs emit an index.html at every guide URL, so reloading a guide works on static hosting."],
    ],
  },
  {
    path: "/modules/", title: "Modules", icon: "layers",
    intro: "Split a page into independently loaded scopes. A module file exports a function that receives its scope.",
    sections: [
      ["Load a child", "A module descriptor names a browser-loadable JavaScript file. On a module host, data passes inputs to the child instead of producing HTML data attributes.", {source:`scope.data.name = "Ada";
view.blueprint({
  tag: "section",
  module: { path: "profile.js" },
  data: { label: ref.data.name }
});`}],
      ["Render the child", "Save this as profile.js at the site root. Use the same GalaxyJS module URL as the parent. Editing the child field writes through the input ref to the parent.", {source:`import { ref } from "./galaxy.js";

export default function profile(scope) {
  scope.useView().blueprint({
    tag: "input", value: ref.data.label
  });
}`}],
      ["Clean up", "Use module.start and module.destroy for external work such as timers. With Vite, make sure dynamic module files are deployed as real URLs; a runtime path is not a static import.", {source:`let timer;
scope.on("module.start", () => {
  timer = setInterval(() => { scope.data.now = Date.now(); }, 1000);
});
scope.on("module.destroy", () => clearInterval(timer));`}],
    ],
  },
  {
    path: "/api/", title: "API reference", icon: "code", group: "Reference",
    intro: "The public entry points and blueprint properties most often used in a GalaxyJS application.",
    sections: [
      ["boot(options)", "Returns a promise of a module. Provide an element and either a constructor(scope) function or a path string. Call start() on the resolved module. Call destroy() to trigger its module.destroy event."],
      ["ref", "A cached, immutable path descriptor. Use it directly or call it with no arguments in a synchronous expression. then and toJSON are reserved. Use bracket notation for dynamic keys: ref.data[key]. Write through scope.data, never through a ref."],
      ["scope", "scope.data holds state. Assigning an object merges its keys. useView() creates a view, useRouter() creates a router, on(event, handler) registers lifecycle work, and observe(object) provides an observer with on(key, callback) and onAll(callback)."],
      ["view", "blueprint(object) returns a ViewNode; an array returns an array of nodes. components(map) registers named factories. clean() schedules child removal. A ViewNode exposes node, data, rendered and destroyed promises, and destroy() for permanent removal."],
      ["Blueprint keys", "Use tag, children, text, class, style, data, if, visible, repeat, props, module and animations. Use text for untrusted values. html writes markup and must only receive trusted content. on maps event names to handlers. _create, _render and _destroy are lifecycle callbacks."],
      ["router", "setup(routes) returns the router; start() detects the current path. navigateToPath(path, replace) updates history. onTransition(handler) receives the previous path, next path and their route objects. Read activePath, activeRoute, activeModule and parameters through ref.router."],
    ],
  },
  {
    path: "/todo-demo/", title: "Task list", icon: "check", group: "Examples",
    intro: "Combine a form, repeated rows and a derived count. Changes stay in memory until you leave this page.",
    sections: [
      ["Try the list", "Press Enter to add a task. Check it off or remove it. The remaining count reads the array while each checkbox writes to a single row.", "tasks"],
      ["Why this works", "The event receives the row’s local data as its second argument. Remove by item identity so the handler still selects the correct row after another task disappears."],
    ],
  },
  {
    path: "/vuejs-replica-demo/", title: "Inventory", icon: "boxes",
    intro: "Change product quantities and calculate the total from the whole collection.",
    sections: [
      ["Edit the quantities", "A number input writes a number or null. Each row reads its own product, while the total depends on the products array.", "inventory"],
      ["Model empty values", "Treat a cleared field as zero in the total while preserving the blank input. Use normal assignment to update stock from elsewhere in the app."],
    ],
  },
];
