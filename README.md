# ESCRIBIA Científico — paquete listo para Vercel

Esta carpeta es una versión lista para publicar en Vercel. La diferencia
con el archivo original que tenías en Descargas es que **la API key de
Anthropic ya NO está escrita dentro del HTML**. Ahora vive en una
variable de entorno del servidor (`ANTHROPIC_API_KEY`) y el navegador del
estudiante llama a `/api/messages`, una función que reenvía la petición
a Anthropic sin exponer la clave.

⚠️ **Importante**: el archivo original (`escribia_articulos_cientificos.html`
en Descargas) tenía tu API key visible en el código. Si ese archivo se
compartió o se subió a algún sitio (incluido un deploy estático en
Vercel/GitHub), **esa key quedaría visible para cualquiera**. Te recomiendo:
1. Ir a https://console.anthropic.com/settings/keys
2. **Revocar/eliminar** la key antigua (la que empieza con `sk-ant-api03-ipThCBt8...`)
3. Crear una key nueva y usarla SOLO en el paso 3 de abajo (variable de entorno en Vercel), nunca pegada en el HTML.

---

## Pasos para publicar (sin necesidad de instalar nada)

### 1. Crea una cuenta en Vercel
Entra a https://vercel.com y regístrate (puedes usar tu cuenta de GitHub, GitLab o solo email).

### 2. Sube esta carpeta como proyecto nuevo
Tienes dos formas, elige la que te resulte más cómoda:

**Opción A — Arrastrar y soltar (más rápida, sin GitHub)**
1. En el dashboard de Vercel, haz clic en **"Add New..." → "Project"**.
2. Busca la opción de subir una carpeta directamente (drag & drop) o usa
   "Deploy" desde el botón de importar proyecto sin Git.
3. Arrastra esta carpeta completa: `escribia-vercel` (con `index.html`,
   la carpeta `api/` y `vercel.json`).
4. En "Framework Preset" elige **"Other"** (Vercel detecta automáticamente
   la función en `api/messages.js`).

**Opción B — Con GitHub (recomendado si quieres seguir actualizando)**
1. Crea un repositorio nuevo en GitHub y sube el contenido de esta carpeta.
2. En Vercel, "Add New..." → "Project" → "Import Git Repository" → elige ese repo.
3. Framework Preset: "Other". Deja todo lo demás por defecto.

### 3. Configura la API key como variable de entorno
Antes de hacer el primer deploy (o justo después, y luego vuelve a desplegar):
1. En el proyecto de Vercel, ve a **Settings → Environment Variables**.
2. Agrega:
   - **Name**: `ANTHROPIC_API_KEY`
   - **Value**: tu API key nueva de Anthropic (la que creaste en el paso anterior)
   - **Environment**: marca Production (y Preview/Development si quieres probar también ahí).
3. Guarda y haz **Redeploy** (Vercel → pestaña "Deployments" → ⋯ → "Redeploy")
   para que la función tome la variable.

### 4. Listo
Vercel te dará una URL tipo `https://escribia-cientifico.vercel.app`.
Compártela con tus estudiantes — funciona igual que el archivo HTML
original (mismo flujo, mismas pantallas), pero ahora la API key está
protegida en el servidor.

---

## Notas técnicas

- `index.html`: la app completa (idéntica en funcionalidad a la versión local,
  solo cambia cómo llama a la IA: ahora usa `fetch('/api/messages', ...)`
  en lugar de llamar directo a `api.anthropic.com` con la key incluida).
- `api/messages.js`: función serverless (Node.js) que recibe `{sys, usr, maxT, tools}`
  desde el navegador, arma la petición a Anthropic con la key del entorno,
  y devuelve la respuesta tal cual.
- `vercel.json`: aumenta el tiempo máximo de la función a 60s, porque
  algunas respuestas (generación de apartados, informe final) pueden
  tardar más de los 10s por defecto.
- El progreso de cada estudiante se guarda en su propio navegador
  (`localStorage`, clave `escribia_cientifico_v1`) — Vercel no almacena
  nada de los estudiantes, solo sirve los archivos y reenvía las llamadas a la IA.
