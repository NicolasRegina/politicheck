# Dossier de Investigación Primaria: Javier Milei — BCRA (9 dic 2026) y 6 Nuevas Promesas Auditables (Balance a 3 años de gestión)

- **Fecha de corte editorial:** 9 de diciembre de 2026 (víspera del 3.er aniversario de la asunción presidencial, 10/12/2023 – 10/12/2026)
- **Estándar aplicado:** Verificación en fuentes primarias oficiales (`boletinoficial.gob.ar`, `bcra.gob.ar`, `senado.gob.ar`, `hcdn.gob.ar`, `argentina.gob.ar`, `indec.gob.ar`) y neutralidad periodística no partidaria conforme al ADR-0008.
- **Alcance:** (1) Acontecimiento del 9 de diciembre de 2026 en el Banco Central y re-auditoría de `prom-2`; (2) Selección, verificación documental y bloque JSON listo para integrar de 6 nuevas promesas de Javier Milei estrictamente distintas de las 6 existentes en `src/data/promises.json`.

---

## Parte 1: Qué ocurrió HOY (9 de diciembre de 2026) con el BCRA y re-auditoría de `prom-2`

### 1.1 Hechos verificados en fuentes primarias (noviembre–diciembre 2026)

1. **Promulgación y publicación en el Boletín Oficial (9 de diciembre de 2026):**
   - El Poder Ejecutivo Nacional publicó el **Decreto N° 1446/2026** en el Boletín Oficial del **9 de diciembre de 2026**, promulgando formalmente la **Ley N° 27.833**, que reforma de manera integral la **Carta Orgánica del Banco Central de la República Argentina (Ley N° 24.144)**.
   - La ley había obtenido sanción definitiva en la Cámara de Diputados el **26 de noviembre de 2026**, con **141 votos afirmativos, 0 negativos y 99 abstenciones** (mayoría de Unión por la Patria y bloques opositores se abstuvieron), aceptando las modificaciones previamente introducidas por el Senado en materia de gobernanza y acuerdo parlamentario para el Directorio.

2. **Acto oficial en la sede del BCRA (9 de diciembre de 2026):**
   - El presidente **Javier Milei** encabezó un acto en la sede central del Banco Central junto al ministro de Economía **Luis Caputo**, el presidente del BCRA **Santiago Bausili** y el ministro de Desregulación y Transformación del Estado **Federico Sturzenegger**.
   - Durante la ceremonia se retiró la placa institucional colocada en el hall del organismo en marzo de 2012 (reforma de la Carta Orgánica que establecía el mandato múltiple: estabilidad monetaria, estabilidad financiera, empleo y desarrollo económico con equidad social). Gremios bancarios (La Bancaria) y sectores opositores cuestionaron el acto y la reforma señalando la pérdida de instrumentos contra-cíclicos del Estado.

3. **Ejes normativos centrales de la Ley N° 27.833:**
   - **Mandato único (Art. 3°):** Establece como misión primaria y fundamental del BCRA *«preservar el valor de la moneda»*, eliminando el mandato múltiple vigente desde 2012.
   - **Prohibición absoluta de financiamiento al sector público:** Deroga los *Adelantos Transitorios* al Tesoro Nacional, prohíbe otorgar préstamos al Gobierno nacional, provincias, CABA y municipios, y veda la adquisición directa de títulos públicos en el mercado primario. Las operaciones con títulos públicos quedan restringidas estrictamente al mercado secundario a precios de mercado con fines de regulación monetaria, cambiaria, financiera o crediticia.
   - **Gobernanza, independencia y utilidades:** Fija mandatos de 6 años para presidente, vicepresidente y directores con designación del Poder Ejecutivo y acuerdo del Senado por mayoría absoluta (y aval parlamentario para su remoción), excluye al Ministro de Economía de las reuniones del Directorio, exige auditoría externa independiente sobre los estados contables y limita la transferencia de utilidades exclusivamente a ganancias líquidas y realizadas (excluyendo diferencias contables por tipo de cambio u oro, y destinándolas a cancelación de deuda).

4. **Avance paralelo en competencia de monedas (2023–2026):**
   - **DNU N° 70/2023:** Flexibilizó el régimen de obligaciones en moneda extranjera en el Código Civil y Comercial de la Nación.
   - **Resolución N° 4/2025 (Secretaría de Industria y Comercio, B.O. 17/01/2025):** Autorizó la exhibición comercial de precios en dólares estadounidenses y otras divisas extranjeras junto con el peso argentino.
   - **Comunicación "A" 8180 del BCRA (enero de 2025):** Habilitó pagos con tarjeta de débito en dólares, el mecanismo de DEBIN Programado en cuotas en moneda extranjera y la integración de pagos en dólares y pesos al sistema de códigos QR interoperables.

---

### 1.2 Evaluación objetiva y recomendación editorial para `prom-2`

- **Texto de la promesa (`prom-2`):** *"Vamos a cerrar el Banco Central y permitir la libre competencia de monedas para terminar definitivamente con la inflación."*
- **Estado actual en `src/data/promises.json`:** `en_pausa` (`"En pausa / Reforma sin cierre del BCRA"`).

**Recomendación:** **Mantener `status: "en_pausa"`** y actualizar `statusLabel`, `officialProof` y `auditNotes` para incorporar la promulgación de la **Ley N° 27.833** (Decreto 1446/2026, B.O. 09/12/2026), el acto institucional del 9 de diciembre y las normas verificables de competencia de monedas.

**Fundamento neutral (ADR-0008):**
- **Por qué no corresponde `cumplida`:** El compromiso literal de *"cerrar el Banco Central"* no se cumplió. Por el contrario, la sanción y promulgación de la Ley N° 27.833 consolida institucionalmente la continuidad operativa del BCRA bajo un régimen de independencia y mandato único con autoridades designadas por 6 años con acuerdo del Senado.
- **Por qué no corresponde `incumplida` (salvo criterio editorial estricto sobre la primera cláusula):** La promesa contiene dos cláusulas verificables. La segunda cláusula —habilitar la competencia de monedas y erradicar el financiamiento monetario al Tesoro para combatir la inflación— registró avances normativos y operativos concretos y verificables (DNU 70/2023, Resolución SIC 4/2025, Comunicación "A" 8180 del BCRA, saneamiento de pasivos remunerados y prohibición legal de emisión al Tesoro por Ley 27.833).
- **Por qué `en_pausa` es el veredicto más preciso:** Dentro de la taxonomía de cuatro estados de Politicheck (`cumplida`, `en_progreso`, `en_pausa`, `incumplida`), `en_pausa` refleja con rigor fáctico que el cierre del BCRA quedó postergado/reemplazado en la práctica por una reforma estructural de su Carta Orgánica, sin invalidar el cumplimiento parcial en materia de competencia de monedas y blindaje monetario. *(Nota para el comité editorial: si se optara por desdoblar el criterio y juzgar exclusivamente la cláusula literal del cierre del BCRA, la alternativa fundamentada sería `incumplida` con aclaración explícita de la reforma de la Carta Orgánica.)*

---

### 1.3 Diff propuesto para `prom-2` en `src/data/promises.json`

```diff
   {
     "id": "prom-2",
     "candidate": "Javier Milei",
     "coalition": "La Libertad Avanza",
     "role": "Presidente de la Nación Argentina",
     "category": "Economía y Moneda",
     "promiseText": "\"Vamos a cerrar el Banco Central y permitir la libre competencia de monedas para terminar definitivamente con la inflación.\"",
     "status": "en_pausa",
-    "statusLabel": "En pausa / Reforma sin cierre del BCRA",
+    "statusLabel": "En pausa / Carta Orgánica reformada sin cierre",
     "statedAt": "Campaña Presidencial 2023 / Plataforma Electoral LLA",
     "sourceUrl": "https://www.bcra.gob.ar",
-    "officialProof": "Saneamiento de pasivos remunerados (fin de pases pasivos y etapa LEFI, BCRA) y sanción parlamentaria de la reforma de la Carta Orgánica del BCRA (noviembre 2026) con prohibición absoluta de financiamiento al Tesoro.",
-    "auditNotes": "El Banco Central no fue cerrado y sigue operativo bajo la conducción de Santiago Bausili, pero en noviembre de 2026 el Congreso reformó su Carta Orgánica para prohibir definitivamente la emisión destinada a financiar al Tesoro. En lugar de una dolarización forzosa, el Gobierno implementó un esquema de competencia de monedas y peso escaso.",
+    "officialProof": "Ley N° 27.833 (sancionada el 26/11/2026, promulgada por Decreto 1446/2026, B.O. 09/12/2026), DNU 70/2023, Resolución SIC N° 4/2025 (B.O. 17/01/2025) y Comunicación \"A\" 8180 del BCRA (enero 2025).",
+    "auditNotes": "El Banco Central no fue cerrado ni liquidado y continúa operando bajo la presidencia de Santiago Bausili. En su lugar, el 9 de diciembre de 2026 el Ejecutivo promulgó la Ley 27.833 (Decreto 1446/2026, sancionada en Diputados con 141 votos a favor y 99 abstenciones), que reformó la Carta Orgánica (Ley 24.144) para fijar el mandato único de preservar el valor de la moneda, prohibir adelantos transitorios, préstamos al sector público y compras primarias de títulos estatales, y reforzar la independencia del Directorio. En paralelo, el Gobierno habilitó pagos y exhibición de precios en dólares (DNU 70/2023, Res. SIC 4/2025 y Com. \"A\" 8180 del BCRA) bajo un esquema de competencia de monedas.",
     "votes": {
       "fulfilled": 0,
       "inProgress": 1,
       "broken": 0
     }
   },
```

---

## Parte 2: 6 Nuevas Promesas Verificables de Javier Milei (Balance a 3 años, Dic 2026)

### 2.1 Verificación de no duplicación respecto de `src/data/promises.json`

Promesas ya existentes de Javier Milei (NO duplicadas):
1. `prom-1` — Déficit fiscal cero (`cumplida`)
2. `prom-2` — Cerrar el BCRA y libre competencia de monedas (`en_pausa`)
3. `prom-3` — Boleta Única de Papel (`cumplida`)
4. `prom-4` — Eliminación absoluta de retenciones al campo (`en_progreso`)
5. `milei-privatizaciones-ley-bases` — Privatizaciones Ley Bases (`en_progreso`)
6. `milei-compromiso-no-subir-impuestos` — Compromiso de no crear ni subir impuestos (`incumplida`)

### 2.2 Resumen de las 6 nuevas promesas investigadas

| # | `id` | Categoría | Estado | Respaldo primario clave |
|---|---|---|---|---|
| 1 | `milei-reduccion-ministerios-planta-estado` | Reforma del Estado | `cumplida` | Decreto 8/2023 (B.O. 10/12/2023), Decreto 585/2024, informes INDEC y Ministerio de Desregulación (>80.000 puestos menos 2023–2026). |
| 2 | `milei-reforma-modernizacion-laboral` | Trabajo y Empleo | `cumplida` | Ley N° 27.802 (sancionada 27/02/2026, Decreto 137/2026, B.O. 06/03/2026) y Decreto 408/2026 (Fondo de Asistencia Laboral). |
| 3 | `milei-baja-edad-imputabilidad-penal-juvenil` | Seguridad y Justicia | `cumplida` | Ley N° 27.801 (sancionada 27/02/2026, Decreto 138/2026, B.O. 09/03/2026, imputabilidad a los 14 años) y Decreto 875/2026 (B.O. 07/09/2026). |
| 4 | `milei-fin-obra-publica-esquema-concesiones` | Infraestructura y Obras | `en_progreso` | Ejecución presupuestaria Secretaría de Hacienda (2024–2026), licitaciones Red Federal de Concesiones (2025) y Decreto 1358/2026 (B.O. 13/11/2026, 27 rutas). |
| 5 | `milei-ficha-limpia-congreso-nacional` | Reforma Institucional | `en_progreso` | Rechazo Senado 07/05/2025 (36–35); media sanción Senado 26/11/2026 (43–29) en Reforma Política; dictamen Diputados (39 firmas) y sesión especial convocada para 16/12/2026. |
| 6 | `milei-eliminacion-definitiva-paso` | Reforma Electoral | `en_pausa` | Ley N° 27.783 (sancionada 20/02/2025, Decreto 171/2025, B.O. 07/03/2025 — suspensión solo 2025) y media sanción Senado 26/11/2026 (43–29 — suspensión solo 2027, sin derogación definitiva). |

> **Balance global de Javier Milei en Politicheck tras integrar estas 6 fichas (12 promesas totales):** 5 `cumplida`, 4 `en_progreso`, 2 `en_pausa`, 1 `incumplida`.

---

### 2.3 Bloque JSON listo para integrar en `src/data/promises.json`

```json
[
  {
    "id": "milei-reduccion-ministerios-planta-estado",
    "candidate": "Javier Milei",
    "coalition": "La Libertad Avanza",
    "role": "Presidente de la Nación Argentina",
    "category": "Reforma del Estado",
    "promiseText": "\"Reduciremos a la mitad la cantidad de ministerios nacionales y achicaremos de forma sostenida la estructura y la planta de personal del Estado Nacional.\"",
    "status": "cumplida",
    "statusLabel": "Cumplida / 9 ministerios y caída de planta",
    "statedAt": "Campaña Presidencial 2023 y Discurso de Asunción",
    "sourceUrl": "https://www.boletinoficial.gob.ar",
    "officialProof": "DNU N° 8/2023 (B.O. 10/12/2023, modificación de la Ley de Ministerios), Decreto N° 585/2024 (creación del Ministerio de Desregulación) e informes de dotación de personal del INDEC y del Ministerio de Desregulación (2023–2026).",
    "auditNotes": "El mismo 10 de diciembre de 2023 el Ejecutivo firmó el DNU 8/2023 reduciendo las carteras nacionales de 18 a 9 ministerios y concentrando Educación, Trabajo, Cultura y Desarrollo Social en Capital Humano (luego se incorporó el Ministerio de Desregulación por Decreto 585/2024). En materia de dotación, los relevamientos del INDEC y los balances presentados en el Congreso por el Ministerio de Desregulación registraron una reducción acumulada superior a 80.000 puestos en el Sector Público Nacional entre noviembre de 2023 y 2026, mediante no renovación de contratos, retiros voluntarios, jubilaciones y cierre o fusión de organismos.",
    "votes": {
      "fulfilled": 0,
      "inProgress": 0,
      "broken": 0
    }
  },
  {
    "id": "milei-reforma-modernizacion-laboral",
    "candidate": "Javier Milei",
    "coalition": "La Libertad Avanza",
    "role": "Presidente de la Nación Argentina",
    "category": "Trabajo y Empleo",
    "promiseText": "\"Impulsaremos una modernización integral de la legislación laboral para flexibilizar la contratación, ampliar el período de prueba y reemplazar las indemnizaciones tradicionales por fondos de cese.\"",
    "status": "cumplida",
    "statusLabel": "Cumplida / Ley 27.802 vigente",
    "statedAt": "Plataforma Electoral LLA y Pacto de Mayo (2024)",
    "sourceUrl": "https://www.boletinoficial.gob.ar",
    "officialProof": "Ley N° 27.802 de Modernización Laboral (sancionada el 27/02/2026, promulgada por Decreto N° 137/2026, B.O. 06/03/2026) y Decreto N° 408/2026 (reglamentación del Fondo de Asistencia Laboral).",
    "auditNotes": "Tras las reformas parciales iniciales incluidas en la Ley Bases de 2024, el Congreso sancionó el 27 de febrero de 2026 la Ley 27.802 de Modernización Laboral (42 votos a favor, 28 en contra y 2 abstenciones en el Senado), promulgada por Decreto 137/2026 y publicada el 6 de marzo de 2026. La norma reformó la Ley de Contrato de Trabajo (N° 20.744) extendiendo el período de prueba a 6 meses, habilitando el banco de horas, fraccionamiento de vacaciones, digitalización registral ante ARCA, regulación de prestadores independientes de plataformas y la creación del Fondo de Asistencia Laboral (reglamentado por Decreto 408/2026).",
    "votes": {
      "fulfilled": 0,
      "inProgress": 0,
      "broken": 0
    }
  },
  {
    "id": "milei-baja-edad-imputabilidad-penal-juvenil",
    "candidate": "Javier Milei",
    "coalition": "La Libertad Avanza",
    "role": "Presidente de la Nación Argentina",
    "category": "Seguridad y Justicia",
    "promiseText": "\"Bajaremos la edad de imputabilidad y sancionaremos un nuevo Régimen Penal Juvenil: delito de adulto, pena de adulto.\"",
    "status": "cumplida",
    "statusLabel": "Cumplida / Imputabilidad desde los 14 años",
    "statedAt": "Apertura de Sesiones Ordinarias y envío de proyecto del PEN",
    "sourceUrl": "https://www.boletinoficial.gob.ar",
    "officialProof": "Ley N° 27.801 de Régimen Penal Juvenil (sancionada el 27/02/2026, promulgada por Decreto N° 138/2026, B.O. 09/03/2026) y Decreto Reglamentario N° 875/2026 (B.O. 07/09/2026).",
    "auditNotes": "El Congreso sancionó la Ley 27.801 el 27 de febrero de 2026 (44 votos afirmativos, 27 negativos y 1 abstención en el Senado, tras la media sanción de Diputados del 12 de febrero), derogando el Decreto-Ley 22.278 de 1980 y fijando la edad de imputabilidad en 14 años. La norma prevé medidas socioeducativas, penas alternativas y un tope de 15 años de prisión (sin prisión perpetua) en establecimientos diferenciados. Reglamentada por Decreto 875/2026 (B.O. 07/09/2026), su aplicación plena requiere la adecuación procesal e infraestructura especializada en las jurisdicciones provinciales.",
    "votes": {
      "fulfilled": 0,
      "inProgress": 0,
      "broken": 0
    }
  },
  {
    "id": "milei-fin-obra-publica-esquema-concesiones",
    "candidate": "Javier Milei",
    "coalition": "La Libertad Avanza",
    "role": "Presidente de la Nación Argentina",
    "category": "Infraestructura y Obras",
    "promiseText": "\"Terminaremos con la obra pública financiada por el Tesoro Nacional y migraremos la infraestructura vial hacia un sistema de concesiones privadas a la chilena.\"",
    "status": "en_progreso",
    "statusLabel": "En progreso / Red Federal de Concesiones en licitación",
    "statedAt": "Campaña Presidencial 2023 y anuncios del Ministerio de Economía",
    "sourceUrl": "https://www.boletinoficial.gob.ar",
    "officialProof": "Informes de ejecución presupuestaria de la Secretaría de Hacienda (2024–2026), licitaciones de la Red Federal de Concesiones (Etapas I y II, 2025) y Decreto N° 1358/2026 (B.O. 13/11/2026, Etapa IV sobre 27 rutas nacionales).",
    "auditNotes": "Desde diciembre de 2023 el Ejecutivo recortó de forma drástica las partidas de obra pública financiadas por el Tesoro Nacional, manteniendo solo proyectos con financiamiento multilateral o transferencia a provincias. En paralelo, lanzó la Red Federal de Concesiones bajo la Ley 17.520 para transferir el mantenimiento y ampliación vial al sector privado mediante peajes: tras las licitaciones iniciales de 2025, el 13 de noviembre de 2026 dictó el Decreto 1358/2026 incorporando 27 rutas nacionales adicionales con un plazo de 12 meses para licitar, por lo que la transición al modelo privado continúa en ejecución.",
    "votes": {
      "fulfilled": 0,
      "inProgress": 0,
      "broken": 0
    }
  },
  {
    "id": "milei-ficha-limpia-congreso-nacional",
    "candidate": "Javier Milei",
    "coalition": "La Libertad Avanza",
    "role": "Presidente de la Nación Argentina",
    "category": "Reforma Institucional",
    "promiseText": "\"Impulsaremos y sancionaremos la ley de Ficha Limpia para que ninguna persona con condena penal confirmada en segunda instancia pueda ser candidata ni ocupar cargos jerárquicos nacionales.\"",
    "status": "en_progreso",
    "statusLabel": "En progreso / Media sanción del Senado (dic 2026)",
    "statedAt": "Mensajes al Congreso y convocatoria a sesiones extraordinarias 2025–2026",
    "sourceUrl": "https://www.senado.gob.ar",
    "officialProof": "Votación de rechazo en el Senado (07/05/2025: 36–35), media sanción del Senado a la Reforma Política (26/11/2026: 43–29) y dictamen de mayoría en Diputados (39 firmas, diciembre 2026) con sesión convocada para el 16/12/2026.",
    "auditNotes": "El primer intento legislativo impulsado por el Ejecutivo y el PRO fue rechazado por el Senado el 7 de mayo de 2025 (36 votos afirmativos contra 35 negativos, a un voto de la mayoría absoluta de 37). En 2026 el oficialismo reincorporó Ficha Limpia —extendiendo la inhabilitación por condena confirmada en segunda instancia a candidaturas electivas y cargos jerárquicos del Ejecutivo— dentro del proyecto de Reforma Política, que obtuvo media sanción del Senado el 26 de noviembre de 2026 (43 a 29) y dictamen de mayoría en Diputados en diciembre, quedando pendiente de votación definitiva en extraordinarias.",
    "votes": {
      "fulfilled": 0,
      "inProgress": 0,
      "broken": 0
    }
  },
  {
    "id": "milei-eliminacion-definitiva-paso",
    "candidate": "Javier Milei",
    "coalition": "La Libertad Avanza",
    "role": "Presidente de la Nación Argentina",
    "category": "Reforma Electoral",
    "promiseText": "\"Eliminaremos de manera definitiva las elecciones PASO para terminar con un gasto innecesario del Estado y que cada partido financie y resuelva sus propias internas.\"",
    "status": "en_pausa",
    "statusLabel": "En pausa / Suspendidas, sin eliminación definitiva",
    "statedAt": "Envío de reforma política al Congreso (2024–2026)",
    "sourceUrl": "https://www.boletinoficial.gob.ar",
    "officialProof": "Ley N° 27.783 (sancionada el 20/02/2025, promulgada por Decreto N° 171/2025, B.O. 07/03/2025) y media sanción del Senado del 26/11/2026 (43–29) para una nueva suspensión transitoria en 2027.",
    "auditNotes": "Aunque el Poder Ejecutivo remitió iniciativas orientadas a derogar permanentemente el Título II de la Ley 26.571, no reunió las mayorías calificadas en el Congreso para su eliminación definitiva. En febrero de 2025 sancionó la Ley 27.783 (Decreto 171/2025) que suspendió las PASO únicamente para los comicios legislativos de 2025, y en noviembre de 2026 el Senado volvió a aprobar por 43 a 29 una suspensión por única vez para 2027 (pendiente de sanción en Diputados en extraordinarias de diciembre). La eliminación permanente permanece sin concretarse.",
    "votes": {
      "fulfilled": 0,
      "inProgress": 0,
      "broken": 0
    }
  }
]
```
