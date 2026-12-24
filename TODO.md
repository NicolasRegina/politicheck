# 📋 POLITICHECK — Plan de Acción & Hoja de Ruta

> **Observatorio de Cobertura Periodística & Auditoría Electoral (Argentina)**  
> Plataforma cívica e informativa de alto tráfico que compara el sesgo y encuadre mediático de 31 redacciones en simultáneo y audita las promesas de campaña de los candidatos camino a las elecciones legislativas 2025 y presidenciales 2027.

---

## 🎯 Estado Actual del Proyecto

* **31 Medios Monitoreados:** 19 nacionales (Clarín, La Nación, Infobae, TN, Página 12, Ámbito, Perfil, La Derecha Diario, elDiarioAR, Crónica, BAE, etc.) y 12 internacionales (El País, BBC Mundo, France 24, The Guardian, Expansión, Le Monde, Nikkei Asia, etc.).
* **Gran Apertura de Tapa:** Clustering por IA (Gemini 2.5) con contraste simultáneo de hasta 8 redacciones cruzadas sobre el hecho central del día.
* **Espectro de Sesgo Interactivo:** Distribución porcentual fáctica (`🟣 Oficialismo` / `🟢 Centro - Datos` / `🟠 Oposición`) con filtros de redacciones y paginación ágil de 4 tarjetas para evitar fatiga de scroll.
* **La Mirada Exterior Dinámica:** Extracción y clusterización en tiempo real de lo que publica la prensa mundial sobre Argentina (economía, política exterior, Malvinas, reformas).
* **Navegación Unificada:** Cabecera editorial limpia con buscador en tiempo real, selector de vistas y sin desbordamientos de scroll.

---

## 🚀 Plan de Acción Priorizado

### ✅ Tarea 1: Automatización 24/7 en Vercel (Cron Job) — [COMPLETADA]
- [x] Configuración de Vercel Cron Jobs en `vercel.json` (`schedule: "0 * * * *"` — cada 1 hora, 24 veces al día).
- [x] Integración de cabeceras de autorización de Vercel Cron (`x-vercel-cron`, `Authorization: Bearer <CRON_SECRET>`) en `/api/rss/sync`.
- [x] Sincronización automática de feeds nacionales, internacionales y re-clustering de historias.

---

### ✅ Tarea 2: Ampliación del Monitor de Promesas 2027 — [COMPLETADA]
- [x] **Incorporar nuevas figuras y promesas verificables:**
  - *Victoria Villarruel* (Defensa, Malvinas y recomposición salarial militar).
  - *Patricia Bullrich* (Seguridad Interior, protocolo antipiquetes y Plan Bandera en Rosario).
  - *Jorge Macri* (Orden del espacio público e infraestructura del Ferrocarril Sarmiento).
  - *Juan Schiaretti* (Federalismo, producción del interior y coparticipación de combustibles).
  - *Horacio Rodríguez Larreta* (Consenso institucional y reforma de 190 días de clase).
  - *Leandro Santoro* (Alquileres accesibles e incentivos a la vivienda permanente).
  - *Javier Milei / Axel Kicillof / Mauricio Macri* (Compromisos troncales ampliados a 16 promesas totales).
- [x] **Fotografías y ficha editorial:** Retratos oficiales en alta calidad de todos los dirigentes y enlaces directos al Boletín Oficial, INDEC, DGCyE y proyectos legislativos.
- [x] **Fichas individuales compartibles:** Nuevas rutas `/promesa/[id]` con meta-tags OpenGraph para viralización, termómetro de cumplimiento interactivo, prueba documental oficial y compromisos relacionados del dirigente.
- [x] **Filtros dinámicos en tiempo real:** Selector automático de dirigentes con conteo de promesas auditadas y paleta de color partidario.

---

### ✅ Tarea 3: Botones y Fichas Virales para Redes Sociales (X / WhatsApp / Telegram) — [COMPLETADA]
- [x] **Botones de Compartir con 1 Clic:**
  - Botones rápidos directos para **WhatsApp**, **X (Twitter)**, **Telegram** y copiar enlace en cada tarjeta de historia (`StoryCard`), tarjeta de promesa (`PromiseCard`), y páginas individuales (`/historia/[id]` y `/promesa/[id]`).
  - Modal nativo interactivo `ShareModal.astro` con vista previa del copy, atajos directos y compatibilidad con Web Share API para celulares.
- [x] **Copy persuasivo prediseñado:**
  - *"Mirá cómo Clarín, La Nación, Página 12 y TN cubrieron esta misma noticia en simultáneo: [...] Comparativa sin sesgo en Politicheck 👉 https://politicheck.com.ar/historia/..."*
  - *"🗳️ ¿Cumplió [Dirigente]? [...] — Veredicto: [Estado]. Votá en vivo y mirá la auditoría ciudadana en Politicheck 👉 https://politicheck.com.ar/promesa/..."*
- [x] **OpenGraph y Twitter Cards dinámicos:**
  - Meta tags específicos en `/historia/[id]` detallando la distribución porcentual fáctica del espectro editorial (`🟣 Oficialismo | 🟢 Centro | 🟠 Oposición`) y los medios contrastados.
  - Meta tags en `/promesa/[id]` con prueba documental del Boletín Oficial e invitación a la votación ciudadana.
  - Integración de identificadores oficiales `@politicheck_ar`.

---

### ✅ Tarea 4: Detección y Banner de "Alerta / Último Momento" (Breaking News) — [COMPLETADA]
- [x] **Algoritmo de Breaking News (`src/services/breaking.ts`):**
  - Detección de coincidencia temática urgente cuando 3 o más diarios publiquen sobre un mismo hecho en simultáneo o ventana reciente (score ponderado de términos urgentes, volumen de redacciones y статус de apertura).
- [x] **Cinta visual de alerta en cabecera (`BreakingBanner.astro`):**
  - Banner dinámico pulsante en la parte superior con badge `🚨 ÚLTIMO MOMENTO`, mención de redacciones involucradas, enlace directo al contraste en vivo y botón de descarte por sesión (`sessionStorage`).
- [x] **Auto-actualización reactiva en tiempo real:**
  - Endpoint `/api/news/latest` con detección de breaking news y cliente web que actualiza dinámicamente el banner cada 60s sin recargar la página.

---

### ✅ Tarea 5: Página Institucional de Metodología y Transparencia (`/metodologia`) — [COMPLETADA]
- [x] **Creación de `src/pages/metodologia.astro`:**
  - Nueva ruta institucional completa accesible desde la cabecera y pie de página en todo el sitio.
  - **Manifiesto de Independencia Cívica:** Ausencia estricta de pauta oficial ($0), apego al Art. 10 de la Ley 11.723 de Propiedad Intelectual y neutralidad algorítmica.
  - **Fórmula Matemática del Espectro Editorial:** Desglose formal de la ecuación de distribución $P_k$ con normalización base 100, factor de prominencia editorial $\alpha_i$ (1.5 portada, 1.2 sección, 1.0 cable) y vector de encuadre $w_{i,k}$.
  - **Catálogo Interactivo de los 31 Medios Monitoreados:** Buscador en vivo y filtros por categoría (Nacionales vs Mirada Exterior) detallando los 15 medios nacionales y 16 internacionales con perfil editorial, sesgo de referencia y enlaces directos a sus feeds RSS oficiales públicos.
  - **Metodología del Monitor de Promesas 2027:** Escala cuádruple PolitiFact (Cumplida, En progreso, En pausa, Incumplida) con exigencia inviolable de prueba documental primaria (Boletín Oficial, INDEC, BCRA).
  - **Protocolo Cívico Anti-Fraude en el Voto:** Firma criptográfica SHA-256 HMAC unidireccional de IP + UserAgent con unicidad idempotente, garantizando 1 voto por ciudadano sin recopilar datos personales.

---

### ✅ Tarea 6: Optimización de Rendimiento y Experiencia PWA — [COMPLETADA]
- [x] **Service Worker y Caché Offline (`public/sw.js`):**
  - Versión de caché `politicheck-v1.0` con pre-cacheado de shell básica (`/`, `/metodologia`, `/terminos`, `/manifest.json`, `/favicon.svg`).
  - Estrategia *Network-First* con fallback offline para documentos HTML y *Stale-While-Revalidate* para assets estáticos (fuentes, imágenes, CSS, JS).
  - Banner reactivo en tiempo real que notifica al usuario cuando se encuentra en "Modo Sin Conexión".
- [x] **Web App Manifest (`public/manifest.json`):**
  - Configuración PWA completa (`standalone`, `portrait-primary`, colores institucionales `#090D16`, categorías de noticias y educación).
  - Shortcuts de acceso rápido a "Gran Apertura de Tapa", "Monitor de Promesas" y "Metodología y Fuentes".
- [x] **Componente `PwaBanner.astro` e Instalación de App:**
  - Captura del evento `beforeinstallprompt` para mostrar banner no intrusivo de instalación en teléfonos y computadoras.
  - Soporte de suscripción voluntaria al **Resumen Matutino (8:00 AM)** en el pie de página con integración nativa a la Web Notification API.

---

### ✅ Tarea 7: Automatización y Sindicación de Noticias a X / Twitter (@politicheck_ok) — [COMPLETADA]
- [x] **Bot Oficial para X API v2 (`src/services/twitter.ts`):**
  - Formato viral de alta tracción para 280 caracteres con apertura de portada, distribución de espectro (`🟣 % | 🟢 % | 🟠 %`), medios contrastados y enlace directo a la historia.
  - Priorización inteligente de alertas de último momento (*breaking news*) sobre historias regulares.
  - Sistema de deduplicación y anti-spam (`src/data/last_tweeted.json`) para nunca repetir un titular ya publicado.
- [x] **Integración con el Cron de Sincronización (`/api/rss/sync`):**
  - Publicación automatizada periódica coordinada con Vercel Cron.
- [x] **Endpoint de Control y Previsualización (`/api/social/tweet-latest`):**
  - Parámetro `?preview=true` para auditar el copy generado antes de tuitear.
  - Modo simulación en caso de que falten credenciales de entorno.

---

### ✅ Tarea 8: Modo Administrador / Superadmin & Centro de Control Editorial (Supabase RBAC) — [COMPLETADA]
- [x] **Arquitectura de Autenticación y Roles con Supabase (`profiles` + RLS):**
  - Tabla de perfiles (`profiles`) vinculada a `auth.users` con roles: `'superadmin'`, `'admin'`, `'moderator'`, `'user'`.
  - Migración SQL `supabase/migrations/20260928_admin_roles_and_banners.sql` con RLS, triggers y auto-asignación configurable de `'superadmin'`.
  - **Permisos del Superadmin:**
    - Panel de gestión de usuarios en `/admin`: auditar nómina, asignar roles (`admin`, `moderator`, `user`) y protección permanente de inmutabilidad para el superadmin institucional.
    - Eliminación, edición y control forzado de banners y contenidos.
    - Acceso a métricas de salud de los 31 medios monitoreados y consola de sincronización forzada.
  - **Permisos del Administrador (Admin):**
    - Gestión de banners de patrocinio cívico (activar/pausar, compresión WebP, URL de destino).
    - Centro de Sindicación RRSS (previsualizar tarjetas X, editor de copy en vivo, 1-Click Copy al portapapeles y publicación directa).
    - Disparo de sincronización forzada de los 31 feeds RSS y re-clustering de Gemini.
    - *Restricción de seguridad inviolable:* Un admin NO puede visualizar ni modificar la pestaña de Gobernanza ni alterar roles de otros usuarios.
- [x] **Ruta Protegida `/admin` con UI Moderna:**
  - Login formal en `/admin/login` con Supabase Auth (email y contraseña), validación de RBAC en servidor y almacenamiento seguro de token.
  - Dashboard editorial `/admin` modular con 4 pestañas: Salud & Sync, Gestor de Banners Cívicos, Sindicación RRSS y Gobernanza & Roles.
  - Enlace discreto de acceso en el pie de página institucional (`Footer.astro`).
- [x] **Gestor de Banners Publicitarios / Patrocinios Cívicos:**
  - Switch de activación inmediata (Activo / En pausa).
  - Selector de imagen con **compresión automática a WebP en el navegador** (`src/utils/imageCompressor.ts`) vía Canvas API, reduciendo el peso de archivos hasta un 85% para proteger la cuota gratuita de 500 MB de Supabase Storage.
  - Soporte para pegado de URL de imagen externa y previsualización en vivo.
  - Componente `<AdBanner />` integrado en la portada (`index.astro`) entre la Gran Apertura y el Bento Grid secundario; se oculta sin dejar espacios vacíos si no hay banner activo.
- [x] **Centro de Redacción y Copiado RRSS para X / Redes:**
  - Selector lateral de historias del día clusterizadas con desglose fáctico (`🟣 % | 🟢 % | 🟠 %`).
  - Generador automático de copy persuasivo de 280 caracteres con contador en tiempo real y alerta de desbordamiento.
  - Botón de **Copiado al Portapapeles con 1 Clic** con confirmación visual interactiva (ideal para publicar en X sin costo de API).
  - Botón de **Publicar Directo en X** (vía `/api/social/tweet-latest`) con soporte para textos personalizados (`customText`).
- [x] **Consola de Sincronización Forzada:**
  - Disparador manual para administradores que saltea cooldowns, re-raspa los 31 feeds y fuerza el re-clustering de Gemini 2.5 con logs en vivo y métricas de tiempo.

---

### ✅ Tarea 9: Gran Apertura Dinámica por Sección, Orden Cronológico y Timestamps Transparentes — [COMPLETADA]
- [x] **Generación Multi-Historia en Clustering de Gemini (`clustering.ts`):**
  - Prompt actualizado exigiendo de 4 a 6 historias independientes cubriendo las secciones troncales (Política, Economía, Sociedad, Justicia, Internacional).
  - Algoritmo de rescate para complementar con rule-based en caso de que Gemini devuelva menos de 3 clusters.
- [x] **Ordenamiento Cronológico Universal de Noticias (`sync.ts` y `parser.ts`):**
  - Incorporación de `timestamp` epoch en cada artículo.
  - Ordenamiento estricto descendente de los artículos: la pestaña "Minuto a Minuto" ahora mezcla dinámicamente Clarín, Infobae, La Nación, TN, Página 12, Ámbito, El Cronista, Crónica y Perfil por orden de publicación en vivo, eliminando el monopolio de un solo medio.
  - Ampliación de la vista completa de Minuto a Minuto a 60 notas en vivo (en vez de 20).
- [x] **Apertura de Tapa Reactiva a Filtros de Categoría (`index.astro`):**
  - Encabezados dinámicos que informan la sección filtrada (`Cobertura en Sección: POLÍTICA (X historias)`).
  - Desplazamiento suave directo a las historias que coinciden con la sección seleccionada.
- [x] **Transparencia de Horarios, Fallback de Auto-Sync y Botón EN VIVO:**
  - `Header.astro` lee dinámicamente la marca de sincronización en la nube desde Supabase (`getLastSyncTimestampAsync()`).
  - Cápsula interactiva `🟢 EN VIVO` en el encabezado con feedback y disparador manual de sincronización para lectores.
  - **Auto-Sync Fallback bajo demanda**: si los feeds tienen más de 15 minutos, tanto el servidor en SSR como el navegador en segundo plano disparan la sincronización de feeds y el clúster de IA.
  - **Auto-refresco reactivo sin F5**: polling cada 45 segundos que recarga la portada si el usuario está arriba, o muestra una pastilla no intrusiva si está scrolleado abajo.

---

### ✅ Tarea 11: Identidad Visual Oficial y Optimización de Activos — [COMPLETADA]
- [x] **Isotipo Vectorial Oficial (`twitter_profile_logo`):**
  - Vectorización matemática 1:1 en `public/favicon.svg` y `public/images/logo.svg` (círculo azul oscuro `#0B111A`, anillo marfil `#F4F2EB`, letra P arquitectónica blanca y tilde celeste argentino `#6BA4D9`).
  - Creación del componente reutilizable `src/components/BrandLogo.astro`.
  - Reemplazo de todos los marcadores simulados (`<div ...>P</div>`) en el popup de instalación PWA (`PwaBanner.astro`) y en el pie de página (`Footer.astro`).
- [x] **Iconografía PWA Nativa:**
  - Generación de `public/images/icon-192.png` y `public/images/icon-512.png` vinculados a `manifest.json` y cacheados en `sw.js`.
- [x] **Estandarización de Imágenes de Dirigentes:**
  - Redimensión y recorte de `mauricio-macri.jpg` de 844x1245px (806 KB) a 250x369px (17.8 KB), igualando la escala de Milei, Kicillof, Massa y Villarruel.
- [x] **Auditoría Integral de Calidad (`code-tester`):**
  - Corrección de 39 errores de TypeScript/Astro hasta alcanzar **0 errores y 0 advertencias** en los 44 archivos.
  - Instalación de `@types/node` en devDependencies.
  - Persistencia de historias internacionales en Supabase Postgres.

---

### ✅ Tarea 12: Mobile UX Compactness & Motor Viral de Placas Gráficas — [COMPLETADA]
- [x] **Densificación Móvil en `StoryCard.astro`:**
  - Reducción de padding de contenedor a `p-4 sm:p-6 md:p-8` en móviles para optimizar espacio vertical.
  - Altura máxima de imágenes secundarias fijada en `160px` (`max-h-[160px] aspect-video object-cover`) con carga perezosa (`loading="lazy"`).
  - Selector segmentado móvil tipo acordeón/tabs (`[📑 Síntesis y Espectro]` vs `[⚖️ Redacciones (N)]`) para evitar fatiga de scroll en pantallas `< lg`, manteniendo cuadrícula unificada en escritorio (`lg:!block`).
- [x] **Micro-Copy Explicativo de Encuadre en `SpectrumBar.astro`:**
  - Micro-copy técnico neutral debajo de la barra de porcentajes: *"Distribución calculada sobre el encuadre editorial de las notas publicadas en las últimas 24 horas."*.
  - Optimización de estados de foco (`focus:ring-1`) y envoltura flexible para pantallas de 320px sin desbordamiento.
- [x] **Decluttering Superior en `Header.astro`:**
  - Unificación de indicadores financieros (Dólar Blue, Oficial, MEP, CCL, Riesgo País, IPC) y estado de sincronización en una sola fila compacta con scroll horizontal (`h-7 sm:h-8`, `overflow-x-auto no-scrollbar whitespace-nowrap`).
  - Reducción del alto a 28px en móviles y 32px en escritorio para otorgar foco inmediato al titular de portada.
- [x] **Generador de Placas Gráficas 1080x1080 y Exportación en 1 Clic (`ShareModal.astro`):**
  - Motor Canvas 2D nativo en cliente (sin librerías pesadas) que genera placa cuadrada en alta definición (1080x1080px): fondo `#0A0E17`, isotipo vectorial oficial de Politicheck, titular contrastado, barra gráfica del espectro y marca de agua institucional.
  - Botón primario de copiado directo de imagen al portapapeles (`ClipboardItem({'image/png': blob})`) con descarga automática de respaldo en navegadores móviles restrictivos.

---

### ✅ Tarea 13: Algoritmo de Prioridad Editorial para la Gran Apertura de Tapa — [COMPLETADA]
- [x] **Diagnóstico y Corrección de Parsing de Fechas en Clústeres:**
  - Corrección del bug donde cadenas de texto de presentación (ej. `"2/10"`) eran evaluadas por `new Date()` como 10 de febrero de 2001 (`981774000000 ms`), provocando que historias viejas superaran a noticias frescas con timestamps relativos (`"Hace 5 min"` -> `NaN`).
  - Incorporación de campo `timestamp: number` numérico exacto en milisegundos en `StoryCluster` y metadatos de Supabase.
- [x] **Motor de Scoring Editorial Multiredacción (`computeClusterEditorialScore`):**
  - Prioridad absoluta para hechos cubiertos en simultáneo por múltiples medios en las últimas 24 horas: `Score = (redacciones_distintas * 60) + puntaje_frescura`.
  - Bonificación de frescura (+300 pts si < 6h, +200 pts si < 12h) y penalización progresiva para notas viejas (> 24h: -150 pts/día).
  - La historia con mayor consenso editorial del ciclo actual (ej. 8 redacciones en simultáneo) asume de forma garantizada el rol de *Gran Apertura de Tapa*.
- [x] **Auto-Clustering Fallback en SSR y Sincronización Ininterrumpida:**
  - Si los clústeres en la nube superan las 12 horas de antigüedad pero existen artículos RSS del día, SSR ejecuta automáticamente la clusterización con Gemini para regenerar la portada sin esperar un cron externo.
  - Corrección del parámetro de consulta de clústeres recientes en `/api/rss/sync` (`{ maxAgeMinutes: 60 }`), eliminando la confusión entre minutos y días en la comprobación de frescura.

---

### ✅ Tarea 14: Optimización Extrema de Performance Móvil (Core Web Vitals — FCP, LCP y TTFB) — [COMPLETADA]
- [x] **Eliminación del Bloqueo de Renderizado por Tipografías Google Fonts:**
  - Carga asíncrona no bloqueante de Google Fonts (`preload` + cambio dinámico a `stylesheet` y fallback `noscript`).
  - Depuración de pesos y variantes redundantes (reducción del CSS de fuentes de 26.5 KB a 6.5 KB).
  - El navegador pinta el texto de inmediato con fuentes del sistema, abatiendo el FCP a 3.4s y Speed Index a 3.4s (score 90%).
- [x] **Proxy Global de Optimización de Imágenes WebP (`src/utils/image.ts`):**
  - Transcodificación automática de imágenes remotas pesadas (Clarín, Infobae, La Nación de hasta 3.8 MB y 3879px) a formato moderno WebP comprimido (reducción de tamaño de ~90-98%, pesando entre 15 KB y 35 KB).
  - Preconexión HTTP/2 anticipada a `https://wsrv.nl` en el `<head>` para eliminar la latencia de DNS y TLS.
  - Preload prioritario de la imagen de portada ya optimizada en WebP con fallback de reintento automático si falla el proxy.
  - Dimensiones explícitas de ancho y alto en todas las etiquetas de imágenes (CLS: 0).
- [x] **Paralelización de Consultas SSR y Caché de Borde Vercel:**
  - Todas las consultas iniciales a la base de datos se ejecutan concurrentemente con `Promise.all`.
  - Pasaje directo de clústeres y timestamp a `<Header />` a través de props, eliminando consultas duplicadas.
  - Caché de borde en Vercel Edge (`s-maxage=120, stale-while-revalidate=600`) para entregas instantáneas (<100ms TTFB).
- [x] **Caché en Memoria para Cotizaciones y Clima (`src/services/finance.ts`):**
  - Implementación de TTL de 15 minutos en memoria para cotizaciones del dólar, riesgo país, inflación y clima de Buenos Aires con timeouts estrictos (2-3s).



---

### ✅ Tarea 15: Integración de Metodología Ground News (Sesgo, Propiedad y Factualidad) — [COMPLETADA]
- [x] **Evolución del Esquema de Dominio (`src/types/index.ts`):**
  - Tipado de Ideología (`Ideology`): escala de 5 puntos (`izquierda`, `centro_izquierda`, `centro`, `centro_derecha`, `derecha`).
  - Calificación de Factualidad (`FactualityRating`): `muy_alta`, `alta`, `mixta` basada en rigor documental y políticas de rectificación.
  - Estructura Corporativa (`OutletOwnership` y `FundingType`): `privado_corporativo`, `sindical_partidario`, `publico_estatal`, `independiente_suscripcion`.
  - Preservación estricta de compatibilidad de `baselineLeaning` (`oficialismo`, `centro_datos`, `oposicion`) sin regresiones en clusterización o barras de espectro.
- [x] **Enriquecimiento del Registro de 31 Medios (`src/utils/outlets.ts`):**
  - Mapeo fáctico exhaustivo de los 15 medios nacionales (Clarín, La Nación, Infobae, TN, Página 12, Ámbito, El Cronista, Perfil, elDiarioAR, Crónica, BAE, La Izquierda Diario, Cenital, El Economista, La Derecha Diario) y los 16 internacionales (Financial Times, El País, CNN, BBC Mundo, France 24, Le Monde, Le Figaro, El Mundo, La Vanguardia, Expansión, The Guardian, NY Times, DW, Nikkei Asia, Japan Times, Xinhua).
  - Fuentes de auditoría externa citadas explícitamente: AllSides, Media Bias/Fact Check (MBFC) y Media Ownership Monitor (MOM / Reporteros Sin Fronteras).
- [x] **Refactorización de la Página de Metodología (`src/pages/metodologia.astro`):**
  - Eliminación de 435 líneas de catálogo duplicado; importación directa de `OUTLETS_REGISTRY` (`DRY`).
  - Nueva tarjeta visual de medios con badges de ideología y factualidad, bloque de estructura corporativa (grupo y tipo de propiedad), perfil editorial, cita de auditoría independiente y enlaces directos al feed RSS y web.
  - Barra de herramientas con filtros combinados en tiempo real (categoría: nacional/internacional, factualidad: muy alta/alta/mixta, ideología: 5 polos) y búsqueda dinámica de texto completo.

---

### ✅ Tarea 16: Flujo Adaptativo Móvil de Recomendación e Instalación PWA — [COMPLETADA]
- [x] **Detección Inteligente por Plataforma (Android vs. iOS):**
  - Android / Chromium: integración con `beforeinstallprompt` para disparar el diálogo nativo del sistema operativo en 1 solo clic.
  - iOS / Safari: detección de WebKit y despliegue de una guía visual interactiva con los 2 pasos exactos (Compartir ⎋ -> "Agregar a pantalla de inicio" ➕).
  - Standalone: silenciamiento 100% automático si la aplicación ya se ejecuta instalada en pantalla completa (`display-mode: standalone` o `navigator.standalone`).
- [x] **Diseño Ergonómico de Bottom Sheet:**
  - Componente [`PwaBanner.astro`](src/components/PwaBanner.astro) rediseñado como *Bottom Sheet* accesible para el pulgar en móviles y tarjeta fija en desktop.
  - Temporizador suave de 3 segundos para no interrumpir la lectura inicial de titulares.
  - Respaldo de descarte con ventana de enfriamiento de 3 días (`politicheck-pwa-dismissed-until` en `localStorage`).
- [x] **Acceso Permanente a Demanda:**
  - Botón *"📲 Instalar App"* persistente en la cabecera [`Header.astro`](src/components/Header.astro) y pie de página [`Footer.astro`](src/components/Footer.astro).
  - Función global `window.openPwaInstallPrompt()` para invocar la guía en cualquier momento ignorando el enfriamiento temporal.

---

### ✅ Tarea 17: Motor de Contenido SEO & Estrategia de Crecimiento Orgánico (Cluster de Medios) — [COMPLETADA]
- [x] **Investigación de Nicho & Topical Cluster:**
  - Definición del cluster *Ecosistema de Medios en Argentina: Dueños, Sesgo y Credibilidad* (Pillar Page + 10 clusters satélite).
  - Keyword research de alta intención (`quien es el dueño de clarin`, `quien es el dueño de la nacion`, `sesgo de los medios en argentina`).
- [x] **Publicación de Investigaciones Monográficas (`/guias`):**
  - Sección editorial `/guias` con Bento Grid minimalista y filtros dinámicos por categoría.
  - Guía 01 publicada: *¿Quién es el dueño de Clarín?* (`/guias/quien-es-el-dueno-de-clarin`).
  - Guía 02 publicada: *¿Quién es el dueño de La Nación?* (`/guias/quien-es-el-dueno-de-la-nacion`).
  - Guía 03 publicada: *¿Quién es el dueño de Infobae?* (`/guias/quien-es-el-dueno-de-infobae`).
  - Guía 04 publicada: *¿Quién es el dueño de Ámbito Financiero y C5N?* (`/guias/quien-es-el-dueno-de-ambito-financiero`).
  - Guía 05 publicada: *¿Quién es el dueño de Grupo América y El Cronista?* (`/guias/quien-es-el-dueno-de-grupo-america-el-cronista`).
  - Guía 06 publicada: *¿Quién es el dueño de Página 12 e IP Noticias?* (`/guias/quien-es-el-dueno-de-pagina-12`).
  - Guía 07 publicada: *¿Quién es el dueño de Editorial Perfil?* (`/guias/quien-es-el-dueno-de-editorial-perfil`).
  - Lector editorial longform con schemas estructurados JSON-LD (`Article` + `FAQPage`), lead box de respuesta directa para Google Posición 0 y prerenderizado estático.
- [x] **Generación Dinámica de `sitemap.xml` para Indexación en Google:**
  - Endpoint prerenderizado [`src/pages/sitemap.xml.ts`](src/pages/sitemap.xml.ts) que compila automáticamente URLs con metadatos de prioridad y frecuencia: portada (`1.0`), `/guias` (`0.9`), guías monográficas publicadas (`0.9`), `/metodologia` (`0.8`), 16 promesas auditadas de candidatos (`0.7`) e historias activas del día (`0.8`).
  - Eliminación de XML estático obsoleto y sincronización nativa con `public/robots.txt`.

---

### ✅ Tarea 18: Pillar Page del Cluster de Medios (`/guias/mapa-de-medios-argentina`) & Enlazado Bidireccional — [COMPLETADA]
- [x] **Redacción y Estructura Editorial de la Pillar Page:**
  - Guía central de más de 2.800 palabras documentando la anatomía completa del ecosistema periodístico argentino en [`docs/seo/articulos/00-mapa-del-ecosistema-de-medios-argentina.md`](docs/seo/articulos/00-mapa-del-ecosistema-de-medios-argentina.md).
  - Integración en [`src/data/guias.ts`](src/data/guias.ts) con slug evergreen `/guias/mapa-de-medios-argentina` (sin `-2026`), status `publicado` y rol de Hero Guide en `/guias`.
  - Radiografía de conglomerados económicos: Grupo Clarín, Grupo América, Grupo Indalo, Grupo Octubre, La Nación S.A., Editorial Perfil, Medios Estatales y Modelos Independientes por suscripción.
  - Gran Tabla Comparativa de las 31 redacciones monitoreadas con grupo, modelo de negocio, espectro ideológico, calificación de factualidad y enlace al informe individual o metodología.
- [x] **Enlazado Bidireccional de Topic Cluster:**
  - Banner en [`src/pages/guias/[slug].astro`](src/pages/guias/[slug].astro) para que todas las investigaciones satélites enlacen al Pilar Master y viceversa.
  - Callout contextual en la Sección 03 de [`src/pages/metodologia.astro`](src/pages/metodologia.astro) guiando a los lectores hacia el Mapa Integral.
  - Tarjeta de Hero en [`src/pages/guias/index.astro`](src/pages/guias/index.astro) destacando el kicker de *Pilar Central • Observatorio de Medios*.
- [x] **SEO Técnico y Validación:**
  - Datos estructurados JSON-LD (`Article` + `FAQPage`) optimizados para Google Featured Snippet.
  - Prerenderizado estático verificado en `dist/client/guias/mapa-de-medios-argentina/index.html` e inclusión automática en `/sitemap.xml`.
  - `npx astro check` pasando con 0 errores y 0 warnings.

---

### ✅ Tarea 10: Foro Cívico de Debate & Sala de Chat Electoral en Vivo — [COMPLETADA]
- [x] **Sala de Chat Electoral en Vivo (Live Stream Chat):**
  - Chat en tiempo real durante debates presidenciales, discursos y coberturas electorales.
  - Implementación con Supabase Realtime (WebSockets) y control de spam (rate-limiting por IP/Hash y ventana de 3.5s).
  - Canales por defecto: `#debate-electoral` (Live), `#general` y `#economia-datos`.
  - Herramientas de moderación en vivo para administradores y moderadores (`pin`, `unpin`, `delete` vía `/api/chat/moderate`).
  - Componente minimalista [`src/components/LiveChat.astro`](src/components/LiveChat.astro) con lanzador flotante, navegación por canales, avisos fijados (Pinned Notices) y fallback resiliente sin credenciales.
  - Migración SQL en [`supabase/migrations/20261012_live_electoral_chat.sql`](supabase/migrations/20261012_live_electoral_chat.sql).
  - Integración en [`src/components/Header.astro`](src/components/Header.astro) y [`src/layouts/Layout.astro`](src/layouts/Layout.astro).
- [x] **Debate Cívico de Historia (Story Forum) en `/historia/[id]`:**
  - Anclaje exclusivo a cada Historia clusterizada (`/historia/:id`) con botón de salto suave en la cabecera/barra de compartir.
  - Identidad cívica híbrida: Alias con huella criptográfica (`ip_hash`) para participación sin fricción + opción de login Supabase Auth con badge de Ciudadano Verificado.
  - Hilos en 2 niveles (Comentario Raíz de hasta 600 caracteres + Respuestas anidadas de hasta 350 caracteres) sin desbordamiento móvil.
  - Puntuación de Relevancia Cívica / Karma Score conmutable (▲ Upvote / ▼ Downvote) auditado en `forum_votes` por `voter_hash`.
  - Trigger transaccional PostgreSQL en [`supabase/migrations/20261012_story_civic_debates.sql`](supabase/migrations/20261012_story_civic_debates.sql) para recálculo atómico de karma y auto-colapso comunitario (karma <= -5 o 3 reportes).
  - Endpoints `/api/forum/comments`, `/api/forum/vote` y `/api/forum/moderate` con filtro anti-insultos y limitación de tasa (rate limiting).
  - Componente [`src/components/StoryCivicForum.astro`](src/components/StoryCivicForum.astro) con renderizado SSR inicial, enlaces automáticos de fuentes y actualización reactiva.
- [ ] **Escalado a Salón Central de Debates Cívicos (`/debates`) [ROADMAP FASE 2]:**
  - Espacio centralizado para debatir los temas más calientes del ciclo electoral y discusiones ciudadanas transversales.

---

### ✅ Tarea 19: Rediseño Editorial Contemporáneo (ADR-0008), Fixes UX Ola 1 y Features de Contraste — [COMPLETADA]
- [x] **Identidad Visual *Revista Política Contemporánea* ([ADR-0008](docs/adr/0008-editorial-identity-and-ux-redesign.md)):**
  - Tokens semánticos en `src/styles/global.css` (Crema Editorial `#FAF9F6` / Carbón Cálido `#121210`, acento `#1E3A5F` / `#7FB3E0`, radios `rounded-md` máx., sin *glassmorphism*).
  - Tipografía depurada en `src/layouts/Layout.astro` a 3 familias reales (`Fraunces`, `DM Sans`, `JetBrains Mono` con `tabular-nums`).
  - Erradicación total de colores partidarios (`violet`, `emerald`, `amber` y `🟣 | 🟢 | 🟠`) en `SpectrumBar.astro`, `StoryCard.astro`, `ShareModal.astro`, `historia/[id].astro` y `src/services/twitter.ts`.
- [x] **Fixes UX Críticos y Medios Core (Ola 1):**
  - Header dividido en `Header.astro` (Ticker + Masthead con isotipo `P-Checkmark` estáticos; barra `sticky` compacta de ~50px) + **Bottom Nav fija en mobile** (`Temas`, `Últ. Mom.`, `Promesas`, `Guías` + `Más`).
  - `SpectrumBar` en Portada clickeable hacia `/historia/[id]?sesgo=<polo>#comparativa` con pre-filtrado automático.
  - Toast global y `#live-news-update-pill` reubicados sin colisiones; listener duplicado de `.share-story-btn` eliminado; pie redundante de Portada unificado.
  - `/historia/[id].astro` reordenado (Lectura rápida → Comparador → Foto → Compartir/Debate con contador `(N)` real).
  - `/promesa/[id].astro` y Monitor de Promesas corregidos: retorno a `/?tab=promesas`, soporte de `#monitor-promesas`, `getPromisesWithLiveVotes()`, toast post-voto, `scrollIntoView` reparado, colores semánticos preservados en filtros y buscador contextual.
- [x] **Nuevas Features de Producto:**
  - **Puntos Ciegos del Día:** detección automática (≥75% de un solo polo, mín. 3 medios) con franja destacada en Portada.
  - **Comparador Cara a Cara:** vista por defecto en `/historia/[id]` (2 columnas Oficialismo vs Oposición + franja Centro/Datos, tabs en mobile, toggle a Vista Grilla sin paginado prematuro de a 4, enriquecido con **Calidad Factual** y **Estructura de Propiedad**).
- [x] **Ola 2 — Comunidad (`StoryCivicForum.astro` & `LiveChat.astro`) [COMPLETADA]:**
  - Unificación SSR/cliente en `StoryCivicForum.astro` (insignias `Superadmin`/`Admin`/`Moderación`, ícono de reporte SVG y tipografía `font-sans`), contador `0 / 350` en vivo en respuestas anidadas y reemplazo de `alert()`/`confirm()` por confirmación inline y toasts.
  - Unificación de alias en `localStorage` (`politicheck_citizen_alias`) y ocultamiento automático del lanzador flotante de `LiveChat.astro` en `/historia/*` y `/guias/*` para no competir con el Debate Cívico ni la lectura larga.
- [x] **Ola 3 — Guías, Metodología, Promesómetro SVG y Footer [COMPLETADA]:**
  - Corrección de `<main>` anidado en `guias/index.astro` y `metodologia.astro`, TOC colapsable y tokens ADR-0008 en `guias/[slug].astro` con enlace contextual a búsqueda en vivo, IDs únicos por SVG en `Promesometro.astro`, filtros con ocultamiento de secciones vacías en `guias/index.astro`, y conteo dinámico de medios nacionales/internacionales en `metodologia.astro` y `Footer.astro`.
- [x] **Ola 4 — Rutas Dedicadas SEO (`/promesas` y `/mirada-exterior`) [COMPLETADA]:**
  - Nuevas rutas dedicadas `src/pages/promesas.astro` (con scorecard dinámico por candidato y votos en vivo) y `src/pages/mirada-exterior.astro`, incorporadas a `src/pages/sitemap.xml.ts` manteniendo compatibilidad total con las vistas de Portada.

---

### ✅ Tarea 20: Directorio de Políticos Argentinos y Alertas de Cambio de Cargo (ADR-0009) — [COMPLETADA]
- [x] **Base de datos y RLS en Supabase (`politicians` + `politician_alerts`):**
  - Migración aplicada con lectura pública de perfiles activos, escritura exclusiva para `admin`/`superadmin` y registro seguro de alertas pendientes.
  - Seed completo de **22 políticos argentinos** verificados a noviembre 2026 (con fallback tipado en `src/data/politicians.ts`) y **22 retratos locales** oficiales/Wikimedia en `public/images/politicians/`.
- [x] **Directorio `/politicos` y Ficha Enriquecida `/politico/[slug]`:**
  - Franja superior dinámica **"En agenda hoy"** (top 6 más mencionados en los últimos 14 días) + grilla principal ordenada alfabéticamente (A–Z) con retratos editoriales `aspect-[4/5]` (`object-top`), buscador y filtros por espacio político y ámbito institucional.
  - Ficha `/politico/[slug]` con resumen biográfico neutral, ficha técnica de datos duros, línea de tiempo cronológica, bloque **"Cómo lo cubren los medios hoy"** (`SpectrumBar` de 14 días), 4 ejes programáticos documentados, Promesómetro y cobertura reciente.
  - Redirección permanente `301` desde `/candidato/[slug]` hacia `/politico/[slug]`, botón destacado `Políticos` con micro-cinta celeste-blanco-celeste en `Header.astro`, acceso móvil en `Más`, `Footer.astro` y `sitemap.xml.ts`.
- [x] **Detector automático de cambios de cargo + `/admin`:**
  - Escaneo determinista en `saveNewsClustersToSupabase` que detecta renuncias, asunciones, designaciones o inhabilitaciones en Historias nuevas y crea alertas *human-in-the-loop* en `politician_alerts`.
  - Nueva pestaña **"Políticos y alertas"** en `/admin` y endpoint protegido `/api/admin/politicians` para aprobar/descartar alertas y editar cargos en vivo sin redeploy.
- [x] **Ola 2 de `/politicos` y Promesómetro ampliado [COMPLETADA]:**
  - Incorporados **Diego Santilli**, **Martín Menem**, **Federico Sturzenegger** y **Facundo Manes** (total **26 políticos** verificados en código y Supabase con retratos locales en `public/images/politicians/`).
  - Ampliado `src/data/promises.json` a **20 promesas auditadas** sumando compromisos documentados de Federico Sturzenegger, Luis Caputo, Maximiliano Pullaro y Martín Llaryora.

---

### ✅ Tarea 21: Especiales Internacionales (ADR-0010), España 29-N + Hemiciclo & SEO Técnico — [COMPLETADA]
- [x] **Arquitectura de Especiales Internacionales (`/especial/[slug]`, ADR-0010):**
  - Tabla singleton `public.international_specials_config` en Supabase gobernada desde `/admin`, aislamiento de 3 feeds RSS españoles domésticos, redirección `301` de `/elecciones-brasil` a `/especial/elecciones-brasil-2026` y migración de Mirada Exterior a ADR-0008.
- [x] **Hemiciclo Parlamentario SVG + Pactómetro Interactivo (España 29-N):**
  - Motor determinista `src/utils/hemicycle.ts` + componente `ParliamentHemicycle.astro` con los 350 escaños provisionales del 29-N, tabla accesible y calculadora de mayorías (176 escaños).
- [x] **SEO Técnico & Estabilidad `/admin`:**
  - `Speculation-Rules` migrado a header HTTP en `vercel.json` (`/speculation-rules.json`) para eliminar falsos 404/robots en Google Search Console.
  - `/sitemap.xml` pasado a SSR dinámico leyendo Historias vivas y políticos activos desde Supabase con fallback y percent-encoding RFC 3986.
  - Fix de Soft 404 (HTTP `404` + `noindex, nofollow` + sin canonical) en `/historia/[id]`, `/promesa/[id]` y `/politico/[slug]`.

---

### ✅ Tarea 22: Expansión Cluster SEO `/guias` & Promesómetro 2027 (Fase 1) — [COMPLETADA]
- [x] **3 nuevas Guías SEO en `/guias` (total 11 guías publicadas):**
  - `/guias/quien-es-el-dueno-de-cronica-grupo-olmos` (*Crónica + BAE Negocios*).
  - `/guias/quien-es-el-dueno-de-la-derecha-diario` (*La Derecha Diario* — control 100% Javier Negre desde ago. 2026).
  - `/guias/quien-financia-eldiarioar-y-cenital` (*elDiarioAR + Cenital*).
  - Enlazado bidireccional en Pillar Page (`/guias/mapa-de-medios-argentina`), `OUTLET_GUIDES` en `/historia/[id]` y propiedad actualizada en `src/utils/outlets.ts`.
- [x] **Ampliación del Promesómetro 2027 a 30 promesas (+10 nuevas multipartidarias):**
  - Incorporadas 10 promesas verificadas con prueba documental primaria para figuras que estaban en 0 promesas: **Martín Menem**, **Manuel Adorni** (2), **Diego Santilli**, **Cristina Fernández de Kirchner**, **Sergio Massa** (2), **Martín Lousteau**, **Juan Grabois** y **Myriam Bregman**.

---

### ✅ Tarea 23: Expansión Cluster SEO `/guias` (100% Nacionales) & Promesómetro 2027 (Fase 2) — [COMPLETADA]
- [x] **2 nuevas Guías SEO en `/guias` (total 13 guías publicadas — 100% de los 15 medios nacionales):**
  - `/guias/quien-es-el-dueno-de-la-izquierda-diario` (*La Izquierda Diario* — *Nuevas Noticias Coop. de Trab. Ltda.* / PTS / Red Internacional CRP-CI).
  - `/guias/quien-es-el-dueno-de-el-economista` (*El Economista* — *Esecom S.A.* / Familia Radonjic, 75 años y sucesión 2026).
  - Enlazado bidireccional en Pillar Page (`/guias/mapa-de-medios-argentina`), `OUTLET_GUIDE_MATCHERS` (15/15 medios nacionales mapeados exactamente 1:1 sin colisiones) y propiedad actualizada en `src/utils/outlets.ts`.
- [x] **Promesómetro 2027 ampliado a 40 promesas (+10 nuevas de presidenciables y ejecutivos) + Re-auditoría Cierre 2026:**
  - Incorporadas 10 nuevas promesas verificadas con fuentes primarias para **Javier Milei** (2), **Axel Kicillof** (2), **Luis Caputo**, **Federico Sturzenegger**, **Maximiliano Pullaro**, **Martín Llaryora** y **Jorge Macri** (2).
  - Re-auditadas `prom-1` a `prom-20` al cierre de 2026: 3 cambios de estado a `cumplida` (`prom-8`, `prom-18`, `prom-20`), actualización de cargos vigentes post-elecciones 2025 (**Bullrich**, **Schiaretti**, **Larreta**, **Santoro**) y actualización documental de pruebas/notas.

---

### ✅ Tarea 24: Nueva Vertical Editorial — Mapa de Streamings Políticos en Argentina (+9 Guías SEO en `/guias`) — [COMPLETADA]
- [x] **Investigación verificada con fuentes primarias (`.scratch/streamings-ownership/`):**
  - 9 dosieres (`00..08`) con estándar probatorio de 3 niveles (*Documentado*, *Reportado por prensa* con descargos y *Sin registro público verificable*), cruzando BORA, GCBA, ENACOM, SIBOM PBA, ARCA, *Chequeado*, *MOM/RSF* y prensa nacional.
- [x] **9 nuevas Guías SEO/GEO en `src/data/guias_streamings.ts` (total 22 guías publicadas):**
  - Pilar `/guias/mapa-de-streamings-politicos-argentina` (foto hero moderna `CC0` de OLGA En Vivo en `1200x675`, tabla maestra de 10 señales y cápsulas de **Cenital+** y **Futurock**).
  - 8 monografías individuales con logos oficiales locales (`public/images/streamings/*.jpg`): **Carajo**, **Neura Media**, **Gelatina**, **Carnaval Stream**, **Blender**, **Olga**, **Luzu TV** y **El Destape**.
- [x] **Plantillas `/guias` y `/guias/[slug]` + SEO/GEO (`public/llms.txt`):**
  - Filtro **"Streamings políticos"**, doble tarjeta Hero pilar, logos oficiales en índice/pilar/monografías, interlinking bidireccional dinámico por `cluster` y `llms.txt` actualizado con las 22 guías.

---

### ✅ Tarea 25: Streamings Políticos Fase 2 (+4 Monografías, Cápsula Urbana Play y Fuente Única de Verdad) — [COMPLETADA]
- [x] **Investigación verificada (`09..12.md` + cápsula Urbana Play):**
  - 4 nuevos dosieres en `.scratch/streamings-ownership/` con URLs canónicas limpias y logos oficiales descargados y verificados visualmente (`vorterix.jpg`, `bondi-live.jpg`, `la-casa-streaming.jpg`, `urbana-play.jpg`).
- [x] **Refactor a fuente única de verdad (`STREAMING_DIRECTORY`) + 4 nuevas monografías (total 26 guías publicadas):**
  - Tabla Maestra y tarjetas de sección del Mapa Pilar generadas dinámicamente desde `STREAMING_DIRECTORY`.
  - Nuevas rutas: `quien-es-el-dueno-de-futurock`, `quien-es-el-dueno-de-vorterix`, `quien-es-el-dueno-de-bondi-live` y `quien-es-el-dueno-de-la-casa-streaming`.
  - Cápsula de **Urbana Play** añadida en el Pilar y enlace cruzado de **Cenital+** actualizado en `quien-financia-eldiarioar-y-cenital`.

---

### ✅ Tarea 26: Cierre Post-CERA Especial España 29-N — [COMPLETADA]
- [x] **Resultados definitivos post-CERA y constitución de la XVI Legislatura (23/12/2026):**
  - Actualizado `src/data/international_specials.ts` a estado `archived`: **PP 132** (32,53%), **PSOE 117** (28,87%, +1 por CERA en A Coruña), **Vox 52** (16,10%), **BNG 2**, participación definitiva **79,52%** y presidencia del Congreso (**Cayetana Álvarez de Toledo**, 186 votos).
  - Banner ya desactivado desde `/admin`.

---

### 🔜 Roadmap Próximo
- [ ] **Salón Central de Debates Cívicos (`/debates`)** *(Roadmap Fase 2 de Tarea 10)*.






