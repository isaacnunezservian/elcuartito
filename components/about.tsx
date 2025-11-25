"use client"

import { Award, Heart, Users } from "lucide-react"

const features = [
  {
    icon: Heart,
    title: "Satisfacción del Cliente",
    description: "Valorados 4.3 de 5 por más de 4700 clientes satisfechos. Nos enorgullece ofrecer calidad, sabor y un ambiente encantador rico en tradición.",
  },
  {
    icon: Award,
    title: "Tradición",
    description: "Desde 1934, celebrando la tradición y calidad a través de nuestras queridas pizzas y postres. Cada receta cuenta una historia de pasión argentina.",
  },
  {
    icon: Users,
    title: "Experiencia Auténtica",
    description: "Cocina argentina e italiana en su máxima expresión. Masa deliciosa, queso generoso y opciones únicas como la fugazzeta que nos hacen únicos.",
  },
]

export default function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-card">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-xs font-serif text-secondary tracking-widest uppercase">Nuestra Historia</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mt-4 text-foreground">Pasión por la Tradición</h2>
        </div>

        <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-16 text-center text-pretty leading-relaxed">
          Bienvenidos a "El Cuartito, la buena Pizza", donde la tradición se encuentra con el sabor excepcional. 
          Especializados en cocina argentina e italiana, nuestro restaurante es reconocido por sus pizzas, 
          celebradas por su masa deliciosa, queso generoso y opciones únicas como la fugazzeta. 
          También ofrecemos postres destacados, incluido nuestro flan con crema y dulce de leche.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.title}
                className="p-8 bg-background rounded-sm border border-border hover:border-secondary/30 transition-colors"
              >
                <Icon className="w-12 h-12 text-secondary mb-4" />
                <h3 className="font-serif text-xl font-bold mb-3 text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
