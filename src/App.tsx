import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import { Layout } from "./components/Layout"
import { Home } from "./pages/Home"
import { NotFound } from "./pages/NotFound"
import { ProjectPage } from "./pages/ProjectPage"
import { TheoryPage } from "./pages/TheoryPage"

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="projets/:slug" element={<ProjectPage />} />
          <Route path="travaux/chronos" element={<Navigate to="/travaux/macro-type" replace />} />
          <Route path="travaux/:slug" element={<TheoryPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
