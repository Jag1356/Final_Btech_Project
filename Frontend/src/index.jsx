import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

// Force redirection to "/" only on initial load or refresh
if (window.location.pathname !== "/") {
  window.history.replaceState({}, "", "/");
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
