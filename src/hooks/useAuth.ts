import { useState, useEffect } from "react"

export function useAuth() {
  const [user, setUser] = useState<{ name: string } | null>(null)

  useEffect(() => {
    const token = localStorage.getItem("token")
    const name = localStorage.getItem("name")
    if (token) {
      if (name) {
        setUser({ name })
      }
    }
  }, [])

  return { user, setUser }
}
