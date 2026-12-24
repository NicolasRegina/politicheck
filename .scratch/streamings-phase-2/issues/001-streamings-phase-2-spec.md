# Spec: Fase 2 — Expansión del Mapa de Streamings Políticos (Futurock, Vorterix, Bondi Live, La Casa Streaming + Fuente Única de Verdad)

> **Triage label:** `ready-for-agent`  
> **Feature:** `streamings-phase-2`  
> **Fecha:** 2026-12-24  
> **Dependencia:** Vertical v1 publicada en commit `99e8d28` (1 pilar + 8 monografías de streaming).

---

## Problem Statement

El *Mapa de Streamings Políticos en Argentina* (v1) cubrió 8 canales principales (*Carajo, Neura Media, Gelatina, Carnaval Stream, Blender, Olga, Luzu TV y El Destape*), pero dejó afuera señales con fuerte incidencia en la pauta pública subnacional, la historia del streaming argentino o la convergencia con productoras televisivas tradicionales:

1. **Futurock** quedó solo como cápsula en la Guía Pilar pese a ser el **2.° mayor receptor de pauta oficial bonaerense en YouTube** en enero–septiembre de 2026 (\$87,1 millones según *Chequeado*).
2. **Vorterix**, **Bondi Live** y **La Casa Streaming** (y el rol de **Urbana Play** como radio visual líder en PNT privado) aún no están documentados con el estándar probatorio de 3 niveles de Politicheck.
3. En la v1, la información resumida de cada canal está duplicada manualmente en la tabla maestra, las tarjetas de la Guía Pilar, cada monografía y el archivo de descubrimiento para LLMs, generando riesgo de inconsistencias (*Shotgun Surgery*) al sumar nuevas señales.

---

## Solution

Expandir los **Cuadernos de Investigación** en la sección de *Mapa de Streamings Políticos* pasando de **8 a 12 monografías individuales** (totalizando **26 guías publicadas** en el sitio: 13 de *Mapa de Medios* + 13 de *Mapa de Streamings Políticos*):

- Promover **Futurock** de cápsula a monografía completa.
- Incorporar 3 nuevas monografías investigadas contra fuentes primarias verificadas: **Vorterix**, **Bondi Live** y **La Casa Streaming**.
- Evaluar e incorporar a **Urbana Play** como cápsula de *Radio Visual / Streaming de Radio* dentro del Mapa Pilar si la investigación confirma peso relevante en pauta/PNT/agenda pública.
- Mantener **Cenital+ (`C+`)** como cápsula en el Mapa Pilar enlazada de ida y vuelta con la guía existente de *elDiarioAR y Cenital* (evitando duplicación SEO), completando en esa guía la mención actualizada a `C+` y los \$53,3 millones de YouTube PBA si no figura.
- Unificar los metadatos resumidos de cada canal de streaming en una **única fuente de verdad** dentro del módulo de datos del cluster, de modo que tanto la Tabla Maestra Comparativa como las tarjetas por sección y el directorio del Mapa Pilar se generen automáticamente sin duplicación manual.

---

## User Stories

1. As a **ciudadano argentino**, I want to read a dedicated ownership monograph on **Futurock**, so that I understand its legal form (S.R.L., not a cooperative), partners, community funding, and verified public ad spend in Buenos Aires Province.
2. As a **ciudadano argentino**, I want to read a dedicated ownership monograph on **Vorterix**, so that I understand its corporate structure, radio/streaming licenses, partners, and recent editorial/programming shifts through 2026.
3. As a **ciudadano argentino**, I want to read a dedicated ownership monograph on **Bondi Live**, so that I know which production company or holding controls it, who leads it, and how it is funded.
4. As a **ciudadano argentino**, I want to read a dedicated ownership monograph on **La Casa Streaming**, so that I can verify its corporate ownership, media-group ties, and public/private funding.
5. As a **lector del Mapa de Streamings**, I want the Pillar Guide to clearly distinguish between a **Canal Nativo de Streaming** and a **Radio Visual / Streaming de Radio** (such as Urbana Play, Vorterix, or Futurock), so that I understand each channel's origin and regulatory footprint.
6. As a **lector del Mapa de Streamings**, I want to see official channel logos on disk for **Futurock**, **Vorterix**, **Bondi Live**, **La Casa Streaming** (and **Urbana Play** if included as capsule), so that each section and card has clear visual identity with zero generic avatars.
7. As a **lector del Mapa de Streamings**, I want every sensitive claim across the 4 new monographs strictly separated into **Documentado**, **Reportado por prensa** (with outlet, date, and official denials/responses), and **Sin registro público verificable**, so that I can trust the neutrality and evidentiary rigor of Politicheck.
8. As a **lector interesado en verificar fuentes**, I want clickable primary source links at the footer of every new monograph and updated Pillar Guide, so that I can audit the original official records or journalistic reports myself.
9. As a **lector de la guía de elDiarioAR y Cenital**, I want to find a clean cross-reference to the **Cenital+ (`C+`)** capsule and its verified YouTube PBA funding figure without duplicate SEO pages competing for the same query.
10. As a **usuario que filtra en el índice de Cuadernos de Investigación**, I want the **Streamings políticos** filter to accurately display the updated count (12 monographs under the Pillar card) with full ADR-0008 visual consistency.
11. As a **mantenedor o agente de Politicheck**, I want the Master Comparison Table and section cards in the Pillar Guide to render from a single structured data source per channel, so that adding or updating a streaming channel only requires editing one record.
12. As a **motor de búsqueda o LLM**, I want all 4 new URLs automatically indexed in the XML sitemap and listed in the LLM discovery manifest with accurate summaries.

---

## Implementation Decisions

- **Alcance documental previo (Fase Research):** Antes de redactar las guías en código, investigar contra fuentes primarias y prensa verificada (Boletín Oficial, ENACOM, SIBOM PBA, ARCA, INPI cuando sea público, *Chequeado*, *MOM/RSF* y medios nacionales serios) los 4 canales (**Futurock**, **Vorterix**, **Bondi Live**, **La Casa Streaming**) más la verificación de **Urbana Play** como cápsula de radio visual. Guardar los dosieres citados con URLs canónicas (sin redirects temporales) en la misma carpeta de trabajo de investigación del feature.
- **Unificación de fuente de verdad (eliminación de *Shotgun Surgery*):** Introducir un registro estructurado único por canal de streaming dentro del módulo de datos de streamings (incluyendo identificador/slug opcional si tiene monografía, nombre, logo, clasificación *nativo* / *radio visual* / *generalista*, razón social/CUIT resumidos, socios resumidos, pauta pública verificable, encuadre editorial, estado operativo y texto descriptivo breve). A partir de ese registro, generar programáticamente:
  - Las filas de la **Tabla Maestra Comparativa** del Mapa Pilar.
  - Las **tarjetas por sección** dentro del Mapa Pilar.
  - Las **tarjetas del directorio** en la plantilla de detalle (manteniendo enlaces dinámicos sin hardcodear slugs).
- **No duplicación de Cenital+:** Mantener **Cenital+ (`C+`)** únicamente como cápsula dentro del Mapa Pilar, enlazada a la monografía existente de *elDiarioAR y Cenital*, añadiendo allí la referencia actualizada a `C+` y los \$53,3 millones de YouTube PBA si aún no figuran.
- **Estándar visual y neutralidad (`ADR-0008`):**
  - Cero colores partidarios, cero `rounded-xl`/`rounded-2xl`, cero `slate-*`, cero `font-mono font-bold`.
  - Mantener imágenes hero solo en el Mapa Pilar (sin `logoUrl` cuadrado en `og:image`/`twitter:image`/`Article.image` de las monografías individuales).
  - Descargar y verificar visualmente los logos oficiales reales en formato cuadrado `240×240` locales para **Vorterix**, **Bondi Live**, **La Casa Streaming** (y **Urbana Play** si se suma), reutilizando el logo real ya verificado de **Futurock**.
- **SEO / GEO:** Actualizar el manifiesto para LLMs con las 4 nuevas monografías y asegurar que el total de guías del sitemap refleje las 26 guías publicadas.

---

## Testing Decisions

- **Qué hace a un buen test:** Validar el comportamiento observable y la integridad de datos del catálogo de guías, activos gráficos locales, enlaces cruzados y generación del sitemap — sin acoplarse a detalles internos de helpers HTML.
- **Módulos y costuras (*seams*) a probar (reutilizando la costura existente del repositorio):**
  1. **Catálogo de guías y constructor de sitemap:** Extender el test de integración existente de olas de contenido para verificar:
     - Total de **26 guías publicadas** (`13` cluster `medios` + `13` cluster `streamings`).
     - Que el Mapa Pilar enlace a las **12 monografías** de streaming más la guía existente de *elDiarioAR y Cenital*.
     - Que cada una de las 13 guías de streaming tenga `>= 4` FAQs, `>= 4` `sourceLinks` con URLs `https://` válidas y que las 12 monografías tengan `logoUrl` existente en disco y `> 3 KB`.
     - Que el XML generado por el sitemap incluya las 4 nuevas rutas.
  2. **Build de producción y chequeo de estándares:** Confirmar `npm run build` con salida `0` prerenderizando `/guias` y las 26 rutas individuales, y `0` coincidencias en el chequeo de clases heredadas prohibidas por `ADR-0008`.

---

## Out of Scope

- Crear una monografía separada para **Cenital+** (se mantiene el enlace cruzado a la guía existente para evitar canibalización SEO).
- Monitoreo RSS en vivo o calificación automática de sesgo para los canales de streaming (no emiten feeds RSS equivalentes a las 31 redacciones ni poseen auditoría MBFC/AllSides).
- Cambios en las 13 guías tradicionales del *Mapa de Medios* salvo la eventual actualización puntual en la guía de *elDiarioAR y Cenital* para reflejar `C+`.
- Modificaciones en `Promesómetro 2027` o *Especial España 29-N*.

---

## Further Notes

- Se recomienda investigar los 4 canales nuevos + *Urbana Play* mediante subagentes paralelos con acceso web (reutilizando la metodología de Fase 2 de la v1) antes de escribir las monografías definitivas, y ejecutar `/code-review` antes de commitear la Fase 2.
