# Tecnofeudalismo — experiencia scrollytelling

## Iniciar
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # versión de producción en /dist

## Estructura
- `src/content/acts.ts`  contenido (editable sin tocar lógica). Fuente: PPTX, Apunte y Notas.
- `src/content/scenes.ts` registro de capítulos (navegación).
- `src/scenes/`  una escena/acto por componente.
- `src/hooks/useScene.ts`  contexto GSAP + respeto de `prefers-reduced-motion`.
- `src/components/Placeholder.tsx`  espacios de imagen rotulados.

## Imágenes
Las imágenes locales están en `public/images/`; sus fuentes, autorías y licencias están documentadas en `IMAGE_CREDITS.md`. Los paneles usan `object-fit: cover` y carga diferida. Los logotipos vectoriales de Simple Icons están bajo CC0; las marcas siguen perteneciendo a sus titulares.

## Estado
Implementados: Apertura, Actos I a VIII y cierre con bibliografía. Las imágenes históricas y documentales pendientes están identificadas con placeholders y créditos para reemplazarlas en los componentes de escena.
