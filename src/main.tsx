import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { App } from "./App";
import { SmoothScroll } from "./lib/motion";
import "./styles.css";

if ("scrollRestoration" in history) history.scrollRestoration = "manual";

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <SmoothScroll>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </SmoothScroll>
  </StrictMode>
);

// Built pages arrive with their HTML already rendered; the dev server starts empty.
// The 404 file is served for many addresses, so it is drawn again for the real one.
const missing = document.querySelector('meta[name="robots"][content="noindex"]');
if (root.firstElementChild && !missing) hydrateRoot(root, app);
else createRoot(root).render(app);
