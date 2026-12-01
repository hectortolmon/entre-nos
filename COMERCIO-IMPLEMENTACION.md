# SinGuion Atelier · monetización web (beta técnica)

Rama `comercial-mercadopago-rc6-20261201`. Esta rama no cambia la web pública que sale desde `main`. Los precios son propuestas y no están activos.

## Ya implementado (sin activar cobros)
- Catálogo responsive `tienda.html`: Gratis 30; Completo $99 MXN; RAÍCES $39; After Dark $39; Media Noche $49; Zona Prohibida $39; Pase Total de lanzamiento $149 MXN.
- Prueba real de exactamente tres cartas originales por expansión en `tienda-preview.js`. En los paquetes 18+ se requiere confirmación de edad antes de la muestra (no equivale a verificación robusta de mayoría de edad).
- Las cuatro expansiones se compran de manera independiente; el pase agrupa los cinco SKUs comerciales de lanzamiento, sin suscripción ni futuras expansiones.
- `commerce-config.js` desactivado. Inicio de sesión por enlace temporal de Supabase, solo tras configuración.
- API de servidor Cloudflare Pages Functions: creación de preferencia Checkout Pro, consulta de licencias y webhook firmado con verificación posterior contra API de Mercado Pago.
- Base de datos D1 en `commerce-schema.sql`, licencias por pedido y SKU.
- Ruta `/api/packs/:sku` con autenticación y bucket R2 privado por integrar.

## Bloqueadores antes de vender

**1. Aprobación de rubro de Mercado Pago.** Consultar por escrito la aceptación de los textos y expansiones de temática adulta. No ocultar el giro para obtener aprobación. No activar el cobro hasta tener una respuesta y revisar requisitos legales de privacidad/comercio en México.

**2. Segregar contenido premium.** Actualmente `cards.js`, `family.js`, `special.js`, `midnight-expansion.js`, `couple-zone.js` se sirven al público y contienen cartas. Un botón con candado no protege esos archivos. Separar packs gratuitos y premium, trasladar los premium al bucket R2 **privado**, y modificar el motor de juego para cargar solo los paquetes autorizados. Ninguna PWA puede impedir por completo que usuarios legítimos copien cartas ya recibidas por su navegador.

**3. Trasladar de GitHub Pages a hosting apropiado para comercio.** Configurar Cloudflare Pages con raíz del repositorio y funciones, un dominio HTTPS propio y enlaces de contacto/soporte. No desplegar secretos en Pages estáticas. Antes de activar: Cloudflare D1 (binding `DB`) y Cloudflare R2 (binding `PREMIUM_PACKS`); crear tablas con `commerce-schema.sql`.

**4. Configurar Supabase Auth.** Proyecto propio, URL, publishable/anon key (solo clave pública en `commerce-config.js`), emails/redirects autorizados, controles contra abuso y configuración SMTP adecuada. El servidor usa la API `/auth/v1/user` para validar cada token.

**5. Configurar Mercado Pago.** Cuenta de vendedor válida; Checkout Pro; Webhooks en `https://DOMINIO/api/webhooks/mercadopago`. Credenciales como secretos del servidor, NO en GitHub. Probar con cuentas de prueba y webhook firmado, validación de importes y consulta del pago aprobado.

**6. Activar solo con los requisitos completos.** Variables privadas del servidor: `MP_ACCESS_TOKEN`, `MP_WEBHOOK_SECRET`, `MP_COLLECTOR_ID`, `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `PUBLIC_SITE_URL`, `COMMERCE_ALLOWED_SKUS`, `PAYMENTS_ENABLED`. Configuración pública `commerce-config.js`: `enabled:true`, `approvedSkus` solo tras comprobación. La variable `PAYMENTS_ENABLED=true` y los SKUs permitidos se activan exclusivamente tras pruebas end-to-end.

**7. Legal, privacidad y soporte.** Actualizar aviso de privacidad por cuentas, emails y pagos; términos de compras, devoluciones, impuestos, acceso de por vida al contenido adquirido, condiciones de entrega digital, soporte y consentimiento. Reclasificar por edades; prueba de dispositivos; accesibilidad; protección de datos y retención.

## Seguridad y pruebas mínimas
- Nunca aceptar un importe procedente del navegador: la API lo calcula con tabla privada del producto.
- Nunca activar un SKU por retorno `?pay=return` ni por datos que envíe el propio navegador. Solo una notificación firmada, seguida de consulta de API a Mercado Pago y coincidencia de pago, vendedor, orden, moneda y monto.
- Reintentos del webhook son idempotentes por `(order_id,sku)`. Evaluar más estados transaccionales y escenarios de contracargo con el equipo técnico antes de producción.
- Probar pagos aprobados, pendientes, rechazados, expirados, duplicados, reembolsados, montos incorrectos, firmas incorrectas, sesión ausente y error de gateway. No usar tarjetas reales en beta.
- Validar también que `Pase Total` otorga solo las ediciones explícitas del catálogo, nunca expansiones futuras por accidente.
- Verificar que el SW no precarga los paquetes premium. Si hay respuesta con sesión privada, `Cache-Control: no-store`.

## Sobre la instalación
La instalación desde Chrome/Safari conserva origen y service worker de la web pública. La tienda de esta rama no aparece automáticamente en el icono instalado hasta que se publique en su hosting. A veces hay que abrir `actualizar.html` en el navegador, cerrar y reabrir la PWA o reinstalar el acceso directo si cambió el icono/nombre; no sirve para instalar una rama privada desde una URL de GitHub Pages.

**Estado real:** diseño y bases de API preparados; no existen cobros reales, cuentas ni pasarela conectada. La app sigue gratuita en la web pública.

## Catálogo y segregación prevista (referencia del código en main RC6)

| Edición | Archivos/mazos actuales | Cantidad | PVP propuesto |
|---|---|---:|---:|
| Gratuita Primera Conexión | `hielo-001..012`, `amistad-001..006`, `conexion-001..006`, `humor-001..006` | 30 (subconjunto de Completo) | Gratis |
| Completo | 11 mazos no adultos de `cards.js` y `special-general` | 770+47=817 | $99 |
| RAÍCES | 10 mazos `fam-*` de `family.js` y `special-family` | 300+32=332 | $39 |
| After Dark | `afterdark`, `sinverguenza`, `verdad` | 210 | $39 |
| Media Noche | 7 mazos `mid-*` base (210), 8 mazos extra en `midnight-expansion.js` (96), `special-midnight` (32) | 306+32=338 | $49 |
| Zona Prohibida | `puertacerrada` y `pareja-zone` | 40+36=76 | $39 |
| Pase Total lanzamiento | Los 5 SKUs anteriores, sin dobles contabilizaciones | 1,773 cartas y dinámicas | $149 (vs $265 por separado) |

- Los 30 naipes gratuitos NO son contenido extra fuera de los 770 generales: se incluyen al comprar Completo. Conteo del Pase Total: 817 + 332 + 210 + 338 + 76 = 1773.
- Expansiones independientes: no exigir que el comprador de RAÍCES, After Dark, Media Noche o Zona Prohibida compre Completo antes; el motor debe permitir jugar con cada expansión de forma independiente.
- Las cartas de muestra visibles son públicas por decisión explícita. No dejan al navegador descargar el resto de la expansión en el modelo futuro. Mientras `cards.js` y los demás bancos sigan públicos, NO EXISTE protección real de la compra.
- En el frontend, mostrar claramente compras de por vida para la edición adquirida; los paquetes futuros requieren compra separada. No se promete mantenimiento perpetuo del servidor.
- Mantener consentimiento libre por participante, controles 18+ y posibilidad de pasar siempre. La confirmación de edad del diálogo de muestra es solo una barrera de UX; implementar controles apropiados antes del comercio.

### QA obligatorio del nuevo catálogo
- 4 botones `Probar 3 cartas`, cada uno con exactamente 3 textos distintos que existen en los archivos principales.
- En las expansiones 18+, el diálogo inicia detrás de un aviso, nunca expone el contenido hasta el clic de confirmación.
- Botones de compra y login deshabilitados por defecto en la rama hasta la configuración y autorización del proveedor; no se crean transacciones desde `tienda-preview.js`.
- Probar en 320, 360 y 390 px que el diálogo y las tarjetas no se desborden, y con lector de pantalla/teclado.
- El Pase Total otorga un permiso por cada expansión y uno para el paquete, sin desbloquear paquetes futuros.
