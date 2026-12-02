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
