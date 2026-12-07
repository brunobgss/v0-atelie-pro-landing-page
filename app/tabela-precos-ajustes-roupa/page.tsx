import fs from "fs"
import path from "path"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Tabela de Preços de Ajustes de Roupa | Ateliê Pro",
  description:
    "Tabela de referência de preços para ajustes e consertos de roupas. Consulte preços sugeridos por tipo de serviço.",
  robots: "index, follow",
  alternates: {
    canonical: "https://www.ateliepro.online/tabela-precos-ajustes-roupa",
  },
}

export default async function Page() {
  const filePath = path.join(
    process.cwd(),
    "public/tools/tabela-precos-ajustes-roupa/index.html"
  )
  const htmlContent = fs.readFileSync(filePath, "utf-8")

  return (
    <div
      dangerouslySetInnerHTML={{ __html: htmlContent }}
      suppressHydrationWarning
    />
  )
}
