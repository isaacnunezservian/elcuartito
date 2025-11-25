"use client"

import Image from "next/image"

const images = [
  {
    id: 1,
    src: "/images/gallery-1.jpg",
    title: "Pizza Tradicional",
    caption: "Nuestra especialidad con masa casera",
  },
  {
    id: 2,
    src: "/images/gallery-2.jpg",
    title: "Fugazzeta",
    caption: "La clásica fugazzeta con cebolla y queso",
  },
  {
    id: 3,
    src: "/images/gallery-3.jpg",
    title: "Ambiente Tradicional",
    caption: "El encanto de nuestro local histórico",
  },
  {
    id: 4,
    src: "/images/gallery-4.jpg",
    title: "Pizza Napolitana",
    caption: "Con tomate, muzzarella y anchoas",
  },
  {
    id: 5,
    src: "/images/gallery-5.jpg",
    title: "Flan Casero",
    caption: "Con crema y dulce de leche",
  },
  {
    id: 6,
    src: "/images/gallery-6.jpg",
    title: "Nuestras Pizzas",
    caption: "Queso generoso y sabor auténtico",
  },
]

export default function Gallery() {
  return (
    <section id="gallery" className="py-20 md:py-32 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-xs font-serif text-secondary tracking-widest uppercase">Galería</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mt-4 text-foreground">Nuestras Especialidades</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image) => (
            <div
              key={image.id}
              className="group relative bg-card rounded-sm overflow-hidden aspect-square shadow-sm hover:shadow-lg transition-shadow border border-border"
            >
              <Image
                src={image.src}
                alt={image.caption}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                <h3 className="font-serif text-lg font-bold text-primary mb-1">{image.title}</h3>
                <p className="text-sm text-primary/90">{image.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
