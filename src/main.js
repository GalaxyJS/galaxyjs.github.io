import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "./styles.css";
import { gsap } from "gsap";

window.gsap = gsap;
const { mount } = await import("./docs.js");
await mount(document.querySelector("#app"));
