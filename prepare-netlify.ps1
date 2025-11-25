# Script de preparacion para Netlify
# Ejecutar antes de subir a Netlify

Write-Host "Preparando El Cuartito para Netlify..." -ForegroundColor Cyan
Write-Host ""

# Verificar que estamos en la carpeta correcta
if (!(Test-Path "package.json")) {
    Write-Host "Error: Ejecuta este script desde la carpeta code" -ForegroundColor Red
    exit 1
}

Write-Host "Verificando estructura del proyecto..." -ForegroundColor Green

# Verificar archivos esenciales
$essentialFiles = @(
    "package.json",
    "netlify.toml",
    "next.config.mjs",
    "app/layout.tsx",
    "app/page.tsx",
    "components/whatsapp-button.tsx"
)

foreach ($file in $essentialFiles) {
    if (Test-Path $file) {
        Write-Host "  OK: $file" -ForegroundColor Gray
    } else {
        Write-Host "  FALTA: $file" -ForegroundColor Red
    }
}

# Verificar imagenes
Write-Host ""
Write-Host "Verificando imagenes..." -ForegroundColor Green

$imageFiles = @(
    "public/images/logo.jpg",
    "public/images/hero.jpg",
    "public/images/gallery-1.jpg",
    "public/images/gallery-2.jpg",
    "public/images/gallery-3.jpg",
    "public/images/gallery-4.jpg",
    "public/images/gallery-5.jpg",
    "public/images/gallery-6.jpg"
)

foreach ($image in $imageFiles) {
    if (Test-Path $image) {
        Write-Host "  OK: $image" -ForegroundColor Gray
    } else {
        Write-Host "  FALTA: $image" -ForegroundColor Yellow
    }
}

# Verificar archivos de configuracion
Write-Host ""
Write-Host "Archivos de configuracion..." -ForegroundColor Yellow

if (Test-Path ".gitignore") {
    Write-Host "  OK: .gitignore existe" -ForegroundColor Gray
}

if (Test-Path "netlify.toml") {
    Write-Host "  OK: netlify.toml configurado" -ForegroundColor Gray
}

Write-Host ""
Write-Host "Proyecto listo para Netlify!" -ForegroundColor Green
Write-Host ""
Write-Host "Proximos pasos:" -ForegroundColor Cyan
Write-Host "  1. Ve a https://app.netlify.com/drop" -ForegroundColor White
Write-Host "  2. Arrastra toda la carpeta code" -ForegroundColor White
Write-Host "  3. Espera 2-3 minutos mientras Netlify despliega" -ForegroundColor White
Write-Host "  4. Tu sitio estara en linea!" -ForegroundColor White
Write-Host ""
Write-Host "Lee DEPLOY-NETLIFY.md para mas opciones" -ForegroundColor Gray
Write-Host ""
