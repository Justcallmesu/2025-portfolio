import { createRoot } from "react-dom/client";
import App from "./app/App";
import "./assets/css/index.css";
import "./assets/css/layout.css";

createRoot(document.getElementById("root")!).render(<App />);
