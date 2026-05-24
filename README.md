# God Force Gym Landing Page

Landing page moderna para un gimnasio local en Nuevo Chimbote, diseñada para presentar la marca, comunicar servicios principales y convertir visitantes en contactos directos mediante llamadas a la acción orientadas a WhatsApp.

## Características

- Diseño responsive para móviles, tablets y escritorio.
- CTA directo a WhatsApp para captar prospectos rápidamente.
- Secciones de servicios con videos demostrativos.
- Presentación de planes, beneficios y propuesta comercial.
- Reseñas y elementos de confianza para mejorar conversión.
- Horarios de atención y ubicación integrada con mapa.
- Accesos a redes sociales del gimnasio.
- Optimización de performance mediante Vite, assets estáticos y construcción de producción.

## Stack técnico

- React
- TypeScript
- Vite
- Tailwind CSS
- GSAP
- Three.js

## Estructura del proyecto

```text
god-force-gym-landing/
├── public/
│   ├── videos/
│   └── *.jpg
├── src/
│   ├── components/
│   ├── hooks/
│   ├── lib/
│   ├── pages/
│   ├── sections/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## Instalación y ejecución local

Instala las dependencias:

```bash
npm install
```

Ejecuta el entorno de desarrollo:

```bash
npm run dev
```

Genera una build de producción:

```bash
npm run build
```

Previsualiza la build localmente:

```bash
npm run preview
```

## Deploy en Vercel

Si esta carpeta se sube como repositorio independiente, usa esta configuración en Vercel:

- Framework Preset: Vite
- Root Directory: dejar vacío
- Build Command: `npm run build`
- Output Directory: `dist`

## Notas sobre assets y videos

- Las imágenes públicas se encuentran en `public/`.
- Los videos usados por la landing se encuentran en `public/videos/`.
- Para mantener buen rendimiento, se recomienda comprimir videos e imágenes antes de reemplazarlos o agregar nuevos assets.
- Evita subir archivos multimedia innecesariamente pesados si el proyecto se publicará como portfolio.

## Autor

Desarrollado por [shondeveloper](https://github.com/shondeveloper).
