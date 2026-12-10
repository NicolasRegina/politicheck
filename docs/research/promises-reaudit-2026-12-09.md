# Re-auditoría de Promesas — Politicheck (Corte: 9 de diciembre de 2026)

**Alcance:** Revisión de fuentes primarias de las **39 promesas** de `src/data/promises.json` auditadas por última vez el 2 de diciembre de 2026 (se excluyen las 7 auditadas hoy, 9 de diciembre: `prom-2` y las 6 promesas recientes de Javier Milei al final del archivo).  
**Criterio:** Solo se recomiendan actualizaciones respaldadas por actos oficiales, resoluciones, decretos, sanciones legislativas o fallos verificables entre fines de noviembre y el 9 de diciembre de 2026 (o hitos previos omitidos en el registro actual).

**Conclusión ejecutiva:** Ninguna de las 39 promesas requiere cambio de `status` (`cumplida` / `en_progreso` / `en_pausa` / `incumplida`). Sin embargo, **4 promesas** requieren actualizaciones puntuales en `officialProof`, `auditNotes` y/o `statusLabel` (1 corrección factual de prioridad alta y 3 actualizaciones de hitos verificados de prioridad media/baja).

---

## A. Promesas que REQUIEREN actualización (4)

### 1. `milei-privatizaciones-ley-bases` — Javier Milei *(Prioridad: Alta)*
* **Motivo:** Dos precisiones factuales críticas respaldadas por Boletín Oficial:
  1. **AySA ya fue formalmente adjudicada** (no solo "apertura de ofertas"): la **Resolución ME N° 1818/2026** (B.O. 22/10/2026) adjudicó el 90% accionario al consorcio Rowing S.A. / Arcos Saneamento e Participações S.A. / PHX Aqua AR B.V. / Transclor S.A. por USD 340,2 millones. El plazo original de firma del contrato (13/11/2026) fue prorrogado por el Gobierno al **17 de diciembre de 2026** a pedido del consorcio adjudicatario.
  2. **Intercargo**: la licitación pública lanzada por **Resolución ME N° 282/2026** (precio base USD 45,1 millones) fue **declarada desierta** a fines de julio de 2026 mediante la **Resolución ME N° 1148/2026** por falta de ofertas económicas, tras lo cual la empresa inició una reestructuración operativa.
* **Status:** Sin cambios (`en_progreso`).
* **Diff propuesto:**
```diff
- "statusLabel": "En progreso / Licitaciones en marcha",
+ "statusLabel": "En progreso / AySA adjudicada, otras en licitación",
- "officialProof": "Ley N° 27.742 (Boletín Oficial), venta de IMPSA (febrero 2025), apertura de ofertas de AySA (Ministerio de Economía, octubre 2026), Decretos N° 67/2025, 97/2025 y 198/2025, y Resolución ME N° 2059/2026 (diciembre 2026).",
+ "officialProof": "Ley N° 27.742 (Boletín Oficial), venta de IMPSA (febrero 2025), Resolución ME N° 1818/2026 (B.O. 22/10/2026, adjudicación del 90% de AySA), Resolución ME N° 1148/2026 (licitación desierta de Intercargo, julio 2026), Decretos N° 67/2025, 97/2025 y 198/2025, y Resolución ME N° 2059/2026 (diciembre 2026).",
- "auditNotes": "Tras la sanción de la Ley Bases (N° 27.742) en julio de 2024 —que habilitó un listado acotado de empresas estatales para privatización o concesión—, el Ejecutivo concretó en febrero de 2025 la venta del paquete estatal de IMPSA a un consorcio privado estadounidense y avanzó en octubre de 2026 con la apertura de ofertas económicas para transferir el 90% accionario de AySA (oferta más alta de USD 340,2 millones). En paralelo, mediante los Decretos 67/2025, 97/2025 y 198/2025 se habilitaron los procesos de Belgrano Cargas y Logística (con apertura de ofertas fijada para el 21 de diciembre de 2026 según Resolución ME 2059/2026), Corredores Viales e Intercargo, por lo que el programa registra avances concretos pero continúa en ejecución.",
+ "auditNotes": "Tras la sanción de la Ley Bases (N° 27.742) en julio de 2024 —que habilitó un listado acotado de empresas estatales para privatización o concesión—, el Ejecutivo concretó en febrero de 2025 la venta del paquete estatal de IMPSA y adjudicó en octubre de 2026 el 90% accionario de AySA por USD 340,2 millones al consorcio integrado por Rowing S.A., Arcos Saneamento, PHX Aqua y Transclor (Resolución ME 1818/2026, con firma formal del contrato prorrogada al 17 de diciembre de 2026). En paralelo, avanzan las licitaciones de Belgrano Cargas y Logística (apertura de ofertas fijada para el 21 de diciembre de 2026 según Resolución ME 2059/2026) y Corredores Viales, mientras que la licitación de Intercargo (Resolución ME 282/2026) fue declarada desierta por falta de ofertas mediante la Resolución ME 1148/2026.",
```

---

### 2. `sturzenegger-ley-hojarasca-derogacion` — Federico Sturzenegger *(Prioridad: Media)*
* **Motivo:** El Poder Ejecutivo incluyó formalmente la Ley Hojarasca (`CD-1/26`, Orden del Día N° 135/26) en el temario de **Sesiones Extraordinarias de diciembre de 2026** (1° al 31 de diciembre) mediante el **Decreto PEN N° 1433/2026** (firmado 27/11/2026, publicado en B.O. 30/11/2026; ampliado por Decreto 1442/2026). Al 9 de diciembre de 2026 aún no fue votada en el recinto del Senado.
* **Status:** Sin cambios (`en_progreso`).
* **Diff propuesto:**
```diff
- "officialProof": "Mensajes PEN N° 61/2024 y N° 21/2026, media sanción de la Cámara de Diputados (20/05/2026) y Expediente Senado CD-1/26 con dictamen de mayoría en Orden del Día N° 135/26 (junio 2026).",
+ "officialProof": "Mensajes PEN N° 61/2024 y N° 21/2026, media sanción de la Cámara de Diputados (20/05/2026), Expediente Senado CD-1/26 con dictamen en Orden del Día N° 135/26 (17/06/2026) y Decreto PEN N° 1433/2026 (B.O. 30/11/2026, inclusión en sesiones extraordinarias de diciembre 2026).",
- "auditNotes": "El proyecto original fue remitido al Congreso en octubre de 2024 (Mensaje N° 61), pero no obtuvo tratamiento en comisiones y perdió estado parlamentario. El Poder Ejecutivo reingresó el texto en marzo de 2026 mediante el Mensaje N° 21/2026; tras su debate en plenario de comisiones, la Cámara de Diputados le otorgó media sanción el 20 de mayo de 2026 (con apoyo de LLA y bloques dialoguistas). Girado al Senado bajo el expediente CD-1/26, obtuvo dictamen de mayoría en junio de 2026 (Orden del Día 135/26), pero a diciembre de 2026 permanece pendiente de votación definitiva en el recinto de la Cámara alta.",
+ "auditNotes": "El proyecto original fue remitido al Congreso en octubre de 2024 (Mensaje N° 61), pero perdió estado parlamentario sin tratamiento. El Ejecutivo reingresó el texto en marzo de 2026 (Mensaje N° 21/2026) y obtuvo media sanción de Diputados el 20 de mayo de 2026. Girado al Senado bajo el expediente CD-1/26, recibió dictamen de mayoría el 17 de junio de 2026 (Orden del Día 135/26) y fue habilitado formalmente para el período de sesiones extraordinarias de diciembre de 2026 por Decreto 1433/2026 (B.O. 30/11/2026), permaneciendo al 9 de diciembre pendiente de votación definitiva en el recinto.",
```

---

### 3. `jorge-macri-licitacion-linea-f-subte` — Jorge Macri *(Prioridad: Media)*
* **Motivo:** Si bien la adjudicación formal entre los dos consorcios finalistas sigue pendiente en el transcurso de diciembre de 2026, a comienzos de diciembre la **Legislatura de la CABA sancionó el Presupuesto 2027** (38 votos a favor y 22 en contra), asegurando partidas por **$917.000 millones** para la red de subterráneos e incorporando el financiamiento para el inicio de las obras de la Línea F en 2027.
* **Status:** Sin cambios (`en_progreso`).
* **Diff propuesto:**
```diff
- "officialProof": "Pliegos de licitación pública del Ministerio de Movilidad e Infraestructura del GCBA, acta de apertura de propuestas técnicas (octubre 2026) y acta de ofertas económicas (noviembre 2026).",
+ "officialProof": "Pliegos de licitación pública del Ministerio de Movilidad e Infraestructura del GCBA, actas de apertura técnica (octubre 2026) y económica (noviembre 2026), y sanción del Presupuesto CABA 2027 en la Legislatura Porteña (diciembre 2026, 38–22, con partidas de $917.000 millones para subtes y Línea F).",
- "auditNotes": "Tras el anuncio oficial de 2025, el Gobierno porteño —a través del Ministerio de Infraestructura y Movilidad— lanzó la licitación pública internacional para la construcción de la Línea F (traza de 12 estaciones entre Barracas y Palermo, inversión estimada en USD 1.350 millones). En octubre de 2026 se abrieron los sobres técnicos y a fines de noviembre de 2026 se conocieron las ofertas económicas de dos consorcios (CITIC/Ranken/Supercemento/Eleprint/Panedile por $2,42 billones y Roggio/Ghella por $2,81 billones). A diciembre de 2026 la adjudicación se encuentra prevista en curso y el inicio de obra civil proyectado para principios de 2027.",
+ "auditNotes": "Tras el anuncio oficial de 2025, el Gobierno porteño lanzó la licitación pública internacional para construir la Línea F (12 estaciones entre Barracas y Palermo, inversión estimada en USD 1.350 millones). En octubre de 2026 se abrieron los sobres técnicos y a fines de noviembre las ofertas económicas de dos consorcios (CITIC/Ranken/Supercemento/Eleprint/Panedile por $2,42 billones y Roggio/Ghella por $2,81 billones). A comienzos de diciembre de 2026, la Legislatura porteña sancionó el Presupuesto 2027 (38 a 22) asegurando partidas para el inicio de obra en 2027, mientras permanece pendiente la adjudicación formal prevista para este mes.",
```

---

### 4. `prom-5` — Victoria Villarruel *(Prioridad: Baja / precisión normativa)*
* **Motivo:** La flota de F-16 se mantiene sin nuevas entregas en diciembre (12 de 24 unidades en Río Cuarto; el tercer lote de 6 cazas está previsto para el primer semestre de 2027). En materia salarial militar, en diciembre de 2026 entró en vigencia el último tramo de la **Resolución Conjunta MD-ME N° 44/2026** (+1,5% en diciembre, acumulando +12,22% en el cuatrimestre).
* **Status:** Sin cambios (`en_progreso`).
* **Diff propuesto:**
```diff
- "officialProof": "Decreto 314/2024, arribo de los primeros 12 cazas F-16 Fighting Falcon al Área Material Río Cuarto (diciembre 2025 y 30 de septiembre de 2026) y resoluciones salariales conjuntas MD-ME.",
+ "officialProof": "Decreto 314/2024, arribo de los primeros 12 cazas F-16 Fighting Falcon al Área Material Río Cuarto (diciembre 2025 y 30 de septiembre de 2026) y Resolución Conjunta MD-ME N° 44/2026 (escala salarial militar con tramo diciembre 2026).",
```

---

## B. Promesas verificadas SIN cambios relevantes (35)

| ID | Candidato | Estado actual | Verificación al 9 de diciembre de 2026 |
|---|---|---|---|
| `prom-1` | Javier Milei | `cumplida` | Hacienda sostiene el superávit fiscal hacia el cierre de 2026 (pese a estacionalidad de aguinaldos y refuerzos presupuestarios); sin reversión. |
| `prom-3` | Javier Milei | `cumplida` | Ley 27.781 y BUP vigente tras debut electoral de oct 2025; sin cambios. |
| `prom-4` | Javier Milei | `en_progreso` | Sin nuevo decreto en dic 2026; rige el Decreto 423/2026 (trigo/cebada en 5,5% y sendero de bajas mensuales de soja desde enero 2027 hasta dic 2028). |
| `prom-6` | Victoria Villarruel | `en_progreso` | El PEN incluyó un proyecto de "Ley Malvinas" en extraordinarias (Decreto 1433/2026, previsto para Diputados ~16/12); sin sanción aún ni cambio en la agenda senatorial. |
| `prom-7` | Patricia Bullrich | `cumplida` | Protocolo Antipiquetes (Res. 943/2023) sigue vigente y operativo tras validación de Cámara en 2026; sin revocación. |
| `prom-8` | Patricia Bullrich | `cumplida` | Plan Bandera continúa operativo en Rosario; sin cambios de estado. |
| `prom-9` | Jorge Macri | `cumplida` | Operativos de ordenamiento urbano y desalojos continúan vigentes; sin reversión. |
| `prom-10` | Jorge Macri | `en_progreso` | PBN Irigoyen ("Fortín de Villa Luro") inaugurado oficialmente el 01/12/2026 — ya reflejado en `promises.json`; viaducto Sarmiento sigue postergado. |
| `prom-11` | Juan Schiaretti | `en_progreso` | Bloque Provincias Unidas activo en Diputados; sin sanción ni nueva votación de sus proyectos de retenciones/coparticipación entre 2 y 9/12. |
| `prom-12` | Axel Kicillof | `cumplida` | Meta de >200 edificios escolares ampliamente superada (327) y compensación FONID vigente; sin reversión. |
| `prom-13` | Axel Kicillof | `cumplida` | Banco Provincia mantiene vigentes los reintegros de Cuenta DNI en diciembre 2026 (comercios 20%, ferias 40%, transporte QR 50%, gastronomía 25%). |
| `prom-14` | Mauricio Macri | `cumplida` | PRO mantiene rol de aliado parlamentario dialoguista en extraordinarias de dic 2026; sin ruptura. |
| `prom-15` | Horacio Rodríguez Larreta | `en_progreso` | Activo en Legislatura CABA (bloque Confianza y Desarrollo acompañó el Presupuesto 2027); sin avance nacional del pacto del 70% ni ley de 190 días de clase. |
| `prom-16` | Leandro Santoro | `en_pausa` | Expte. 1422-D-2024 sigue sin dictamen en Comisión de Vivienda; su bloque (Fuerza por Buenos Aires) votó en contra del Presupuesto CABA 2027 (38–22). |
| `prom-17` | Federico Sturzenegger | `cumplida` | SEP obligatorio (Res. 48/2025) y desregulación siguen en ejecución sostenida; sin reversión. |
| `prom-18` | Luis Caputo | `cumplida` | Esquema cambiario sin cepo para personas físicas y flujos corrientes (Com. "A" 8226) sigue vigente; sin reimposición. |
| `prom-19` | Maximiliano Pullaro | `cumplida` | Aislamiento de alto perfil vigente y baja sostenida de homicidios; obra civil de "El Infierno" (UP N° 8 Piñero) ronda el 95% con inauguración prevista para Q1 2027. |
| `prom-20` | Martín Llaryora | `cumplida` | Ley 10.954 y Guardias Locales activas en municipios cordobeses; sin cambios. |
| `menem-recorte-gastos-hcdn` | Martín Menem | `cumplida` | Medidas de austeridad administrativa HCDN vigentes; sin reversión. |
| `adorni-suspension-pauta-oficial` | Manuel Adorni | `cumplida` | Suspensión de pauta oficial de Administración Central vigente en 2026; sin cambios. |
| `adorni-asuncion-banca-legislador-caba` | Manuel Adorni | `incumplida` | Hecho consumado (no asumió la banca porteña y renunció a Jefatura de Gabinete en junio 2026). |
| `santilli-presupuesto-reforma-laboral-2026` | Diego Santilli | `cumplida` | Leyes 27.798 (Presupuesto 2026) y 27.802 (Modernización Laboral) ya sancionadas y vigentes. |
| `cfk-reorganizacion-pj-oposicion-unificada` | Cristina F. de Kirchner | `en_pausa` | En dic 2026 su defensa elevó estrategia cautelar ante Comité DDHH de la ONU y el PJ debate internas 2027 ante eventual suspensión de PASO, sin unificación orgánica ni cambio de su inhabilitación firme. |
| `massa-inflacion-3-por-ciento-abril-2023` | Sergio Massa | `incumplida` | Dato histórico cerrado (IPC INDEC abril 2023: 8,4%). |
| `massa-eliminacion-ganancias-cuarta-categoria` | Sergio Massa | `cumplida` | Compromiso histórico cumplido durante su gestión (Ley 27.725, luego modificada por Ley 27.743). |
| `lousteau-ley-financiamiento-universitario` | Martín Lousteau | `en_progreso` | Sin fallo todavía de la Sala III de la Cámara Contencioso Administrativo Federal tras el dictamen fiscal de fines de nov 2026 contra el Decreto 759/2025; Presupuesto 2027 (media sanción Diputados 27/11) sigue en debate en el Senado. *Monitoreo activo.* |
| `grabois-salario-basico-universal` | Juan Grabois | `en_pausa` | Sin dictamen de comisión ni tratamiento en extraordinarias de diciembre 2026. |
| `bregman-jornada-laboral-seis-horas` | Myriam Bregman | `en_pausa` | En dic 2026 encabezó una audiencia pública en el Congreso contra la Ley 27.802, pero sin dictamen ni moción legislativa aprobada sobre jornada de 6 horas. |
| `milei-compromiso-no-subir-impuestos` | Javier Milei | `incumplida` | Hecho histórico verificado (Decreto 29/2023 y Título V Ley 27.743). |
| `kicillof-rigi-bonaerense-inversiones-estrategicas` | Axel Kicillof | `cumplida` | Ley PBA 15.510 vigente y reglamentada; sin derogación ni cambios. |
| `kicillof-empresa-bonaerense-emergencias-salud-ebes` | Axel Kicillof | `en_pausa` | No fue reingresada; la Legislatura PBA concentra su agenda en Presupuesto 2027 ($58,65 billones), Ley Impositiva y Endeudamiento (debate en comisión inicia el 11/12/2026). |
| `caputo-eliminacion-definitiva-impuesto-pais` | Luis Caputo | `cumplida` | Impuesto PAÍS extinguido en diciembre 2024 y no prorrogado en 2025–2026. |
| `pullaro-reforma-constitucional-santa-fe-2025` | Maximiliano Pullaro | `cumplida` | Nueva Constitución Provincial jurada el 12/09/2025; hecho consolidado. |
| `llaryora-reclamo-caja-jubilaciones-cordoba` | Martín Llaryora | `en_progreso` | Sin nuevo fallo CSJN entre el 2 y el 9/12; vigente el convenio de compensación parcial de nov 2026 que excluye el stock previsional y mantiene activas las demandas CSJ 526/2023 y 968/2023. |
| `jorge-macri-alivio-ingresos-brutos-caba` | Jorge Macri | `cumplida` | Bonificaciones AGIP (Res. 28/2026) vigentes; reforzadas con rebajas de Patentes y ABL en Presupuesto CABA 2027. |

---

## Próximos hitos en vigilancia (mediados/fines de diciembre de 2026)
* **11 de diciembre de 2026:** Inicio del debate en comisión del Presupuesto PBA 2027 y Ley Impositiva (Kicillof).
* **16–17 de diciembre de 2026:** Sesiones extraordinarias clave en Congreso Nacional (Ley Hojarasca en Senado, Presupuesto 2027 en Senado, Ley Malvinas / Reforma Electoral en Diputados) y **firma del contrato de traspaso de AySA (17/12/2026)**.
* **21 de diciembre de 2026:** Apertura de ofertas de la licitación de **Belgrano Cargas** (Resolución ME 2059/2026).
* **Resto de diciembre de 2026:** Adjudicación formal de la **Línea F de Subte** (GCBA) y eventual fallo de la **Sala III de la Cámara Contencioso Administrativo Federal** sobre la Ley 27.795 de Financiamiento Universitario.
