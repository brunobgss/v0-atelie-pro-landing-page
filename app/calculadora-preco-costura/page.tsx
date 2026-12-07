import fs from "fs"
import path from "path"

export const metadata = {
  title: "Calculadora de Preço de Costura Grátis | Ateliê Pro",
  description:
    "Calcule quanto cobrar por conserto, ajuste, costura ou bordado: valor da sua hora, materiais, lucro e taxa do cartão. Calculadora grátis, sem cadastro.",
  robots: "index, follow",
}

export default async function Page() {
  const filePath = path.join(
    process.cwd(),
    "public/tools/calculadora-preco-costura/index.html"
  )
  const htmlContent = fs.readFileSync(filePath, "utf-8")

  return (
    <div
      dangerouslySetInnerHTML={{ __html: htmlContent }}
      suppressHydrationWarning
    />
  )
}
