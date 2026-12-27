# ADR 001 — Arquitectura Estática Data-Driven en Angular 22 + Azure Static Web Apps

- **Estado:** Aceptado
- **Fecha:** 2026-12-27
- **Contexto:** Se requiere un portafolio personal en `fiturra.me` que sea rápido, bilingüe (ES/EN con cambio instantáneo), con modo claro/oscuro, seguro por defecto, de costo operativo \$0/mes y fácil de actualizar a medida que se completen nuevos proyectos personales, CLI universitarios y entregas de práctica profesional.

## Decisión

1. **SPA estática en Angular 22 (standalone + Signals):** Se evita levantar un backend o CMS externo, manteniendo el despliegue 100% estático.
2. **Separación estricta de datos (`src/app/data/`):** Proyectos, experiencia, pilares, ADRs y traducciones viven en arreglos y diccionarios TypeScript fuertemente tipados, permitiendo agregar nuevos proyectos sin modificar plantillas ni lógica de componentes.
3. **i18n y Tema en cliente con Signals:** Se prioriza un cambio instantáneo sin recarga ni múltiples builds (`@angular/localize`) mediante `LanguageService` y `ThemeService` respaldados por `localStorage`.
4. **Azure Static Web Apps (Tier Free):** Provee HTTPS automático para dominio personalizado, entornos de preview por Pull Request, soporte nativo de fallback SPA y cabeceras HTTP de seguridad en `public/staticwebapp.config.json`.

## Consecuencias

- **Positivas:** Costo \$0/mes, mantenimiento casi nulo, verificación de tipos en compilación para traducciones y proyectos, y despliegues reproducibles vía GitHub Actions.
- **Trade-offs:** El SEO de contenido dinámico depende del HTML base + metadatos estáticos (suficiente para un portafolio personal; escalable a prerendering/SSG de Angular si en el futuro se agrega un blog).
