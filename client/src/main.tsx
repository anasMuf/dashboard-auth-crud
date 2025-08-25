import { StrictMode } from "react";
import App            from "./App.tsx";
import "./index.css";

// Import with expect-error comment to bypass TypeScript module resolution error
// @ts-expect-error - react-dom/client module resolution issue with verbatimModuleSyntax
import { createRoot } from "react-dom/client";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
