import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/petrona";
import "@fontsource-variable/source-sans-3";
import App from "./App";
import "@fontsource/caveat/500.css";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
