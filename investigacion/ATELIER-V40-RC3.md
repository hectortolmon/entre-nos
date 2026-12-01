# V4.0 RC3 — Atelier Studio (candidato)

Base: 06d3bcf346e101ed743d5daf6de8b03aad3bb08c. Se conserva el juego principal y sus bancos originales.

## Auditoría de datos original
1,641 cartas jugables, 40 cierres, 1,681 IDs únicos; 35 bancos (32 temáticos + 3 especiales); 0 grupos de texto idéntico tras normalizar diacríticos, puntuación y espacios; 0 metadatos de intensidad faltantes o fuera de 1–5; 0 clusters faltantes; 0 mazos familiares marcados adultos y 0 mazos Midnight sin marca adulta. No equivale a revisión semántica ni prueba de todos los controles de edad.

## Nuevas funciones
Atelier independiente accesible desde portada: 24 reflexiones originales distribuidas en tres rituales de cinco cartas, Deck Studio (1–30 preguntas de usuario, máximo 220 caracteres, impresión desde navegador y persistencia opt-in), tres minijuegos nuevos con tres variantes cada uno, tutorial de cuatro pasos, instalación PWA guiada, tonos originales sintetizados (opt-in, detenidos al ocultar la página) y traducción al inglés SOLO del Atelier. Las cartas de Studio no se añaden al motor principal ni se revisan automáticamente. No hay juego remoto ni traducción del banco original.

## Validaciones
Comprobaciones estáticas: IDs únicos y referencias existentes; claves bilingües; seis archivos versionados del juego más JS Atelier en caché; estructura de 24 preguntas nuevas y nueve rondas; texto de usuario insertado con textContent. Falta ejecutar en navegador real; no afirmar PASS funcional o accesibilidad certificada. Pruebas recomendadas: 320/360/390/768/1440 px, zoom 200%, teclado y lector de pantalla; cinco cartas por ritual y skip; baraja con HTML literal, límites 30/220, persistencia off/on/borrado, imprimir y cancelar; giros de minijuegos; sonido opcional y ocultación; instalación y offline; conservación de sesión original; consentimiento 18+ y edades RAÍCES. Revisión semántica, piloto y marcas siguen abiertos. No iniciar solicitudes de registro ni realizar pagos sin autorización.

IMPI: https://marcanet2.impi.gob.mx/fonetica — verificar SINGUION, SIN GUION y SIN GUION ATELIER y similitudes en clases candidatas 9, 28, 41, 42 y 16 según productos/servicios finales. Búsqueda figurativa del emblema pendiente. No se ha confirmado disponibilidad.

## Evidencia adicional
Se ejecutó el JavaScript de Atelier en un DOM simulado: 25/25 comprobaciones de inicio, ritual, idioma, navegación, límites, inserción literal, persistencia opt-in, impresión simulada, borrado, tres minijuegos y tutorial. Sintaxis de atelier.js compilada sin errores. Se incluye una prueba repetible `node tests/atelier-rc3.cjs` con estos casos y auditoría original; el archivo completo no se ejecutó con Node en esta sesión. No equivale a navegador real, impresión física ni reproducción sonora comprobada.
