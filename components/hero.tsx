"use client"

import Image from "next/image"

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0">
        <Image
          src="/images/hero.jpg"
          alt="El Cuartito - Pizzas argentinas tradicionales"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-foreground/60" />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 text-center z-10">
        <div className="mb-6 inline-block">
          <span className="text-xs font-serif text-primary tracking-widest uppercase">Tradición Argentina desde 1934</span>
        </div>

        <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 text-primary text-balance">
          El Cuartito, la buena Pizza
        </h1>

        <p className="text-lg text-primary/90 mb-12 max-w-2xl mx-auto text-pretty leading-relaxed">
          Saboreá la tradición en cada porción. Especialistas en cocina argentina e italiana, famosos por nuestra masa deliciosa, queso generoso y opciones únicas como la fugazzeta.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={() => scrollToSection("menu")}
            className="px-8 py-3 bg-secondary text-secondary-foreground rounded-sm font-medium hover:opacity-90 transition-opacity"
          >
            Ver Menú
          </button>
          <button
            onClick={() => scrollToSection("gallery")}
            className="px-8 py-3 border-2 border-primary text-primary rounded-sm font-medium hover:bg-primary/10 transition-colors"
          >
            Ver Galería
          </button>
        </div>
      </div>
    </section>
  )
}
