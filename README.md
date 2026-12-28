# Portfolio de César Alameda — rediseño

Next.js + TypeScript + Tailwind CSS 4, export estático compatible con GitHub Pages.
Rutas: `/es/` y `/en/` (la raíz redirige a `/es/`).

## Ejecutar
```bash
npm install
npm run dev
```

## Build de producción (GitHub Pages)
```bash
npm run build          # genera out/
# Si se publica bajo un subpath (usuario.github.io/repo):
NEXT_PUBLIC_BASE_PATH=/portfoliocsaralameda npm run build
```
El workflow `.github/workflows/deploy.yml` publica `out/` en GitHub Pages al hacer push a `main` (no ejecutado en esta entrega).

## Notas
- Código y recursos originales; estructura inspirada en una referencia visual, sin copiar textos, imágenes ni assets de terceros.
- Datos reales del portfolio anterior: proyectos, trayectoria, enlaces y stack. Sin métricas inventadas.
- No incluye el CV en PDF ni la foto de perfil del repo anterior (no se copiaron archivos del clon); añade `public/cv-es.pdf` / foto si los quieres enlazar.
