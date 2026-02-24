import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { ErrorBoundary } from "react-error-boundary";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ErrorBoundary fallback={<div style={{color:'red'}}>Something went wrong.</div>}>
      <App />
    </ErrorBoundary>
  </React.StrictMode>,
);
