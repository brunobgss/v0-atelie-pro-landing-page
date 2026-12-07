import fs from "fs"
import path from "path"

export const metadata = {
  title: "Modelo de Ficha Técnica para Costura | Ateliê Pro",
  description:
    "Modelo digital de ficha técnica para costura, pronta para imprimir e usar. Especificações, medidas e observações do pedido.",
  robots: "index, follow",
}

export default async function Page() {
  const filePath = path.join(
    process.cwd(),
    "public/tools/modelo-ficha-tecnica-costura/index.html"
  )

  const htmlContent = fs.readFileSync(filePath, "utf-8")

  return (
    <div
      dangerouslySetInnerHTML={{ __html: htmlContent }}
      suppressHydrationWarning
    />
  )
}
