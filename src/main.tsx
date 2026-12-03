import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource-variable/montserrat";
import "./styles.css";
import { App } from "./App";

const root = document.getElementById("root") as HTMLElement;
const app = <StrictMode><App /></StrictMode>;

// The build prerenders the page to static HTML (tools/prerender.mjs), so we hydrate it.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
