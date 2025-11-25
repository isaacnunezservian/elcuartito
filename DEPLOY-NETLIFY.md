# 🚀 Guía de Despliegue en Netlify - El Cuartito

## ✅ Pre-requisitos Completados

- ✅ Proyecto construido exitosamente (`npm run build`)
- ✅ Archivo `netlify.toml` configurado
- ✅ Todas las imágenes en `public/images/`
- ✅ Configuración de Next.js optimizada
- ✅ WhatsApp button integrado
- ✅ Contenido en español argentino

---

## 📦 Método 1: Despliegue Manual (RECOMENDADO para Demo)

### Paso 1: Preparar Archivos

La carpeta `code` ya está lista para desplegar. Contiene todo lo necesario:
- ✅ `netlify.toml` - Configuración de Netlify
- ✅ `package.json` - Dependencias
- ✅ `.next/` - Build de producción (generado)
- ✅ `public/images/` - Todas las imágenes
- ✅ Componentes y configuración

### Paso 2: Subir a Netlify

**Opción A: Drag & Drop (Más Fácil)**

1. Abre https://app.netlify.com/drop en tu navegador
2. Arrastra TODA la carpeta `code` a la zona de drop
3. Netlify automáticamente:
   - Instalará dependencias (`npm install`)
   - Construirá el proyecto (`npm run build`)
   - Desplegará el sitio
4. ¡Listo! Recibirás una URL tipo: `https://el-cuartito-xxxxx.netlify.app`

**Opción B: Panel de Netlify**

1. Ve a https://app.netlify.com
2. Click en "Add new site" → "Deploy manually"
3. Arrastra la carpeta `code` completa
4. Espera a que termine el despliegue
5. Tu sitio estará en línea en ~2-3 minutos

### Paso 3: Configurar Dominio Personalizado (Opcional)

1. En el dashboard de Netlify, ve a "Domain settings"
2. Click "Add custom domain"
3. Ingresa tu dominio (ej: `elcuartito.com.ar`)
4. Sigue las instrucciones para configurar DNS

---

## 🔗 Método 2: Despliegue desde Git (Para Actualizaciones Automáticas)

### Paso 1: Subir a GitHub

```bash
cd "c:\Users\isaac\OneDrive\Escritorio\Demos\el-cuartito\code"

# Inicializar Git (si no está ya)
git init

# Agregar todos los archivos
git add .

# Commit
git commit -m "Initial commit - El Cuartito website"

# Crear repositorio en GitHub y conectar
git remote add origin https://github.com/TU-USUARIO/el-cuartito.git
git branch -M main
git push -u origin main
```

### Paso 2: Conectar con Netlify

1. Ve a https://app.netlify.com
2. Click "Add new site" → "Import an existing project"
3. Selecciona "GitHub" (o tu proveedor Git)
4. Busca y selecciona el repositorio `el-cuartito`
5. Netlify detectará automáticamente:
   - Build command: `npm run build`
   - Publish directory: `.next`
6. Click "Deploy site"

### Paso 3: Configuración Automática

Netlify leerá el archivo `netlify.toml` y configurará automáticamente:
- Node.js versión 18
- Plugin de Next.js
- Optimizaciones de performance

---

## 🛠️ Método 3: Netlify CLI (Para Desarrolladores)

### Instalación

```bash
npm install -g netlify-cli
```

### Despliegue

```bash
cd "c:\Users\isaac\OneDrive\Escritorio\Demos\el-cuartito\code"

# Login en Netlify
netlify login

# Inicializar sitio
netlify init

# Desplegar a producción
netlify deploy --prod
```

---

## ⚙️ Configuración Post-Despliegue

### Variables de Entorno (si las necesitas)

1. En Netlify Dashboard → "Site settings"
2. "Environment variables" → "Add a variable"
3. Agrega cualquier API key o configuración sensible

### Formularios de Contacto (Opcional)

Si quieres agregar un formulario de contacto:

1. Netlify Forms está disponible de forma gratuita
2. Solo agrega `data-netlify="true"` a tu formulario HTML
3. Las respuestas llegarán al dashboard de Netlify

---

## 📱 Verificación Post-Despliegue

### Checklist de Pruebas

- [ ] Página carga correctamente
- [ ] Logo de El Cuartito visible
- [ ] Imágenes de galería cargan (6 imágenes)
- [ ] Hero image se ve bien
- [ ] Colores del branding aplicados (azul celeste fondo, rojo botones)
- [ ] Texto en español argentino con voseo
- [ ] Navegación móvil funciona
- [ ] WhatsApp button visible y funcional (+5491170061908)
- [ ] Smooth scroll entre secciones
- [ ] Footer con información de contacto
- [ ] Responsive en mobile, tablet y desktop

### Prueba en Dispositivos Móviles

1. Genera QR code de la URL de Netlify
2. Escanea con tu teléfono
3. Verifica que todo se vea perfecto en mobile
4. Prueba el botón de WhatsApp

---

## 🎯 URLs de Ejemplo

Después del despliegue tendrás:

- **URL temporal:** `https://el-cuartito-xxxxx.netlify.app`
- **Puedes cambiarla a:** `https://elcuartito-demo.netlify.app`
- **O usar dominio propio:** `https://www.elcuartito.com.ar`

---

## 🔧 Troubleshooting

### Error: "Build failed"

```bash
# Localmente, verifica el build
npm run build

# Si funciona local pero falla en Netlify:
# - Verifica que netlify.toml esté presente
# - Verifica Node version en netlify.toml (debe ser 18)
```

### Imágenes no cargan

- Verifica que estén en `public/images/`
- Rutas en código deben ser `/images/nombre.jpg` (sin `public/`)

### WhatsApp button no funciona

- Verifica el número: +5491170061908
- Debe abrir WhatsApp en móvil
- En desktop abrirá WhatsApp Web

---

## 💡 Tips de Optimización

### Performance

- ✅ Next.js Image ya optimiza automáticamente
- ✅ Netlify CDN distribuye globalmente
- ✅ Build estático para carga rápida

### SEO

En el dashboard de Netlify:
1. Settings → General → Site details
2. Cambia el site name a algo memorable
3. En `app/layout.tsx` ya está configurado el metadata en español

---

## 📊 Netlify Features Incluidos

- ✅ **HTTPS automático** (certificado SSL gratis)
- ✅ **CDN global** (carga rápida en todo el mundo)
- ✅ **Deploy previews** (si usas Git)
- ✅ **Rollback** (volver a versión anterior)
- ✅ **Analytics** (disponible en plan pro)
- ✅ **Forms** (100 envíos/mes gratis)

---

## 🎉 ¡Listo para Desplegar!

Tu proyecto está completamente preparado. Solo necesitas:

1. Ir a https://app.netlify.com/drop
2. Arrastrar la carpeta `code`
3. Esperar 2-3 minutos
4. ¡Tu sitio estará en línea!

**¡Éxito con El Cuartito! 🍕**
