# 0010: Arquitectura de Especiales Internacionales, Aislamiento RSS y Cobertura España 2026

> **Estado:** Aceptado (2026-11-29)  
> **Referencias:** [Investigación Primaria España 2026](../research/spain-elections-2026.md) · [ADR-0008: Identidad Visual Editorial](./0008-editorial-identity-and-ux-redesign.md) · [ADR-0009: Directorio de Políticos](./0009-politicians-glossary-and-role-alerts.md) · [CONTEXT.md](../../CONTEXT.md)

---

## Contexto

La primera experiencia de cobertura electoral internacional de Politicheck (**Elecciones Presidenciales Brasil 2026**) se construyó de forma ad-hoc y acoplada: un archivo de datos estáticos (`brasil_election.ts`), una página fija (`/elecciones-brasil`), un flag booleano en código (`isBrazilElectionActive`), estilos pre-ADR-0008 y un banner promocional hardcodeado en la vista **Mirada Exterior** que siguió visible aun después de concluida la elección y de apagado el flag.

Al producirse las **Elecciones Generales anticipadas de España 2026 (29-N)** —con enorme repercusión en Argentina por el vínculo diplomático, comercial y el mayor padrón exterior español (CERA)— surgieron cuatro problemas estructurales:

1. **Obsolescencia y deuda de mantenimiento:** Hardcodear una ruta, banner y archivo por cada elección internacional garantiza banners vencidos y duplicación de UI.
2. **Frontera difusa en Mirada Exterior:** `CONTEXT.md` restringía **Mirada Exterior** a prensa extranjera sobre Argentina, mientras que el flujo de portada mezclaba clusters internacionales con un banner vencido.
3. **Punto ciego en los RSS españoles actuales:** Los 4 medios españoles auditados (`El País`, `El Mundo`, `La Vanguardia`, `Expansión`) apuntaban únicamente a secciones `america`/`internacional`/`latinoamerica` (`elmundo-internacional` registró 0 despachos sobre el 29-N), mientras que mezclar sus feeds domésticos de política en el cable general contaminaría la vista de *Argentina en los medios del mundo*.
4. **Dependencia de deploy para gobernanza editorial:** Encender o apagar un especial electoral (o su pill en el Header durante un domingo de comicios) requería editar código y redesplegar.

---

## Decisión

### 1. Dominio y Frontera Editorial
- Se actualiza [CONTEXT.md](../../CONTEXT.md) para formalizar que **Mirada Exterior** se compone de dos bloques claros: (1) el **Especial Internacional** activo (si existe) junto a un acceso discreto al archivo de especiales pasados, y (2) la cobertura internacional sobre Argentina y agenda global de alto impacto bilateral.
- Se incorpora **Especial Internacional** como entidad de dominio de primera clase con ciclo de vida (`active` | `archived`).

### 2. Arquitectura Reutilizable (`/especial/[slug]`) y Redirección Legada
- Se centraliza el catálogo de especiales en un registro tipado reutilizable que describe metadatos institucionales, ficha técnica, eje bilateral con Argentina, fuerzas/candidatos clave, reglas de detección en vivo y eventuales clusters de archivo histórico.
- Se habilita una única ruta dinámica SSR **`/especial/[slug]`** migrada íntegramente a **ADR-0008** (lienzos `bg-canvas`/`bg-surface`, `border-rule`, `rounded-md` máximo, `Fraunces`/`DM Sans`/`JetBrains Mono`, sin *glassmorphism* ni `slate-*`).
- Se registra **`elecciones-espana-2026`** (dinámico en vivo + contexto institucional y bilateral) y se migra **`elecciones-brasil-2026`** a estado `archived` dentro del mismo esquema.
- La ruta legada **`/elecciones-brasil`** pasa a emitir una redirección permanente **`301`** hacia `/especial/elecciones-brasil-2026`, preservando SEO y enlaces históricos.
- La vista **Mirada Exterior** renderiza el banner únicamente para el especial activo actual (si existe) y muestra una línea discreta hacia el archivo de especiales pasados.

### 3. Gobernanza desde `/admin` y Persistencia en Supabase
- Se crea la tabla dedicada **`public.international_specials_config`** (fila singleton `id = 'default'`) con los campos `active_slug` (nullable), `featured_in_header` (boolean), `updated_at` y `updated_by`.
- **Seguridad (RLS):** lectura pública (`SELECT` para `anon`/`authenticated`) y escritura restringida exclusivamente a usuarios autenticados con rol `admin`/`superadmin` o `service_role`.
- El código mantiene un *fallback* seguro ante indisponibilidad de Supabase.
- Desde **`/admin`** (y su API dedicada protegida por RBAC), un Administrador puede seleccionar el especial activo (o `"Ninguno"`) y activar/desactivar el pill compacto en el `Header` (y menú móvil `Más`) en un clic sin deploy.
- Estado inicial de lanzamiento (29-N): `active_slug = 'elecciones-espana-2026'` y `featured_in_header = true`.

### 4. Aislamiento de Feeds RSS por Especial
- Para cubrir el 29-N con balance ideológico directo de redacciones españolas **sin** alterar el padrón oficial de 31 medios auditados ni contaminar el cable de *Argentina en los medios del mundo*, se agregan tres feeds domésticos de cabeceras ya auditadas en `outlets.ts`:
  - `El País` (España portada) — centro-izquierda
  - `La Vanguardia` (Política) — centro
  - `El Mundo` (España) — centro-derecha
- Estos feeds se etiquetan con alcance exclusivo de especial (`specialSlug: 'elecciones-espana-2026'`), quedando **excluidos** del cable general de *Mirada Exterior* y del feed nacional de *Último Momento*; solo se consultan/filtran para nutrir el Especial correspondiente (junto con las noticias y clusters relevantes de los medios argentinos e internacionales existentes, filtrados con regex anti-falsos positivos deportivos/culturales).

---

## Consecuencias

- **Positivas:** Elimina banners vencidos de raíz; permite lanzar futuros especiales internacionales agregando solo una entrada de datos; preserva el padrón de 31 medios auditados; evita contaminar Mirada Exterior con política doméstica extranjera; alinea toda la sección internacional a **ADR-0008**; y da control instantáneo a los editores desde `/admin`.
- **Costos / Compromisos:** Requiere una migración liviana en Supabase (`international_specials_config` + RLS), un endpoint y bloque de control en `/admin`, y mantener el filtro de aislamiento `specialSlug` en el pipeline RSS para que los feeds domésticos no se filtren al cable general.
