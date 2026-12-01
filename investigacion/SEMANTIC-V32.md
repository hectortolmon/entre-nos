# V3.2 — SinGuion Atelier / Semantic Journey

Fecha: 1 diciembre 2026. 1,605 cartas jugables y 40 cierres (1,645 en total). Sin aumento de cantidad. Se mantienen las 32 barajas temáticas y tres bancos especiales. Los textos, IDs, atributos anteriores y barajas son idénticos a V3.1 al retirar únicamente los metadatos añadidos; icon.svg idéntico. Los cierres de texto mantienen el formato antiguo y cuentan con objetos paralelos de metadatos para compatibilidad.

## Metadatos
Cuatro dimensiones enteras de 1–5, conceptCluster y transversalTags. Clasificación por reglas léxicas y contexto de baraja; no es evaluación individual de un especialista ni modelo psicométrico. 298 asignaciones por contexto requieren atención prioritaria. Las etiquetas son no exclusivas y se permiten arrays vacíos. Distribución:
{
  "total": 1645,
  "playable": 1605,
  "closing": 40,
  "clusters": 40,
  "fallback": 298,
  "tags": {
    "horizontes": 59,
    "pequenos_descubrimientos": 116,
    "pequenas_victorias": 51,
    "constelaciones": 83,
    "arte_de_acompanar": 157
  },
  "untagged": 1212,
  "dimensions": {
    "emotionalDepth": {
      "1": 740,
      "2": 436,
      "3": 311,
      "4": 132,
      "5": 26
    },
    "personalExposure": {
      "1": 1149,
      "2": 294,
      "3": 139,
      "4": 50,
      "5": 13
    },
    "sensitivity": {
      "1": 1438,
      "2": 2,
      "3": 118,
      "4": 68,
      "5": 19
    },
    "playfulness": {
      "1": 1127,
      "2": 242,
      "3": 113,
      "4": 121,
      "5": 42
    }
  },
  "clusterCounts": {
    "amistad_pertenencia": 55,
    "amor_vinculo": 87,
    "apoyo_cuidado": 82,
    "atraccion_fisica": 42,
    "autoimagen_identidad": 34,
    "cierre_reflexion": 17,
    "comida_gustos": 22,
    "conflictos_acuerdos": 29,
    "consentimiento_limites": 39,
    "coqueteo_citas": 87,
    "deseo_erotismo": 19,
    "dinamica_all": 4,
    "dinamica_duo": 1,
    "diversidad_relacional": 15,
    "dolor_adversidad": 5,
    "duelo_ausencias": 11,
    "eleccion_baraja": 15,
    "emociones": 41,
    "escucha_comunicacion": 94,
    "familia_origen": 38,
    "fantasias": 4,
    "generaciones": 21,
    "gratitud": 54,
    "habilidades_aficiones": 34,
    "humor_anecdotas": 91,
    "improvisacion_ficcion": 186,
    "infancia": 50,
    "lugares_entorno": 13,
    "metas_futuro": 47,
    "miedos_futuro": 16,
    "musica_arte": 28,
    "pequenas_victorias": 24,
    "planes_aventuras": 32,
    "preferencias_cotidianas": 90,
    "primer_amor": 3,
    "privacidad": 13,
    "recuerdos_anecdotas": 97,
    "sexualidad_comunicacion": 29,
    "tradiciones_rituales": 58,
    "valores_legado": 18
  }
}

## Motor y UX
- Selección ponderada conserva filtros de edad, modalidad, audiencia, ocasión, nivel y baraja originales. Metadatos no autorizan contenido nuevo.
- Preferencia semántica transversal, no filtro excluyente; penalización de clústeres de historial opcional y preferencia por no repetir clúster adyacente. En bancos restringidos, la variedad puede ser imposible.
- Intensidad operativa = máximo de introspección, exposición y sensibilidad preliminares. Juego considera playfulness como señal. No se infieren emociones de una persona.
- En partidas por cartas, busca dos posiciones finales ligeras cuando hay alternativas. Se conserva duración solicitada. Bancos limitados pueden no ofrecer descompresión; las cartas altas en secuencias consecutivas, comienzo o final requieren pausa explícita antes de revelar. Cierre opcional y salida inmediata siempre disponibles. En tiempo libre no se predicen últimas dos posiciones.
- Especiales intercaladas cada 3–5 posiciones (primera a partir de la tercera o cuarta), sin ocupar las dos últimas. Comodín no abre barajas ni aumenta repeticiones adyacentes y protege tramo final.
- Paso con estilo ilimitado. Dupla únicamente entre voluntarios, con retiro y reconfirmación al reanudar. La selección de nombres no equivale a consentimiento verificable individual.
- Entre líneas: seguimiento opcional general para cartas de baja intensidad, sin captar respuestas. Algo más ligero: adelanta una carta ligera disponible y reordena el tramo no visto sin modificar las últimas dos posiciones en partidas por cartas; si no hay alternativa, informa y ofrece pasar o terminar.
- Estimación por tamaño de grupo y modo de respuestas: 30 segundos por persona que responde + 10 segundos por carta, aproximación no calibrada.
- SinGuion Atelier: nombre visible y manifest, estrella de cuatro puntas y paleta conservadas; URL y claves de almacenamiento históricas se conservan. Marca provisional, sin leyendas de registro. Consultar PROPIEDAD-INTELECTUAL.md.

## QA
Comparación estructural de los tres archivos de cartas con V3.1 tras quitar metadatos: PASS; icon.svg igual. 1,645 IDs únicos y cobertura de campos: PASS. 500 simulaciones de 20 cartas del banco general (100 por ambiente), 0 clústeres adyacentes iguales, 0 parejas de intensidad >=4, 1,000/1,000 posiciones finales ligeras. Duración de A puerta cerrada conservada en prueba. DOM simulado: etiquetas, selección de voluntarios, reconfirmación, RAÍCES Kids, Midnight, A puerta cerrada, pausa y final inmediato: PASS. Sintaxis, identificadores y manifest/cache verificados. No son resultados de usuarios, no prueban todos los bancos ni accesibilidad visual, red y dispositivos reales.

## Próximos pasos
Revisión semántica humana con refinamiento de clústeres y etiquetas, especialmente las 298 asignaciones de contexto; nuevos minijuegos Frecuencia compartida y La escena perdida como experiencias funcionales; desarrollo Cómplices/Caos total y nuevas modalidades con control editorial; comprobación de rendimiento y accesibilidad real; evaluación de marca, consulta figurativa y auditoría de coincidencias de textos; validación V3.5 independiente. No se ha realizado validación externa ni se han registrado marcas.
