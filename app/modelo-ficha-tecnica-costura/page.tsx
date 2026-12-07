import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Modelo de Ficha Técnica para Costura | Ateliê Pro",
  description:
    "Modelo digital de ficha técnica para costura, pronta para imprimir e usar. Especificações, medidas e observações do pedido.",
  robots: "index, follow",
  alternates: {
    canonical: "https://www.ateliepro.online/modelo-ficha-tecnica-costura",
  },
}

export default function Page() {
  return (
    <iframe
      src="/tools/modelo-ficha-tecnica-costura/"
      className="w-full h-screen border-0"
      title="Modelo de Ficha Técnica para Costura"
      sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
    />
  )
}
