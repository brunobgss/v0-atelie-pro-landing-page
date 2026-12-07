import { redirect } from "next/navigation"

export const metadata = {
  title: "Modelo de Ficha Técnica para Costura | Ateliê Pro",
  description:
    "Modelo digital de ficha técnica para costura, pronta para imprimir e usar. Especificações, medidas e observações do pedido.",
  alternates: {
    canonical: "https://www.ateliepro.online/modelo-ficha-tecnica-costura",
  },
}

export default function Page() {
  redirect("/tools/modelo-ficha-tecnica-costura/")
}
