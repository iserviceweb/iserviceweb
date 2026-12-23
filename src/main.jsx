import { BrowserRouter } from "react-router-dom";
import ReactDOM from "react-dom/client";
import App from "./App";
import { initTheme } from "./utils/theme";
import "./index.css";

// The inline script in index.html already set the theme before first paint;
// this keeps it in sync on hour boundaries and OS scheme changes.
initTheme();

const legacyRoute = window.location.hash.slice(1);
if (legacyRoute.startsWith("/")) {
  window.history.replaceState(null, "", legacyRoute);
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);
