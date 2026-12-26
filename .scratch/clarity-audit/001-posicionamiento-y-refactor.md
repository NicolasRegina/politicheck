# Auditoría de Claridad, Posicionamiento y Plan de Pseudo-Refactor

> **Fecha:** 2026-12-26  
> **Skills aplicadas:** `product-marketing` + `customer-research` (`coreyhaines31/marketingskills`, auditado y limpio)  
> **Contexto base:** [`.agents/product-marketing.md`](../../.agents/product-marketing.md) (v2) + audio de feedback del 2026-12-25 (`n=1`, hipótesis a validar).

---

## 1. Test de los 5 segundos sobre la portada actual (`/`)

Imaginá a alguien que recibe un link por WhatsApp, no conoce Politicheck y abre `/` por primera vez:

| Qué ve hoy en `src/pages/index.astro` | Problema de claridad | Gravedad |
| :--- | :--- | :---: |
| **No hay una frase de bienvenida / propuesta de valor arriba del fold.** Arranca directo con el ticker financiero, tabs (`Temas del Día`, `Último Momento`, `Mirada Exterior`, `Promesas`), `Punto Ciego del Día` y `Gran apertura de tapa`. | En 5 segundos **nadie entiende qué hace la página**. Parece un diario más o un tablero para periodistas. | **Crítica** |
| **Jerga interna expuesta al usuario nuevo:** *"Gran apertura de tapa"*, *"Contraste simultáneo de redacciones"*, *"Feeds oficiales RSS"*, *"Enfoques cruzados por redacción"*, *"Auditoría Tripartita"*. | Son términos de nuestro dominio/backend (`CONTEXT.md`), no lenguaje humano de la calle. | **Alta** |
| **El ejemplo más potente está escondido dentro de un clic.** El usuario tiene que adivinar que si entra a una historia va a ver cómo titula cada lado frente a frente. | Se pierde el *"momento ajá"* (ej. del audio: marcha de jubilados → un polo dice *"infiltrados"*, el otro dice *"represión"*). | **Alta** |
| **Demasiadas cosas compitiendo al mismo nivel:** Portada, Último Momento, Mirada Exterior, Promesas, Políticos, Guías de Medios, Guías de Streamings, Chat en vivo, Radar de Agenda. | Sin jerarquía clara, el visitante no sabe **por qué vino** ni cuál es la acción principal. | **Media-Alta** |

---

## 2. Antes vs. Después (copy concreto para el pseudo-refactor)

| Ubicación | Antes (actual) | Después (propuesto — lenguaje llano) |
| :--- | :--- | :--- |
| **Hero compacto (NUEVO, arriba de todo en `/`)** | *(no existe)* | **Título:** *"La misma noticia, contada por todos los lados."*<br>**Bajada:** *"Comparamos en tiempo real cómo titulan 31 medios nacionales e internacionales —sin decirte qué pensar— y te mostramos quién es el dueño de cada uno."*<br>**1 botón:** *Ver comparación del día ↓* · enlace secundario: *¿Cómo funciona?* |
| **Encabezado de la primera Historia** | *"Gran apertura de tapa"* / *"Contraste simultáneo de redacciones"* | *"Tema del día · Compará los titulares"* / *"Misma noticia en medios opuestos"* |
| **Micro-preview en la primera tarjeta (`StoryCard` líder)** | Solo barra de espectro + resumen neutral | Mantener la barra neutral + mostrar **1 titular literal de cada polo** (*Así lo tituló el oficialismo / Así lo tituló la oposición*) arriba del botón *"Comparar todas las redacciones →"*. |
| **Franja de Puntos Ciegos** | *"Historias cubiertas en ≥75% por un solo polo editorial"* | *"Temas que casi solo cubre un lado"* *(tooltip/subtexto: "≥75% de las notas vinieron de un único sector")* |
| **Bloque inferior de módulos** | *"Observatorio Electoral y Transparencia"* | *"Además en Politicheck: ¿Quién es el dueño de cada medio? · Promesas 2027 · Ficha de políticos"* |

---

## 3. Qué NO tocar (para no romper lo que ya funciona)
- Mantener la estética `ADR-0008` (editorial limpia, sin colores partidarios en el espectro, sin *glassmorphism*).
- No borrar ninguna ruta secundaria (`/promesas`, `/politicos`, `/guias`, `/mirada-exterior`): solo **ordenar la jerarquía** para que en `/` mande el comparador de noticias.
- No agregar popups invasivos ni muros de texto: el Hero debe ocupar **≤ 120–140px en escritorio** (una franja editorial sobria que permita ver la primera noticia **sin hacer scroll**).

---

## 4. Guion de validación (5-Second Test + Mom Test)

Probá esto con **5 a 10 personas que NO conozcan Politicheck** (no uses a quien ya le explicaste la idea, como él mismo te avisó en el audio):

1. **Test de 5 segundos (antes de dejarlo scrollear):** Mostrá la portada 5 segundos, cerrala o tapala y preguntá:
   - *"Con tus palabras, ¿qué hace esta página?"*
   - *"¿A quién creés que le sirve?"*
   *(Meta: ≥ 8/10 deben mencionar "comparar noticias / distintos medios / sesgos o puntos de vista" sin ayuda.)*
2. **Escenarios reales (sin inducir respuesta — validar ambos perfiles de v2):**
   - *Perfil no partidario:* *"Contame la última vez que viste una noticia y sentiste que un diario te estaba contando la mitad de la historia. ¿Qué hiciste después?"*
   - *Perfil politizado:* *"Cuando querés ver cómo está titulando o instalando un tema la vereda opuesta, ¿dónde lo buscás hoy?"*
3. **Recorrido libre (observá, no expliques):**
   - *"Abrí una noticia del día que te interese y contame en voz alta qué estás viendo."*
   - Anotá **exactamente en qué palabra o botón se frena o pregunta "¿qué es esto?"**.
4. **Pregunta de retención (validando el riesgo del audio):**
   - *"Si entrás la semana que viene por tu cuenta, ¿qué te haría volver… o qué te haría cerrar la pestaña al toque?"*
5. **Pregunta de desconfirmación:**
   - *"¿Qué cosa de esta pantalla te sobra o te confunde?"*

---

## 5. Próximo paso recomendado (cuando confirmes)
Implementar el **pseudo-refactor de claridad en `src/pages/index.astro`** (Hero compacto de 2 líneas + titulares contrastados en la historia líder + reemplazo de jerga técnica en portada) en un commit acotado, respetando `ADR-0008` y sin subir el peso SSR de `/`.
