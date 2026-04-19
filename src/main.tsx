import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { Provider } from "react-redux";
import { store } from "./store";

import "./index.css"
import App from "./App.tsx"
import { ThemeProvider } from "@/components/theme-provider.tsx";
import { TooltipProvider } from "./components/ui/tooltip.tsx";
import { BrowserRouter} from "react-router-dom";


createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <ThemeProvider>
          <TooltipProvider>
            <App />
          </TooltipProvider>
        </ThemeProvider>
      </BrowserRouter>
    </Provider>
  </StrictMode>
)
