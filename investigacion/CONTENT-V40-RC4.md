# RC4 — Content & Intelligence

Base RC3. Se evaluaron 1681 textos originales, con conjuntos de palabras normalizadas sin palabras funcionales: Jaccard >= 0.50 y al menos 3 términos comunes. 17 pares / 34 cartas; 8 pares entre clusters distintos; 0 pares >=0.72. Ver CSV. Esto no detecta todos los sinónimos, diferencias pragmáticas o significado; revisión humana pendiente. Se preserva cada carta. El motor desprioriza pares detectados dentro de cinco cartas cuando existen alternativas y filtra la intensidad máxima como defensa adicional. No se promete ausencia total de repeticiones semánticas.

Validación adicional: 317 comprobaciones del motor (17 relaciones simétricas, 100 configuraciones de contexto/intensidad/ambiente, tres invariantes por configuración), sin fallos. Sintaxis de app y SW compilada. Los bancos originales no se tocaron. Carga de sesión: tipo de consentimiento booleano, límites de participantes, nombres, IDs únicos, modo clásico y límites de intensidad. Esto no sustituye validación de navegador, edad real ni auditoría humana.

Publicación y marca: Marcanet 2.0 https://marcanet2.impi.gob.mx/fonetica disponible como portal, no se pudo ejecutar la búsqueda oficial; el acceso web al sitio GitHub Pages falló, por lo que no se confirma despliegue. Sin pagos ni solicitudes de marca. Pendientes: traducción integral, juego remoto, pilotos, verificación de licencias y navegador real.

## Evidencia de consentimiento y sesiones
19/19 casos de carga de sesión ejecutados extrayendo las funciones reales de app.js: sesiones válidas, ausencia de permiso 18+, permiso de tipo incorrecto, niveles inválidos, RAÍCES infantil/adolescente, Midnight aislado, clásico sin especiales, número y tipo de participantes, IDs repetidos. No es verificación de edad real. Se agregó `tests/browser-rc4.cjs`, candidato de prueba Playwright para 6 anchos en Chromium y WebKit; se comprobó la sintaxis del script, pero no se ha ejecutado en un navegador. No debe marcarse PASS hasta hacerlo.
