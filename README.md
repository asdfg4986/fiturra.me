# fiturra.me — Portafolio Personal

Portafolio personal de **Franco Iturra H.** — Ingeniería & Arquitectura de Software, Cloud Serverless, Ciberseguridad y Sistemas Linux.  
Dominio principal: `https://fiturra.me` · Subdominio relacionado: `https://horarios.fiturra.me`

---

## Arquitectura

```mermaid
flowchart LR
  Dev[GitHub Repo · main / PRs] -->|GitHub Actions| SWA[Azure Static Web Apps]
  SWA -->|HTTPS + TLS| Domain[fiturra.me]
  SWA -->|Security Headers + SPA Fallback| Static[Angular 22 Static Bundle]
  Static -->|Signals| Theme[ThemeService · Dark/Light]
  Static -->|Signals| Lang[LanguageService · ES/EN]
  Static -->|Typed Data| Data[src/app/data/portfolio.data.ts]
```

### Decisiones clave
- **Angular 22 *standalone* + Signals:** Sin librerías pesadas de estado ni i18n; bundle mínimo y cambio instantáneo de idioma (`ES / EN`) y tema (`Dark / Light`) persistidos en `localStorage`.
- **Arquitectura *Data-Driven*:** Todo el contenido (proyectos, ADRs, terminales CLI, experiencia, stack y textos) vive tipado en `src/app/data/` para facilitar actualizaciones periódicas.
- **Diseño Supabase Dual:** Tokens claros y oscuros en `src/styles.scss` + diagramas SVG adaptables al tema activo.
- **Seguridad en Edge:** `public/staticwebapp.config.json` configura `Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` y `Permissions-Policy`.

Ver detalle en [docs/adr/001-static-data-driven-architecture.md](docs/adr/001-static-data-driven-architecture.md).

---

## Cómo agregar un nuevo proyecto

1. Abre `src/app/data/portfolio.data.ts`.
2. Agrega un objeto `ProjectItem` dentro de `PROJECTS` (con `title`, `subtitle`, `summary` en `es`/`en`, `categories`, `visibility`, `stack`, y opcionalmente `terminal`, `adrs`, `diagramId` o `links`).
3. Ejecuta `npm run build` para verificar tipos y compilación.

---

## Desarrollo local

```bash
npm install
npm start        # http://localhost:4200
npm run build    # Compila a dist/web/browser
```

---

## Despliegue en Azure Static Web Apps

1. Crea un recurso **Azure Static Web Apps (Free)** vinculado a este repositorio de GitHub.
2. Configura el secret `AZURE_STATIC_WEB_APPS_API_TOKEN` en GitHub Actions (`.github/workflows/azure-static-web-apps.yml`).
3. En Azure SWA → **Custom domains**, agrega `fiturra.me` y `www.fiturra.me`, y configura el registro `TXT`/`ALIAS`/`CNAME` indicado en Namecheap para emitir el certificado TLS gratuito.
