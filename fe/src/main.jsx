// main.jsx
if (typeof window.setImmediate === "undefined") {
  window.setImmediate = (fn, ...args) => setTimeout(fn, 0, ...args);
}


import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import 'setimmediate';



createRoot(document.getElementById("root")).render(
  // <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  // </StrictMode>
);
