import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import { STATIC_MODE } from "./lib/mode";
import "./styles/theme.css";

const container = document.getElementById("root");
if (!container) throw new Error("#root not found");

async function start(root: HTMLElement) {
  // A static copy has no API, so answer /api calls in the browser. The import is
  // dynamic so a normal build never includes the simulation.
  if (STATIC_MODE) {
    const { installDemoApi } = await import("./lib/demoApi");
    installDemoApi();
  }

  createRoot(root).render(
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>,
  );
}

void start(container);
