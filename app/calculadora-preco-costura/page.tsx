import { redirect } from "next/navigation"

export const metadata = {
  title: "Calculadora de Preço de Costura Grátis | Ateliê Pro",
  description:
    "Calcule quanto cobrar por conserto, ajuste, costura ou bordado: valor da sua hora, materiais, lucro e taxa do cartão. Calculadora grátis, sem cadastro.",
  alternates: {
    canonical: "https://www.ateliepro.online/calculadora-preco-costura",
  },
}

export default function Page() {
  redirect("/tools/calculadora-preco-costura/")
}
