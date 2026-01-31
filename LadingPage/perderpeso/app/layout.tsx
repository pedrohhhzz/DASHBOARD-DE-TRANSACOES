import "./globals.css"
import { Inter } from "next/font/google"
import 'material-symbols/outlined.css';

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "Método 30 Dias",
  description: "O Guia Definitivo para Perder Peso em 30 Dias (Sem Estresse)",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
