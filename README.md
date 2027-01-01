# Portfolio de César Alameda

Código de mi portfolio personal, en español e inglés. Es un sitio estático hecho con Next.js y publicado en GitHub Pages: <https://cesaralameda.github.io/portfoliocsaralameda/es/>

## Contenido

- **Sobre mí, trayectoria y contacto.**
- **Proyectos.** Cada uno se acompaña de una pequeña demostración interactiva.
- **Laboratorio.** Tres piezas que se ejecutan por completo en el navegador:
  - un conversor entre XLSX, XLS y CSV, que no envía el archivo a ningún servidor;
  - una simulación que convierte el texto de un correo en un borrador de pedido;
  - una simulación que convierte una frase en un flujo de automatización.

## Tecnologías

Next.js 15 (App Router, exportación estática), React 19, TypeScript, Tailwind CSS 4 y SheetJS.

## Desarrollo

Requiere Node.js 22, la versión que usa el despliegue.

```bash
npm install
```

```bash
npm run dev
```

El sitio queda disponible en <http://localhost:3000>. La raíz redirige a `/es/`; la versión inglesa está en `/en/`.

## Compilación

```bash
npm run build
```

El resultado se genera en `out/`. Si el sitio se va a publicar en una subcarpeta, como en GitHub Pages, hay que indicarla al compilar:

```bash
NEXT_PUBLIC_BASE_PATH=/portfoliocsaralameda npm run build
```

`npm start` no sirve el resultado, porque Next.js no admite ese comando con la exportación estática. Para revisarlo basta cualquier servidor de archivos; compile sin `NEXT_PUBLIC_BASE_PATH` y ejecute:

```bash
npx serve out
```

## Despliegue

Cada cambio en `master` ejecuta [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), que compila el sitio con el nombre del repositorio como ruta base y lo publica en GitHub Pages.

## Estructura

| Ruta | Contenido |
| --- | --- |
| `src/components/Portfolio.tsx` | La página completa: textos en ambos idiomas, secciones y demostraciones |
| `src/app/[locale]/page.tsx` | Rutas `/es/` y `/en/`, con sus metadatos |
| `src/app/globals.css` | Estilos |
| `public/` | Archivos estáticos, entre ellos el CV en `public/cv/` |
| `openspec/` | Propuestas y especificaciones de versiones anteriores |

Para cambiar un texto o un proyecto, edite el objeto `t` al principio de `Portfolio.tsx`, en los dos idiomas.

`content/`, `messages/` y buena parte de los módulos de `src/` proceden de la versión anterior y la página actual no los usa.
