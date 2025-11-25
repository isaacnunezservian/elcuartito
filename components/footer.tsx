"use client"

import { MapPin, Phone, Clock, Mail } from "lucide-react"
import Image from "next/image"

export default function Footer() {
  return (
    <footer id="footer" className="bg-foreground text-primary">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Image
                src="/images/logo.jpg"
                alt="El Cuartito Logo"
                width={40}
                height={40}
                className="h-10 w-auto rounded-sm"
              />
              <span className="font-serif text-lg font-bold">El Cuartito</span>
            </div>
            <p className="text-primary/80 leading-relaxed">
              Donde la tradición de la pizza argentina se encuentra con el sabor excepcional. 
              Tu destino para experiencias gastronómicas inolvidables desde 1934.
            </p>
          </div>

          {/* Horarios */}
          <div>
            <h4 className="font-serif text-lg font-bold mb-4">Horarios</h4>
            <div className="space-y-2 text-primary/80">
              <div className="flex items-start gap-2">
                <Clock size={18} className="mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium">Lunes - Jueves</p>
                  <p>11:30 AM - 1:00 AM</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Clock size={18} className="mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium">Viernes - Sábado</p>
                  <p>11:30 AM - 2:00 AM</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Clock size={18} className="mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium">Domingo</p>
                  <p>11:30 AM - 1:00 AM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="font-serif text-lg font-bold mb-4">Contacto</h4>
            <div className="space-y-3 text-primary/80">
              <div className="flex items-start gap-2">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <p>
                  Talcahuano 937
                  <br />
                  C1013AAE, CABA
                  <br />
                  Buenos Aires, Argentina
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={18} />
                <p>+54 11 4816-1758</p>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={18} />
                <p>info@elcuartito.com.ar</p>
              </div>
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-serif text-lg font-bold mb-4">Seguinos</h4>
            <div className="flex gap-4">
              {["Instagram", "Facebook", "TripAdvisor"].map((social) => (
                <button
                  key={social}
                  className="w-10 h-10 border border-primary/30 rounded-sm hover:bg-primary/10 transition-colors flex items-center justify-center text-sm font-medium"
                  title={social}
                >
                  {social[0]}
                </button>
              ))}
            </div>
            <div className="mt-6">
              <p className="text-sm text-primary/70 mb-2">Visitanos en:</p>
              <p className="text-primary/80 font-medium">📍 Obelisco - Centro de Buenos Aires</p>
            </div>
          </div>
        </div>

        <div className="border-t border-primary/20 pt-8 text-center text-primary/60 text-sm">
          <p>&copy; 2025 El Cuartito - La buena Pizza. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
