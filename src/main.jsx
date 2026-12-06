import { BrowserRouter } from "react-router-dom";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

const legacyRoute = window.location.hash.slice(1);
if (legacyRoute.startsWith("/")) {
  window.history.replaceState(null, "", legacyRoute);
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);
