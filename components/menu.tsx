"use client"

const menuItems = [
  {
    category: "Pizzas Clásicas",
    items: [
      { name: "Muzzarella", price: "$8.500", description: "Con nuestra salsa de tomate y queso muzzarella" },
      { name: "Fugazzeta", price: "$9.200", description: "Cebolla, queso muzzarella y orégano" },
      { name: "Napolitana", price: "$9.500", description: "Tomate, muzzarella, ajo y anchoas" },
      { name: "Jamón y Morrones", price: "$9.800", description: "Jamón, morrones asados y muzzarella" },
    ],
  },
  {
    category: "Pizzas Especiales",
    items: [
      { name: "Calabresa", price: "$10.200", description: "Longaniza calabresa, muzzarella y aceitunas" },
      { name: "Roquefort", price: "$10.500", description: "Queso roquefort y muzzarella" },
      { name: "Cuatro Quesos", price: "$11.000", description: "Muzzarella, roquefort, parmesano y provolone" },
      { name: "Especial El Cuartito", price: "$11.500", description: "Jamón, morrones, huevo, aceitunas y queso" },
    ],
  },
  {
    category: "Postres Caseros",
    items: [
      { name: "Flan con Crema", price: "$3.500", description: "Flan casero con crema y dulce de leche" },
      { name: "Vigilante", price: "$3.800", description: "Queso y dulce de batata o membrillo" },
      { name: "Helado", price: "$3.200", description: "Dos bochas de helado a elección" },
    ],
  },
]

export default function Menu() {
  return (
    <section id="menu" className="py-20 md:py-32 bg-card">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-xs font-serif text-secondary tracking-widest uppercase">Nuestro Menú</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mt-4 text-foreground">Especialidades de la Casa</h2>
        </div>

        <div className="space-y-12">
          {menuItems.map((section) => (
            <div key={section.category}>
              <h3 className="font-serif text-2xl font-bold text-foreground mb-8 pb-4 border-b-2 border-secondary/30">
                {section.category}
              </h3>
              <div className="space-y-6">
                {section.items.map((item) => (
                  <div key={item.name} className="flex justify-between items-start gap-4">
                    <div className="flex-1">
                      <h4 className="font-serif text-lg text-foreground font-semibold">{item.name}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                    </div>
                    <span className="text-secondary font-serif text-lg font-bold flex-shrink-0">{item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 p-8 bg-background border border-secondary/20 rounded-sm text-center">
          <p className="text-muted-foreground mb-6">
            Todas nuestras pizzas se preparan con masa casera y los mejores ingredientes. 
            Preguntá por nuestras promociones y opciones para llevar.
          </p>
          <button className="px-8 py-3 bg-secondary text-secondary-foreground rounded-sm font-medium hover:opacity-90 transition-opacity">
            Hacé tu Pedido
          </button>
        </div>
      </div>
    </section>
  )
}
