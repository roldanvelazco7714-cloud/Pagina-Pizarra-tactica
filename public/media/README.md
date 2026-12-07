# Activos multimedia de la sección Demo (`#demo`)

Coloca aquí los archivos reales cuando los tengas listos (respetando exactamente estos nombres):

## 1. Videos demostrativos y pósters
- `demo-principal.mp4` (video 20–30 s mostrando vista 2D/3D, animaciones e invertir campo)
- `demo-principal-poster.webp` (imagen de portada del video principal, ideal 1280×720)
- `demo-ia-voz.mp4` (video corto del Asistente Metodológico IA + dictado por voz)
- `demo-ia-voz-poster.webp` (imagen de portada del video de IA + voz, ideal 1280×720)
- `demo-plantel-pf.mp4` (video ~25 s de Sistemas, Planteles, fichas individuales y Preparador Físico)
- `demo-plantel-pf-poster.webp` (imagen de portada del video de Planteles y PF, ideal 1280×720)

## 2. Capturas de la galería interactiva (recomendado 1200×750 en WebP)
- `captura-2d-animacion.webp`
- `captura-vista-3d.webp`
- `captura-asistente-ia.webp`
- `captura-ficha-pdf.webp`

## Cómo activarlos en la web
1. Copia los archivos a esta carpeta (`public/media/`).
2. En `src/config/site.ts`, cambia:
   - `hasDemoVideos: true` (cuando cargues los `.mp4` y posters `.webp`).
   - `hasDemoCaptures: true` (cuando cargues las 4 capturas `.webp`).

> Mientras las banderas sigan en `false`, la landing muestra estados de respaldo limpios sin errores 404 en Lighthouse.
