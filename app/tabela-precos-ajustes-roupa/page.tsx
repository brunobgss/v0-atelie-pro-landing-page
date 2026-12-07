import { redirect } from "next/navigation"

export const metadata = {
  title: "Tabela de Preços de Ajustes de Roupa | Ateliê Pro",
  description:
    "Tabela de referência de preços para ajustes e consertos de roupas. Consulte preços sugeridos por tipo de serviço.",
  alternates: {
    canonical: "https://www.ateliepro.online/tabela-precos-ajustes-roupa",
  },
}

export default function Page() {
  redirect("/tools/tabela-precos-ajustes-roupa/")
}
