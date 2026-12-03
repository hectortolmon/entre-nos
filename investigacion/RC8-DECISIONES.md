# RC8.1 — The Science of Play

Base: bb10ac35eaa167cfb1d6b5a7b2a95166db71c666. Informe integral de investigación avanzada (2 de diciembre de 2026), cotejo independiente de cinco metadatos de publicaciones en PubMed o editor. No revisión sistemática propia ni validación de SinGuion.

## Inventario
{
  "total": 1817,
  "thematic": 43,
  "specialBanks": 3,
  "withLegacyRefs": 625,
  "legacyCodes": 26,
  "legacyMapped": 7,
  "legacyUnresolved": 19,
  "earlyYears": 32,
  "adultChallenges": 139,
  "uniqueIds": 1817,
  "verifiedNewSources": 5
}

El CSV registra metadatos existentes, no una revisión de cada texto. Los 32 vínculos de cluster Peques son propuestas de transferencia; no se modifican las referencias originales. Los códigos históricos sin correspondencia verificable quedan explícitamente pendientes. Las siete fichas históricas de RAÍCES se conservan sin afirmación de reverificación en esta etapa.

## Evidencia → cambio → prueba
- RC8-SKENE22: juego guiado y agencia infantil → documentar Peques y cluster de evidencia → 32 IDs con vínculo preliminar; no validar resultados de aprendizaje.
- RC8-LAUR98 y RC8-CONNECTIONS23: revelación/responsividad y precedente de juego de cartas → favorecer progresión suave y preservar opciones de paso → prueba de umbral de exposición y orden con alternativas. Escucha Atelier se mantiene propuesta de piloto.
- RC8-SOCIAL23: contexto y diversidad de juego → mantener distintos ambientes y no exigir profundidad → preservar todos los mazos y cartas.
- RC8-MALLORY22 y el informe sobre consentimiento contextual: comunicación de preferencias → panel efímero para retos adultos, antes de cualquier participación; no impone confirmar para avanzar, no almacena aceptación, no acredita consentimiento. Todas las cartas adultas requieren revisión de tipo de interacción; no se ha clasificado cada texto ni verificado que todos los retos de contacto estén identificados.

## Pendiente
Homologar códigos, ampliar bibliografía de 2020–2026, revisar individualmente las cartas (especialmente menores y 18+), identificar contacto/proximidad/fantasía con revisión humana, aplicar y probar retiro de consentimiento a mitad de partida, nuevas mecánicas de escucha y respuesta libre, modo tranquilo, protocolo piloto y QA real. No publicar en main hasta revisar la rama candidata.

## Revisión 428
- Escucha Atelier: invitación opcional cada tercera posición si la carta es pregunta no adulta de profundidad ≥3; sin registros, turnos nuevos ni obligación de responder. Hipótesis de diseño por pilotar.
- Peques: alternativa visible de respuesta verbal, gesto, señalamiento, dibujo imaginario o pasar. No añade cartas.
- En retos adultos, «Solo conversar» sustituye el texto de la propuesta por una pregunta general sobre adaptación, sin registrar la elección. El control de retiro del acuerdo termina inmediatamente la partida sin cierre adulto; no verifica consentimiento real. La eliminación de la sesión guardada se comprueba y se avisa si falla.


## RC8.2 · revisión 429
- 48 nuevas cartas: 12 Peques, 12 humor, 12 amistad y escucha, 12 conversación adulta (After Dark, Atracción y Límites). Sin mazos nuevos ni cambios al texto original.
- 11 fichas prioritarias, seis nuevas cotejadas por DOI y página de publicación (2015, 2024, 2025, 2026). Transferencia indirecta; ninguna carta validada. Los candidatos históricos no se cuentan como equivalencias confirmadas.
- Fichas nuevas: constructo, cluster, evidencia, respuesta opcional, intensidad y revisión provisional. El inventario enlaza además las 32 Peques anteriores al cluster sin modificar las cartas originales.
- 1865 cartas jugables; 44 Peques. La ejecución real 46972253689 falló por un selector ambiguo («5 cartas»/«15 cartas»); se corrigió el selector y se añadió prueba de ciencia offline. Nueva ejecución pendiente de comprobar.


## RC8.3 · revisión 430
- RC8.2: ejecución real [46974307034](https://github.com/hectortolmon/entre-nos/actions/runs/46974307034) completada con éxito: Chromium/WebKit a 320, 390, 768 y 1440 px, más caso offline en Chromium. No es ensayo con personas ni auditoría de accesibilidad.
- Modo tranquilo opcional, disponible en Más opciones y Ambiente. Pausa reloj de partida, suprime sonido, vibración y movimiento, ofrece minijuegos Flash sin cuenta regresiva. Al desactivar, recupera preferencias anteriores y tiempo restante. Se conserva el catálogo y los permisos. Alcance: juego principal.
- Ritmo ligero explícito: se conserva durante la sesión, se priorizan cartas admitidas de intensidad <=2 y se solicita permiso antes de revelar nuevas cartas que excedan ese ritmo. Más profundo solo selecciona un paso de intensidad y exposición, dentro del conjunto original. El jugador puede pasar siempre. No inferimos emociones ni automatizamos acuerdos grupales.
- Referencias añadidas: RC8-ACCESS26 y RC8-SDT24. WCAG 2.2 se registra por separado como estándar técnico. Son transferencias de evidencia, no una validación de SinGuion. Quedan 19 códigos históricos no homologados.


## RC8.4 · Punto de continuidad — 2026-12-02
- Rama de trabajo: research-rc8. No fusionar ni publicar en main sin validación. La versión pública destinada a Vallarta debe permanecer protegida.
- Conservadas 1,865 cartas, 43 mazos temáticos y 3 bancos especiales. RC8.3 mantiene modo tranquilo y ritmo compartido. 13 fuentes prioritarias documentadas y 19 códigos históricos pendientes de homologación.
- Reformuladas 32 cartas existentes (16 Medianoche: 8 Zona Prohibida grupal, 4 Deseo, 4 Fantasías; 8 Zona Prohibida parejas; 8 A puerta cerrada). Se comprobaron igualdad de IDs, cantidad y metadatos en los tres archivos frente a f385cca. After Dark no se modificó. No se añadieron nuevas cartas ni se cambiaron los retos existentes. Commits bf604f7, 063931a, 4f3397d.
- El HTML y el service worker quedaron sincronizados para las versiones de los tres archivos actualizados (cache v431). La ejecución de QA del commit 3818e1c fue reportada exitosa; la modificación posterior del service worker requiere su propia comprobación de navegador y offline.
- Criterio del propietario: «Elegante no significa recatado». Diferenciar After Dark (humor y coqueteo) de Medianoche (conversación franca sobre sexualidad adulta) y Zona Prohibida (experiencia grupal de mayor intimidad, también inclusiva de relaciones abiertas, amistades con derechos y no monogamia consensuada). No asumir heterosexualidad, exclusividad o reciprocidad. Consentimiento específico, libre y revocable; privacidad, autonomía, no discriminación, posibilidad de pasar sin presión. No hacer promesas de resultados sexuales.
- Zona Prohibida grupal tiene 12 preguntas; su variante para parejas tiene 36 cartas (18 preguntas y 18 retos). A puerta cerrada tiene 40 preguntas. Propuesta no implementada: ampliar el mazo grupal a 120 cartas en seis familias de comunicación, afinidades, humor, improvisación, preferencias y elección voluntaria; no confundir la propuesta con inventario existente. Priorizar una experiencia de juego natural y no un cuestionario psicológico.
- Investigación inicial a verificar y consolidar: Group Sex as Play (doi:10.1177/1555412016659835), diseño de juegos de comunicación sexual (Talk About Sex, Northumbria), comunicación sexual (PMID 34968095), juego cooperativo (doi:10.1089/g4h.2022.0245), no monogamia consensuada (PMID 40126203, 40354243, 41840193). Los identificadores son pistas bibliográficas de la conversación, no nuevas fuentes verificadas de esta entrega. Evitar atribuciones automáticas; ampliar con revisiones recientes y evaluar transferibilidad.
- Siguiente trabajo: verificar las fuentes; revisar constructos y trazabilidad de las 32 cartas modificadas, luego taxonomía y diseño editorial de la ampliación grupal, revisar las cartas sensibles existentes, prototipar interacciones no coercitivas, probar aislamiento 18+, controles de consentimiento y regresión offline. Continuar por entregas acotadas, sin ciclos de diagnóstico interminables ni esperar que toda la investigación esté concluida para avanzar en cambios independientes. Mantener la interfaz sencilla y los avisos legibles.
- No se ha efectuado revisión especializada, piloto con participantes, ni validación empírica. Las 120 cartas siguen siendo una propuesta.

## RC8.4 · Continuación de investigación y control editorial
- QA de f000297f: ejecución 46979472152 completada con éxito, después de sincronizar el service worker. No sustituye el QA de commits posteriores.
- Se leyó el CSV completo desde GitHub: 1865 filas, 1865 IDs únicos, 17 columnas por fila; cero filas malformadas. Zona grupal mid-zone: 12 preguntas; pareja-zone: 18 preguntas y 18 retos; puertacerrada: 40 preguntas. Las tres conservan estado pendiente de revisión humana. Un 18+ de RAÍCES significa edad recomendada y no necesariamente contenido sexual; no confundir con el permiso de expansión adulta.
- Se incorporaron cuatro fuentes con DOI y URL comprobados (RC8-CNM25, RC8-CNMCOMM25, RC8-MRMS26, RC8-DISCLOSE25); total 17. Años de publicación en línea: 2025–2026. El metaanálisis de diversidad relacional no encontró diferencias globales significativas en satisfacción, lo que orienta una redacción sin jerarquía de modelos de relación. El estudio de comunicación de adultos jóvenes y el metaanálisis de autorrevelación se refieren a parejas, no a todos los grupos. MRMS valida otro instrumento, no SinGuion. Group Sex as Play (10.1177/1555412016659835) localizado en editor y repositorio institucional; Talk About Sex localizado, pero su población adolescente no permite atribuir eficacia a una expansión adulta. No se contabilizan estos dos antecedentes como nuevas fichas prioritarias.
- Especificación editorial provisional para la ampliación grupal de 12 a 120 cartas: seis familias de 20 en total (incluidas las actuales tras clasificación): comunicación y acuerdos, afinidades, humor y complicidad, improvisación verbal, preferencias y límites, elección voluntaria. No crear cartas repetitivas de consentimiento: la seguridad debe residir también en la interacción y no en obligar a contestar un cuestionario. No asumir reciprocidad, exclusividad, pareja presente ni orientación. No solicitar nombres de terceros, datos privados o demostraciones físicas. Opciones de pasar, contestar en abstracto o cerrar sin penalización. Separar conversación de cualquier acción, y fantasía de intención. No trasladar acuerdos de una carta a otra.
- Entrega documental: no se alteraron mazos, motor, pagos, interfaz ni main; no se afirma que las 120 cartas estén escritas. No se homologaron códigos históricos sin evidencia de equivalencia. La próxima unidad editorial es la clasificación de las 32 reformulaciones y las cartas de interacción sensible, seguida de prototipo y pruebas de aislamiento. Se mantiene la revisión experta y piloto como pendientes reales.

## RC8.5 — Fuera de Guion, primera implementación
- 24 propuestas originales de proximidad, contacto afectuoso, voz, aromas, texturas e improvisación; seis familias y cuatro niveles editoriales. No son nuevas cartas del inventario: se conserva el catálogo de 1865. Una sola mecánica auxiliar, sin nuevos mazos ni servicios.
- Se ofrece después de revelar una carta adulta compatible cada cuarta posición, en Medianoche (nivel 2+) y pareja privada (nivel 3+, A puerta cerrada o Zona Prohibida). Respeta el tope de intensidad y el ritmo ligero, excluye menores, RAÍCES, After Dark, cartas especiales y saltos de exposición pendientes. Se puede cambiar propuesta, omitir o pausar; el reloj usa la función de pausa existente. La elección y el estado del interludio no se guardan como preferencias de participantes. No se acredita consentimiento mediante la interfaz.
- Referencias editoriales de mercado consultadas: unCOMO (20 feb 2019, https://www.uncomo.com/relaciones/articulo/5-juegos-picantes-para-fiestas-de-adultos-49401.html), TiendaCereza (https://tiendacereza.com/blogs/educacion-sexual/juegos-sexuales-los-mejores-para-practicar-y-disfrutar-en-grupo), Mejor con Salud (actualizado 9 sep 2025, https://mejorconsalud.as.com/pareja/sexualidad/7-juegos-eroticos-los-desafiar-pareja/), Cinco Noticias (https://www.cinconoticias.com/retos-picantes/). Quora y Cromosomax no accesibles. Inspiración no científica; no reproducir castigos, coerción, prácticas de impacto ni instrucciones sexuales explícitas.
- app.js, index.html y sw.js sincronizados con cache v432. La ejecución 46985335613 falló en el test anterior del reloj porque el extractor incorporaba accidentalmente inicialización DOM; se movió el bloque y ajustó el test en 21d0bf1 y 23def5c. QA posterior aún por verificar. No publicar en main. El Código de complicidad individual, ampliación completa de Zona Prohibida y banco de 60 propuestas permanecen pendientes.

## Dados de Medianoche — candidato RC8.6
- Tres resultados: participante voluntario, acción o conversación y zona. 24 propuestas de contacto afectuoso o conversación sensorial y seis temas de conversación de nivel 4 (incluye ingle y lengua), no combinaciones sexuales automáticas. Sin persistir elecciones ni exigir participación. Animación CSS silenciosa de 2.1 s, neblina y cristal; respeta movimiento reducido. Disponible en sesiones adultas de Medianoche y pareja privada, respeta intensidad y ritmo ligero. No altera catálogo de cartas. Cache v433; pruebas agregadas; validación de navegador pendiente. No publicar main.

## RC8.7 — cierre funcional del candidato
- 60 propuestas Fuera de Guion, 15 por nivel, 6 familias; 30 resultados curados de dados conservados. Código de complicidad visible y editable durante partida, Sintonía con conteos agregados y sin preferencias íntimas, Misión secreta, Bingo y Sobre anónimo mediante un panel opcional, sin guardar elecciones. Solo adultos, no RAÍCES. No es anonimato garantizado en un teléfono compartido. El código no sustituye consentimiento. No se han añadido instrucciones sexuales explícitas. La ampliación editorial completa de Zona Prohibida, revisión especializada y piloto permanecen pendientes.
- Cache v434 y pie RC8.7. QA pendiente, publicación únicamente tras resultado válido. 

## RC8.8 — A puerta cerrada para parejas y grupos
- Ruta directa en selector de ambiente para pareja y grupo (18+), intensidad visible en configuración. Las 40 cartas mantienen ID y texto original de pareja; grupo usa 40 formulaciones adaptadas, sin asumir una relación entre asistentes. No se incrementa el catálogo. Amigos/Fiesta/Libre nivel 3; Zona Prohibida grupal sigue en Medianoche. Fuera de Guion y dados disponibles con los límites del grupo. Pruebas añadidas; publicación sujeta a QA.

## RC8.9 — una actividad a la vez
- Dados, Fuera de Guion y dinámicas sociales pasan a una pantalla modal exclusiva intercalada al avanzar tras al menos tres cartas normales y con al menos cuatro posiciones entre interludios. Evita cartas especiales vecinas, ritmo ligero, menores y modalidades incompatibles. Solo cartas desactiva interludios. El código de complicidad sigue accesible por etiqueta. Navegación principal sin paneles apilados, avisos abreviados y controles secundarios en menú desplegable. Cache v436. QA antes de publicar.

## RC8.9.3 — auditoría editorial de cartas especiales
- Se inspeccionaron las 111 cartas: se reescribieron 96 (8 tipos de dinámica); los 15 comodines conservan su función. Preguntas de Cómplices identifican a la persona protagonista, opciones paralelas y concretas; propuestas de Medianoche nivel 1 más sociales y apropiadas para adultos, sin cambiar permisos, niveles, IDs ni metadatos. Se sincronizó la entrada autónoma. No equivale a validación empírica de atractivo o comprensión.

## RC8.9.4 — revisión transversal del catálogo
- Se analizaron las 1,865 cartas de 46 bancos (43 temáticos y 3 especiales) con controles estructurales y búsqueda de duplicados normalizados. Se inspeccionaron muestras de todos los bancos, las consignas problemáticas y el contenido de Caos/Retos de Medianoche. 62 reformulaciones adicionales y 96 especiales de RC8.9.3; los 15 comodines conservan su mecánica. Identificadores, permisos, dimensiones y metadatos sin cambios. Se conserva el inventario. No equivale a validación humana exhaustiva de cada carta ni a prueba empírica de diversión. Auditoría con antes/después en RC8.9.4-AUDITORIA-EDITORIAL.json.

## RC9.1 LAB — experiencia distintiva (candidato, no producción)
- Preferencia suave de ritmo: recuperación lúdica, variedad de tipo y retorno a historias sin alterar límites de intensidad. Un Momento SinGuion opcional por partida nueva, separado de otros minijuegos; no para Peques ni estilo clásico/solo juegos. Conserva dados y Fuera de Guion prioritarios. Cierres por modalidad se agregan únicamente a partidas nuevas; índices previos conservados. Playtesting voluntario solo en partidas con adultos confirmados, sin familia: seis puntuaciones efímeras, copia manual, sin telemetría ni respuestas personales. La validación empírica y la revisión individual de las 1,865 cartas permanecen pendientes. La rama estable no se cambia.
