import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  // strict mode (en principe qu'en dév): chaque composant est monté 2 fois
  // pour vérifier qu'il correspond bien à une fonction pure
  <StrictMode>
    <App />
  </StrictMode>
);
