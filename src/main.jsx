import { createRoot } from "react-dom/client";
import App from "./App.jsx";
// Order matters: fonts, SSX design system, SST brand theme, then page blocks.
import "./styles/fonts.css";
import "./styles/ssx.css";
import "./styles/sst-theme.css";
import "./styles/blocks.css";
import "./styles/feedback.css"; // changes from the feedback PDF

createRoot(document.getElementById("root")).render(<App />);

// Dev only: behaviours attach once on load, so reload after an edit instead of leaving carousels without controls.
if (import.meta.hot) import.meta.hot.on("vite:beforeUpdate", (e) => e.updates.some((u) => u.type === "js-update") && location.reload());
