import type React from "react"
import type { Metadata } from "next"
import { Montserrat, Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { WhatsAppButton } from "@/components/whatsapp-button"
import "./globals.css"

const montserrat = Montserrat({ 
  subsets: ["latin"],
  variable: "--font-sans"
})

const playfairDisplay = Playfair_Display({ 
  subsets: ["latin"], 
  variable: "--font-serif" 
})

export const metadata: Metadata = {
  title: "El Cuartito - La buena Pizza | Saboreá la Tradición en Cada Porción",
  description:
    "Bienvenidos a El Cuartito, donde la tradición se encuentra con el sabor excepcional. Especializados en cocina argentina e italiana, nuestras pizzas con masa deliciosa, queso generoso y opciones únicas como la fugazzeta. Valorados 4.3 de 5 por más de 4700 clientes.",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`font-sans antialiased ${montserrat.variable} ${playfairDisplay.variable}`}>
        {children}
        <WhatsAppButton />
        <Analytics />
      </body>
    </html>
  )
}
