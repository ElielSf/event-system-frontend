import { useAuth } from "./hooks/useAuth"
import { Routes, Route, Navigate } from "react-router-dom"

// Páginas
import Login from "@/pages/Login.tsx"

export default function App() {
  const { user } = useAuth()

  return (
    <Routes>
      {/* Rotas Públicas */}
      <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
    </Routes>
  )
}
