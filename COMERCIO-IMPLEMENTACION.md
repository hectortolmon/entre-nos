# SinGuion Atelier · monetización web (beta técnica)

Rama `comercial-mercadopago-rc6-20261201`. Esta rama no cambia la web pública que sale desde `main`. Los precios son propuestas y no están activos.

## Ya implementado (sin activar cobros)
- Catálogo responsive `tienda.html` (Gratis; Completo $99 MXN; expansiones desde $39 MXN; Pase Total $149 MXN).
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
