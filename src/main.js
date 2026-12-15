import "@fontsource-variable/inter/latin.css";
import "@fontsource-variable/jetbrains-mono/latin.css";
import "./styles.css";
import { gsap } from "gsap";

window.gsap = gsap;
const { mount } = await import("./docs.js");
await mount(document.querySelector("#app"));
