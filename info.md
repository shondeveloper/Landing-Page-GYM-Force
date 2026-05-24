Using Node.js 20, Tailwind CSS v3.4.19, and Vite v7.2.4

Tailwind CSS has been set up with the shadcn theme

Setup complete: /mnt/agents/output/app

Components (40+):
  accordion, alert-dialog, alert, aspect-ratio, avatar, badge, breadcrumb,
  button-group, button, calendar, card, carousel, chart, checkbox, collapsible,
  command, context-menu, dialog, drawer, dropdown-menu, empty, field, form,
  hover-card, input-group, input-otp, input, item, kbd, label, menubar,
  navigation-menu, pagination, popover, progress, radio-group, resizable,
  scroll-area, select, separator, sheet, sidebar, skeleton, slider, sonner,
  spinner, switch, table, tabs, textarea, toggle-group, toggle, tooltip

Usage:
  import { Button } from '@/components/ui/button'
  import { Card, CardHeader, CardTitle } from '@/components/ui/card'

Structure:
  src/sections/        Page sections
  src/hooks/           Custom hooks
  src/types/           Type definitions
  src/App.css          Styles specific to the Webapp
  src/App.tsx          Root React component
  src/index.css        Global styles
  src/main.tsx         Entry point for rendering the Webapp
  index.html           Entry point for the Webapp
  tailwind.config.js   Configures Tailwind's theme, plugins, etc.
  vite.config.ts       Main build and dev server settings for Vite
  postcss.config.js    Config file for CSS post-processing tools

---

# Plan de actualización landing God Force Gym

## Objetivo

Preparar cambios controlados en la landing para corregir links sociales, reemplazar “Nuestros Coaches” por un carrusel dinámico de reseñas, mejorar el diseño del horario, limpiar datos de contacto y actualizar el footer.

## Alcance por sección

### Links debajo de “Empieza hoy”

- Instagram: corregir icono y usar <https://www.instagram.com/caritoalejos/>.
- Facebook: mantener link actual y corregir icono.
- Tercer link: eliminar el link actual de la web misma y reemplazarlo por TikTok con icono y link <https://www.tiktok.com/@god.force.gym>.
- WhatsApp: mantener link actual, corregir icono y actualizar mensaje por defecto para un futuro cliente que quiere información.
  - Mensaje sugerido: `Hola, quisiera más información sobre los planes, horarios e inscripción en God Force Gym.`
- Google Maps: eliminar botón en esta zona porque la ubicación ya está al final de la web.

### Sección “Nuestros Coaches”

- Reemplazar por carrusel dinámico de “Reseñas”.
- Usar como referencia las imágenes adjuntas del usuario.
- Reseñas base:
  - Lilian Rebeca Barrios Aguiar: `Excelente atención, 100% recomendado, Con una excelente entrenadora.`
  - Llorela Vásquez Julian: `100% recomendado, muy buena la enseñanza, la instructora bien capacitada, lo mejor 💪👌...`
  - Tania Alba: `Super recomendado`
- Aumentar atractivo y credibilidad con cards, estrellas, fechas relativas y microcopy de confianza.

### Horario

- Mejorar detalles UI en base a las imágenes adjuntas.
- Horarios visibles:
  - Lunes a viernes: `6:30 a.m.–1:00 p.m.` y `3:00 p.m.–10:00 p.m.`
  - Sábado: `7:00 a.m.–1:00 p.m.` y `3:00 p.m.–10:00 p.m.`
  - Domingo: `Cerrado`
- Mantenerlo como HTML responsive, no como imagen.

### Final de la web / Contacto

- Corregir links finales para que sean consistentes con los links sociales superiores.
- Eliminar correo visible porque el negocio no cuenta con correo.
- Mantener la ubicación al final de la web.

### Footer

- Cambiar año a `2026`.
- Agregar texto `Diseñado por shondeveloper`.
- Enlazar `shondeveloper` a <https://github.com/shondeveloper>.
- Usar `target="_blank"` y `rel="noopener noreferrer"` para enlaces externos.

## Archivos probables a revisar

- [`app/src/pages/Home.tsx`](src/pages/Home.tsx)
- [`app/src/sections/Hero.tsx`](src/sections/Hero.tsx)
- [`app/src/sections/Coaches.tsx`](src/sections/Coaches.tsx)
- [`app/src/sections/Contacto.tsx`](src/sections/Contacto.tsx)
- [`app/src/sections/Navigation.tsx`](src/sections/Navigation.tsx)
- [`app/src/components/ui/carousel.tsx`](src/components/ui/carousel.tsx)
- [`app/src/App.css`](src/App.css)
- [`app/src/index.css`](src/index.css)
- [`app/package.json`](package.json)

## Criterios técnicos

- Mantener cambios pequeños, reversibles y fáciles de revisar.
- No borrar archivos.
- No tocar secretos ni archivos sensibles.
- Reutilizar componentes existentes cuando sea posible.
- Si existen links duplicados, considerar una fuente de datos compartida para evitar inconsistencias.
- Validar accesibilidad básica: contraste, labels/aria-labels y estados hover/focus.
- Diseño mobile-first.

## Validación

- Revisar responsive móvil, tablet y desktop.
- Confirmar links externos: Instagram, Facebook, TikTok, WhatsApp y GitHub.
- Confirmar mensaje precargado de WhatsApp URL-encoded.
- Confirmar eliminación del correo visible.
- Confirmar eliminación del botón de Google Maps bajo “Empieza hoy”.
- Ejecutar build/lint según scripts disponibles en [`app/package.json`](package.json).

## Riesgos

- La librería de iconos debe verificarse antes de cambiar iconos.
- Cambiar nombre de archivos puede requerir actualizar imports; preferir cambios mínimos.
- El carrusel debe seguir siendo usable sin depender únicamente de autoplay.
- La estética del horario debe mejorar sin sacrificar legibilidad.

## Notas de implementación

- Este documento solo registra el plan aprobado; no implementa cambios en código de producción.
- Antes de modificar la landing, revisar los archivos probables indicados y confirmar la librería real de iconos en uso.
- Si se detectan datos sociales repetidos en varias secciones, priorizar una solución pequeña y centralizada para reducir inconsistencias sin introducir refactors innecesarios.
