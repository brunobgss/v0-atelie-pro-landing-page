"use client"

import { useEffect } from "react"

export default function Page() {
  useEffect(() => {
    // Redirect to the static HTML file
    window.location.href = "/tools/modelo-ficha-tecnica-costura/"
  }, [])

  return (
    <div className="flex items-center justify-center min-h-screen">
      <p>Redirecionando...</p>
    </div>
  )
}
