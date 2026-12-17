import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { App } from "./App"
import { I18nProvider } from "./i18n"
import "./styles.css"

const root = document.getElementById("root")
if (!root) throw new Error("Racine introuvable")

document.getElementById("crawl-summary")?.remove()

createRoot(root).render(
  <StrictMode>
    <I18nProvider>
      <App />
    </I18nProvider>
  </StrictMode>,
)
