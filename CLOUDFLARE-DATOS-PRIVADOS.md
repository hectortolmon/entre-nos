# SinGuion · D1 y R2 en Cloudflare sin TinyFish

**Preparación añadida el 1 de diciembre de 2026.** En este repositorio ya está el programa `scripts/provision-cloudflare.mjs` y el flujo manual `/.github/workflows/cloudflare-data-stage.yml` (publicado en `main` para que aparezca en Actions).

## Situación actual

- El proyecto de pruebas `singuion-atelier-stage` fue desplegado anteriormente desde GitHub Actions.
- El token de GitHub `CLOUDFLARE_API_TOKEN` creado para Pages tiene permiso **Cloudflare Pages → Edit**, suficiente para desplegar; **no** basta para crear bases de datos D1 ni buckets R2.
- El nuevo flujo espera un **segundo token limitado a la cuenta** llamado `CLOUDFLARE_SETUP_TOKEN` con tres permisos:
  - **Developer Platform → Cloudflare Pages → Edit**
  - **Developer Platform → D1 → Edit / Write**
  - **Developer Platform → Workers R2 Storage → Edit / Write**
- **No** sustituyas ni compartas `CLOUDFLARE_API_TOKEN`. El token de preparación puede revocarse después de comprobar la instalación.
- Se usan solo los secretos de GitHub Actions; jamás se publican credenciales ni IDs confidenciales en el frontend.

## Configurar el único secreto pendiente

1. Cloudflare > Perfil > API Tokens > **Create token > Start with an Account policy**.
2. Limita el alcance a **la cuenta dueña de SinGuion**, nunca `All accounts`. Selecciona **los tres permisos indicados**; no utilices `Read all` ni `Edit Cloudflare Workers` genérico.
3. Genera el token, cópialo sin enviarlo a un chat.
4. GitHub: https://github.com/hectortolmon/entre-nos/settings/secrets/actions
5. `New repository secret` → **Name**: `CLOUDFLARE_SETUP_TOKEN` → **Secret**: valor del nuevo token → `Add secret`.
6. Abre https://github.com/hectortolmon/entre-nos/actions/workflows/cloudflare-data-stage.yml y pulsa **Run workflow** en `main`.

## Qué hace el flujo, exactamente

1. Comprueba que existe `singuion-atelier-stage` (no toca otro proyecto).
2. Busca o crea la base **`singuion-commerce-stage`**.
3. Ejecuta idempotentemente `commerce-schema.sql` con las tablas `orders` y `grants`, e índices.
4. Busca o crea el bucket **privado `singuion-packs-stage`**. No habilita `r2.dev` ni dominios públicos.
5. Configura los dos bindings de Pages:
   - `DB` → D1 `singuion-commerce-stage`;
   - `PREMIUM_PACKS` → R2 `singuion-packs-stage`.
6. Verifica por API que los bindings están guardados y redespliega la rama comercial en Pages.

**El flujo es seguro para reejecutar:** reutiliza los recursos existentes y crea tablas únicamente si no existen. No sube cartas premium y no habilita cobros.

## Importante: R2 y facturación

Según la documentación oficial actual de Cloudflare, R2 requiere activar una suscripción con **facturación según consumo** (aunque con una asignación mensual gratuita). Este programa **no activa ninguna suscripción ni introduce métodos de pago**. Si R2 no está activado, el flujo se detendrá en el paso R2 y mostrará un error claro; es posible que D1 ya se haya creado y permanecerá intacta para reintentar. La decisión de habilitar ese servicio corresponde al propietario de la cuenta.

- https://developers.cloudflare.com/r2/get-started/
- https://developers.cloudflare.com/r2/pricing/
- https://developers.cloudflare.com/pages/functions/bindings/
- https://developers.cloudflare.com/api/resources/d1/subresources/database/methods/create/
- https://developers.cloudflare.com/api/resources/r2/subresources/buckets/methods/create/

## Lo que todavía NO queda resuelto

- El juego original contiene bancos premium en JS descargables; **NO se debe anunciar bloqueo premium real todavía**.
- Las expansiones deben migrarse a R2 privado, y el cliente gratuito solo debe recibir las 30 cartas iniciales y las muestras autorizadas.
- El motor deberá obtener las cartas premium mediante `/api/packs/:sku` con autenticación y licencias activas (no desde URLs públicas ni flags de localStorage).
- Aún faltan Supabase, configuración del comerciante Mercado Pago, elegibilidad de contenido 18+, pruebas de reembolso, pruebas de permisos y auditoría.
- Ninguna venta real puede habilitarse por ejecutar este flujo.

## Depuración

Si el flujo falla con **HTTP 403**: el token `CLOUDFLARE_SETUP_TOKEN` carece de permisos o tiene mal seleccionado el alcance de cuenta. Revisa específicamente **D1 Write** y **Workers R2 Storage Write**. No intentes usar un token de Pages Edit para los tres servicios.

Si falla en **R2** por falta de suscripción, se requiere decidir si activar R2 con Cloudflare (servicio de pago según consumo). No se activará automáticamente.

Si funciona: Cloudflare > Workers & Pages > `singuion-atelier-stage` > Settings > Bindings debe mostrar `DB` y `PREMIUM_PACKS`.
