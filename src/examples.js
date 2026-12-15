import { ref } from "../galaxyjs/galaxy.js";

// Each named example returns the blueprint rendered in the adjacent preview.
// The docs read this file as text at build time, so the snippets can't drift.
// @example counter
export function counter(scope) {
  scope.data.count = 0;
  return [
    { tag: "output", text: ref.data.count },
    {
      tag: "button", text: "Increment",
      on: { click: () => scope.data.count++ }
    }
  ];
}

// @example greeting
export function greeting(scope) {
  scope.data = { name: "Ada", guest: false };
  return [
    { tag: "output", text: () => ref.data.guest()
      ? "Hello, guest!" : `Hello, ${ref.data.name()}!` },
    { tag: "input", type: "text",
      "aria-label": "Name", value: ref.data.name },
    { tag: "label", children: [
      { tag: "input", type: "checkbox", checked: ref.data.guest },
      { tag: "span", text: "Guest mode" }
    ] },
    { tag: "small", text: () => "Saved: " + ref.data.name() }
  ];
}

// @example condition
export function condition(scope) {
  scope.data.open = true;
  return [
    { tag: "button", text: "Toggle message", on: {
      click: () => { scope.data.open = !scope.data.open; }
    } },
    { tag: "p", if: ref.data.open, text: "In the DOM" }
  ];
}

// @example list
export function list(scope) {
  scope.data.planets = ["Mercury", "Venus"];
  const planets = ["Earth", "Mars", "Jupiter", "Saturn"];
  return [
    { tag: "ol", children: {
      tag: "li", text: ref.planet,
      repeat: { data: ref.data.planets, as: "planet" }
    } },
    { tag: "button", text: "Add planet",
      disabled: () => ref.data.planets.length() >= 6,
      on: { click() {
        const items = scope.data.planets;
        items.push(planets[items.length - 2]);
      } }
    },
    { tag: "button", text: "Remove last",
      disabled: () => ref.data.planets.length() <= 2,
      on: { click: () => scope.data.planets.pop() } },
    { tag: "small", text: () => `${ref.data.planets.length()} planets` }
  ];
}

// @example components
export function components(scope, view) {
  scope.data = { first: "Ada", last: "Lovelace" };
  view.components({
    "name-field": () => ({
      tag: "label", children: [
        { tag: "span", text: ref.caption },
        { tag: "input", type: "text", value: ref.label }
      ]
    })
  });
  return [
    { tag: "name-field", props: { caption: "First", label: ref.data.first } },
    { tag: "name-field", props: { caption: "Last", label: ref.data.last } },
    { tag: "output", text: () => `${ref.data.first()} ${ref.data.last()}` }
  ];
}

// @example motion
export function motion(scope, view) {
  const replay = () => { scope.data.dots = [0, 1, 2, 3, 4]; };
  replay();
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  view.components({
    "motion-dot": row => ({
      tag: "span",
      class: "orbit-dot",
      style: {
        display: "inline-block", width: "32px", height: "32px",
        borderRadius: "50%", backgroundColor: "#967aff"
      },
      animations: reduced ? {} : {
        enter: {
          from: { y: 24, scale: 0, opacity: 0 },
          to: { y: 0, scale: 1, opacity: 1, clearProps: "transform,opacity",
            ease: "back.out(2)", duration: 0.6, delay: row.delay * 0.1 }
        }
      }
    })
  });
  return [
    { class: "dots", children: {
      tag: "motion-dot", props: { delay: ref.step },
      repeat: { data: ref.data.dots, as: "step" }
    } },
    { tag: "button", text: "Replay", on: { click: replay } }
  ];
}

// @example tasks
export function tasks(scope) {
  scope.data = {
    draft: "",
    tasks: [{ title: "Read the guide", done: false }]
  };
  const data = scope.data;
  return [
    { tag: "form", on: { submit(event) {
      event.preventDefault();
      const title = data.draft.trim();
      if (title) data.tasks.push({ title, done: false });
      data.draft = "";
    } }, children: [
      { tag: "input", type: "text", value: ref.data.draft,
        "aria-label": "New task", placeholder: "New task" },
      { tag: "button", text: "Add", type: "submit" }
    ] },
    { tag: "ul", children: {
      tag: "li", repeat: { data: ref.data.tasks, as: "task" },
      children: [
        { tag: "label", children: [
          { tag: "input", type: "checkbox", checked: ref.task.done },
          { tag: "span", text: ref.task.title, class: { done: ref.task.done } }
        ] },
        { tag: "button", text: "×",
          "aria-label": () => "Remove " + ref.task.title(),
          on: { click(_, row) {
            data.tasks.splice(data.tasks.indexOf(row.task), 1);
          } }
        }
      ]
    } },
    { tag: "small", text: () =>
      ref.data.tasks().filter(task => !task.done).length + " remaining" }
  ];
}

// @example inventory
export function inventory(scope) {
  scope.data.products = [
    { name: "Camera", quantity: 3 },
    { name: "Lens", quantity: 6 }
  ];
  return [
    { tag: "label", repeat: { data: ref.data.products, as: "product" },
      children: [
        { tag: "span", text: ref.product.name },
        { tag: "input", type: "number", min: 0, value: ref.product.quantity }
      ] },
    { tag: "output", text: () => "Total: " + ref.data.products()
      .reduce((sum, item) => sum + (item.quantity ?? 0), 0) }
  ];
}
