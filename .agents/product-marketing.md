# Product Marketing Context — Politicheck

**Document version:** v3  
**Last updated:** 2026-12-28  
**Estado:** v3 actualizado con evidencia real de Google Search Console (21–27 dic. 2026, n=161 clics / 7.561 impresiones).

---

## Product Overview

**One-liner (pitch en 1 frase):**  
> *Politicheck muestra cómo distintos medios cuentan la misma noticia en Argentina — lado a lado, sin decirte qué pensar.*

**What it does (2–3 frases):**  
Politicheck agrupa automáticamente las noticias de **31 medios nacionales e internacionales** sobre un mismo hecho del día y te muestra en una sola pantalla cómo titula cada lado, qué temas cubre solo un sector (*puntos ciegos*) y qué se puede verificar con fuentes públicas. Además, reúne auditorías documentales de promesas de campaña (Promesómetro 2027) y guías sobre quién es el dueño de los principales diarios y streamings del país.

**Product category:** Observatorio cívico de noticias / Comparador de cobertura mediática (el equivalente local de *Ground News* / *AllSides* adaptado a Argentina).  
**Product type:** Plataforma web editorial gratuita (sin muro de pago ni registro obligatorio).  
**Business model:** 100% gratuito, independiente y sin pauta oficial declarada ($0). *(Pendiente de definir monetización futura, si aplica.)*

---

## Target Audience

**Dos perfiles principales (hipótesis a validar con usuarios reales):**
1. **Ciudadano no partidario / curioso (primario):** adulto o joven adulto interesado en la política sin bandera fija. Lee noticias por redes o portales, siente que *"cada diario cuenta una película distinta"* y quiere formarse una opinión propia sin comerse una operación.
2. **Lector politizado / partidario que monitorea a la vereda opuesta (secundario):** ya tiene una postura formada, pero entra a Politicheck para **ver en un solo lugar cómo está titulando y encuadrando la oposición (o el oficialismo) la misma noticia**, qué temas instala el otro polo (*puntos ciegos*) y tener argumentos/fuentes para debatir sin darle vueltas a 5 portales que no consume habitualmente.

**Primary use case:**  
Entender en 2 minutos qué pasó realmente en el tema del día viendo juntos cómo lo titularon medios oficialistas, neutrales/datos y opositores — y qué ángulos está omitiendo cada lado.

**Jobs to be done (JTBD):**
- **Funcional:** Ver en un solo lugar la misma noticia contada por redacciones opuestas, sin tener que abrir 5 pestañas.
- **Emocional:** Dejar de sentir que lo manipulan o le ocultan la mitad de la historia (perfil no partidario), o anticipar cómo está encuadrando el debate el campo adversario (perfil politizado).
- **Social:** Tener contexto verificable y links concretos para opinar o debatir en una charla familiar, laboral o grupo de WhatsApp sin repetir un título a ciegas.

**Anti-persona (a quién NO intentamos convencer):**
- **El militante dogmático cerrado:** no le interesa ver ni por curiosidad cómo titula el otro lado; rechaza cualquier lectura que no confirme su postura.
- **El lector que busca opinión editorial caliente o entretenimiento viral:** Politicheck no opina ni fabrica chimentos.

---

## Problems & Pain Points

**Core problem:**  
En Argentina, ante un mismo hecho (ej. una marcha de jubilados, una medida económica o un fallo judicial), distintos medios publican titulares opuestos que parecen hablar de realidades distintas.

**Why alternatives fall short:**
- **Leer un solo portal:** te deja encerrado en el recorte editorial de ese grupo económico.
- **Redes sociales (X / Instagram / TikTok):** premian la indignación, los recortes sacados de contexto y la confirmación de sesgos.
- **Abrir 5 diarios distintos:** lleva demasiado tiempo y no te muestra qué omite cada sector ni quién financia a cada medio.

**What it costs them:** Tiempo, confusión y la sensación cínica de *"me están mintiendo todos"* → *"son todos iguales / no miro más nada"*.

**Emotional tension (hipótesis a validar):** Desconfianza hacia los medios tradicionales y hacia la política + fatiga informativa.

---

## Competitive Landscape

- **Directos (internacionales):** *Ground News*, *AllSides* — gran modelo, pero enfocados en EE. UU./Europa; no cubren el ecosistema argentino ni streamings locales ni promesas locales.
- **Secundarios:** Portales tradicionales argentinos (*Clarín, La Nación, Infobae, Página/12*) — ofrecen actualidad rápida, pero cada uno desde su propia línea editorial y propiedad corporativa.
- **Indirectos:** Hilos de X/Twitter, newsletters de opinión o no leer noticias directamente.

---

## Differentiation

- **Contraste simultáneo en tiempo real:** 31 redacciones monitoreadas desde sus feeds RSS oficiales sobre el mismo acontecimiento.
- **Auditoría tripartita de cada medio:** Sesgo + Calidad Factual + Estructura de Propiedad (quién lo paga), no solo "izquierda vs. derecha".
- **Ecosistema 100% argentino:** incluye **Puntos Ciegos del Día**, **Mapa de Medios**, **Mapa de Streamings Políticos** (Carajo, Neura, Gelatina, Olga, Luzu, Futurock, Vorterix, Bondi, etc.) y **Promesómetro 2027** con citas primarias.
- **Neutralidad visual y editorial:** sin colores partidarios en la barra de espectro ni opinión editorial propia.

---

## Objections & Risks

| Objeción / Riesgo | Respuesta de producto / copy |
| :--- | :--- |
| **"No entiendo qué hace esta página / qué es todo esto"** | Agregar una franja editorial de 1 frase arriba del fold + mostrar el contraste literal de titulares opuestos desde la primera pantalla. |
| **"Seguro tiene sesgo / quién paga Politicheck"** | Acceso visible a `/metodologia` (fórmula pública, $0 pauta oficial, links directos a los 31 RSS). |
| **"Son todos chorros / no sirve para nada"** *(hipótesis del audio)* | Mostrar hechos y citas documentales concretas (Boletín Oficial, INDEC, datos) y no caer en el tono de denuncia moral. |

---

## Brand Values *(borrador para confirmar con el fundador)*

1. **No te decimos qué pensar; te mostramos quién lo dice y cómo.**  
   *Nos cuesta:* perder clics fáciles de indignación y titulares opinados.  
   *Dónde se cumple:* `ADR-0008` (espectro neutral sin colores partidarios), `CONTEXT.md`.
2. **Cada afirmación lleva su fuente primaria.**  
   *Nos cuesta:* publicar más lento y dejar espacios marcados como *"Sin registro público verificable"*.  
   *Dónde se cumple:* estándar de 3 niveles en `/guias` y requisito de cita oficial en `/promesas`.

---

## Brand Voice

| Atributo | Significa | NO significa |
| :--- | :--- | :--- |
| **Directa y llana** | Español argentino claro que cualquiera entiende en 5 segundos. | Jerga técnica (*"clusterización"*, *"espectro tripartito"*, *"ratio de factualidad"*) en portada. |
| **Neutral pero con pulso** | Contrasta posturas opuestas de forma nítida e interesante. | Tibia, aburrida o burocrática. |
| **Documentada** | Dice *"según Boletín Oficial"* o *"sin registro verificable"*. | Acusaciones, adjetivos partidarios o especulación. |

**Palabras a usar:** *misma noticia, distintos titulares, quién es el dueño, qué omite cada lado, fuente oficial, lado a lado.*  
**Palabras a evitar en portada (mover a `/metodologia`):** *clusterización, espectro tripartito, baseline leaning, algoritmo ponderado, auditoría factual multi-redacción.*

---

## Goals

- **Meta inmediata:** que **≥ 8 de cada 10 personas que nunca vieron Politicheck** puedan explicar correctamente qué hace el sitio después de mirarlo **5 segundos**.
- **Acción clave en portada:** entrar a una Historia (`/historia/:id`) y comparar cómo titularon al menos dos polos opuestos.

---

## Learnings

| Date | Learning | Evidence | Applies to | Status |
| :--- | :--- | :--- | :--- | :--- |
| 2026-12-28 | El 85,7% de los clics orgánicos (138/161) entran por `/guias/*` y el 80,7% desde móviles (`/` tuvo 0 clics / 36 imp): la claridad de 5 segundos debe vivir también en `/guias/[slug]` y `/politico/[slug]`. | Export GSC 7 días (21–27 dic. 2026, 161 clics / 7.561 imp). | SEO, `/guias/[slug]`, `/politico/[slug]` | `active` |
| 2026-12-28 | Títulos con respuesta directa + razón social rinden mucho mejor en CTR: Gelatina logró 9,62% (107 clics, pos. 2,8) frente a 0,59% en Mapa de Medios (3.208 imp, pos. 4–6). | Export GSC 7 días (21–27 dic. 2026). | `src/data/guias.ts` (`metaTitle`/`metaDescription`) | `active` |
| 2026-12-26 | Un usuario externo con buena predisposición no entiende de un vistazo qué resuelve la portada y necesita explicación verbal. | Audio de feedback cualitativo (2026-12-25, n=1). | Portada (`/`), pitch, onboarding | `watch` |

---

## Changelog
- v3 (2026-12-28) — Incorporados aprendizajes reales de GSC (7 días, 21–27 dic. 2026: 161 clics, 85,7% vía `/guias/*`, 80,7% móvil) y estrategia de CTR + puente editorial en páginas satélite.
- v2 (2026-12-26) — Ampliado `Target Audience` para incluir al lector politizado/partidario que monitorea cómo encuadra la vereda opuesta (anti-persona acotada al militante dogmático cerrado).
- v1 (2026-12-26) — Borrador inicial auto-generado desde `CONTEXT.md`, portada en vivo y feedback de audio (2026-12-25). Pendiente de validación con ≥ 5–10 usuarios sin contexto previo.
