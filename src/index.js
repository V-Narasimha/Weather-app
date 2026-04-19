import ReactDOM from "react-dom/client"
import "./index.css";
import App from "./App";
const root=ReactDOM.createRoot(document.getElementById("root"))
root.render(
  <div className="pl-5 pt-3 bg-[url('./bg.png')] h-screen w-screen">
  <App></App>
  </div>
)