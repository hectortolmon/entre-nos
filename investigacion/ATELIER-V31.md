# ENTRE NOS V3.1 — Atelier / Special Cards + Motion

Base V3.0; 75 tarjetas nuevas (35 generales, 20 familiares y 20 Midnight), cinco efectos funcionales, 1,645 cartas totales: 1,605 jugables + 40 cierres. 32 barajas previas intactas y tres bancos especiales de contexto. Los 15 comodines son variantes editoriales de una misma mecánica, no 15 mecánicas distintas. No se reemplazó icon.svg ni PNGs ni arte original en ART; se añadieron cinco emblemas SVG originales en la misma línea de trazos finos.

## Interacciones
- Comodín: reordena una carta futura dentro de la secuencia filtrada; no añade cartas ni abre barajas no elegidas. Al volver sobre cartas ya vistas, no modifica el orden.
- Todos a la vez: revelación voluntaria y controles Listo/Paso por participante.
- Dupla sorpresa: sorteo de dos personas distintas, voluntario; sin contacto exigido.
- Dos caminos: elegir una consigna (no se guarda la respuesta personal).
- Ruleta: sorteo de una consigna compatible; el resultado se conserva al reanudar.

Intercalación opcional activada por defecto, una cada cuatro cartas a partir de la tercera, nunca como última; sustituye una carta de la secuencia en lugar de aumentar la duración. Con menos cartas o bancos limitados hay menos sorpresas. A puerta cerrada conserva su banco exclusivo sin especiales. Se mantiene RAÍCES aislado y Midnight requiere activación adulta. No se almacenan confesiones; se guardan identificadores y estado de dinámica localmente para reanudar. Los nombres ya existentes en la sesión pueden quedar guardados localmente. No hay verificación criptográfica de edad ni contenido.

## Motion
Salida de 145 ms (Web Animations API cuando está disponible), entrada de 380 ms, revelado suave del emblema, cierre 650 ms, barra animada, microinteracciones. Se respeta prefers-reduced-motion y se evita ejecutar un cambio pendiente después de abandonar la pantalla. Se conserva el diseño previo. No se han probado visualmente en dispositivos reales ni certificado accesibilidad.

## Fundamento y revisión
Referencias existentes AUT (Ryan y Deci), ARON, RESP, PLAY, HUM, DISC; asociación indirecta al diseño de juegos, no evidencia específica de eficacia. MATRIZ-SPECIAL-75.csv añade 75 registros independientes; MATRIZ-1570.csv anterior se conserva sin cambio porque el conector devolvió contenido vacío al intentar recuperarla para consolidación. Revisión de especialistas y pilotaje pendientes. No se realizó una búsqueda bibliográfica nueva en este sprint de ingeniería. QA DOM simulado: cinco efectos, persistencia, pasar, intercalación y duración, clásico, edad familiar, aislamiento Midnight y A puerta cerrada, reanudación. La animación se implementó y se comprueba sintácticamente; la fidelidad visual requiere navegador/dispositivos reales.
