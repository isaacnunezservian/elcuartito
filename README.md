# El Cuartito - La buena Pizza 🍕

Sitio web demo para El Cuartito, la pizzería tradicional argentina.

## 🚀 Despliegue en Netlify

### Opción 1: Despliegue Automático desde Git

1. Sube el proyecto a GitHub/GitLab/Bitbucket
2. Ve a [Netlify](https://app.netlify.com)
3. Click en "Add new site" → "Import an existing project"
4. Conecta tu repositorio
5. Netlify detectará automáticamente la configuración de Next.js
6. Click en "Deploy"

### Opción 2: Despliegue Manual (Drag & Drop)

1. **Construir el proyecto:**
   ```bash
   npm install
   npm run build
   ```

2. **Comprimir la carpeta completa del proyecto**
   - Incluye: `.next`, `public`, `node_modules`, `package.json`, etc.
   - O simplemente arrastra la carpeta `code` completa

3. **Subir a Netlify:**
   - Ve a https://app.netlify.com/drop
   - Arrastra la carpeta del proyecto
   - Netlify instalará dependencias y desplegará automáticamente

### Opción 3: Netlify CLI

```bash
# Instalar Netlify CLI
npm install -g netlify-cli

# Login en Netlify
netlify login

# Desplegar
netlify deploy --prod
```

## 🎨 Características

- **Framework:** Next.js 16 con React 19
- **Estilos:** Tailwind CSS v4 + shadcn/ui
- **Colores:** Azul celeste (#A7D0E5), Blanco (#FFFFFF), Rojo (#D32E2F)
- **Tipografías:** Montserrat y Playfair Display
- **Responsive:** Mobile-first design
- **WhatsApp:** Botón flotante integrado (+5491170061908)
- **Idioma:** Español argentino con voseo

## 📱 Características Mobile

- Navegación móvil optimizada
- Imágenes optimizadas con Next.js Image
- WhatsApp button táctil (56px)
- Smooth scroll entre secciones
- Touch targets mínimo 44px

## 🛠️ Desarrollo Local

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Construir para producción
npm run build

# Iniciar servidor de producción
npm start
```

## 📂 Estructura

```
code/
├── app/              # App Router de Next.js
├── components/       # Componentes React
├── public/images/    # Imágenes del sitio
├── lib/              # Utilidades
└── styles/           # Estilos globales
```

## 🎯 Secciones del Sitio

1. **Header** - Logo y navegación
2. **Hero** - Imagen principal con slogan
3. **Nosotros** - Misión, visión y valores
4. **Galería** - Fotos de pizzas y ambiente
5. **Menú** - Pizzas clásicas, especiales y postres
6. **Footer** - Contacto, horarios y ubicación

## 📞 Contacto

- **WhatsApp:** +54 9 11 7006-1908
- **Dirección:** Talcahuano 937, CABA, Buenos Aires
- **Web:** Configurar en Netlify tras despliegue

## ⚙️ Configuración

El archivo `netlify.toml` está configurado para despliegue automático con:
- Node.js 18
- Build command: `npm run build`
- Plugin de Next.js para Netlify

---

**Desarrollado con ❤️ para mostrar la tradición de El Cuartito**
