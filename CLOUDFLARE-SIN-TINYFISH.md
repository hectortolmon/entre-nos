# Cloudflare sin TinyFish · despliegue seguro de SinGuion RC6

Este procedimiento **no necesita TinyFish, no exige créditos de navegación** y no pide contraseñas ni tokens dentro de ChatGPT.

**Estado inicial:** GitHub Pages publica la rama `main` en `https://hectortolmon.github.io/entre-nos/`. La rama comercial `comercial-mercadopago-rc6-20261201` contiene la tienda en beta; no se han activado pagos ni se han protegido realmente los bancos de cartas. Este procedimiento crea **solo un entorno de pruebas** en Cloudflare.

## Paso único en la cuenta del propietario

1. Abrir https://dash.cloudflare.com/ e iniciar sesión con una cuenta propia.
2. Ir a **Workers & Pages**. Elegir **Create application** y, si aparece el flujo nuevo de Workers, seguir la opción **Continue to Pages / Get started / Import an existing Git repository**.
3. Autorizar **Cloudflare Workers & Pages** en GitHub seleccionando **solo** el repositorio `hectortolmon/entre-nos` (sin conceder acceso a todos los repositorios si no es necesario).
4. Elegir el repositorio `hectortolmon/entre-nos`.
5. Configurar:
   - **Project name:** `singuion-atelier-stage` (si está libre; un nombre distinto está bien)
   - **Production branch:** `comercial-mercadopago-rc6-20261201`, **no** `main`.
   - **Framework preset:** None.
   - **Root directory:** raíz del repositorio `/`.
   - **Build command:** `node scripts/build-pages.mjs`.
   - **Build output directory:** `dist`.
   - **Environment variables:** ninguna secreta para este primer despliegue.
6. Crear el proyecto. Cloudflare debería generar un URL del tipo `https://<proyecto>.pages.dev/`.
7. Probar el catálogo en `/tienda.html` y sus cuatro botones **Probar 3 cartas**. Los botones de compra y el inicio de sesión deben continuar desactivados. Si aparecen activos, **detener** el despliegue y revisar.
8. Si Cloudflare muestra una URL de vista previa de PR, utilizarla solo para QA. No enlazar públicamente el dominio como tienda comercial todavía.

Con Git integration, cada cambio enviado a la rama comercial puede iniciar un nuevo despliegue automáticamente; no requiere que ChatGPT entre en Cloudflare.

## Verificaciones mínimas tras publicar

- `/tienda.html` presenta Gratis, Esencial/Completo, RAÍCES, After Dark, Media Noche, Zona Prohibida, Pase Total de lanzamiento y 4 muestras x 3 cartas.
- Los adultos deben confirmar mayoría de edad antes de ver las muestras 18+.
- `/api/checkout` no debe cobrar. Una petición POST debe devolver servicio no disponible mientras `PAYMENTS_ENABLED` no esté activado.
- `/api/me` sin sesión válida no debe entregar licencias.
- `/commerce-schema.sql` y `/COMERCIO-IMPLEMENTACION.md` **no** deben servirse como estáticos.
- `/functions/api/checkout.js` y rutas similares **no** deben exponerse como archivos descargables.
- Los paquetes premium siguen visibles en algunos `*.js` de la versión candidata: **todavía no existe protección comercial**. No se permiten pagos hasta corregirlo.
- El sitio GitHub Pages histórico no se modifica.

## Recursos de Cloudflare posteriores (solo tras validar el staging)

**D1**: crear una base `singuion-commerce-stage`, ejecutar el SQL de `commerce-schema.sql` por el editor de D1 y vincularla al proyecto Pages con el nombre exacto `DB`.

**R2**: crear el bucket privado `singuion-packs-stage` y vincularlo a Pages como `PREMIUM_PACKS`. Evitar los dominios públicos de R2 y las URL prefirmadas sin límites adecuados. Es posible que habilitar R2 requiera ingresar un método de pago, aunque se permanezca dentro de sus cuotas gratuitas.

**Autenticación**: configurar un proyecto Supabase con correo, redirección al dominio real de Pages y políticas de acceso apropiadas. No almacenar usuarios/códigos ni tokens en el repo público.

**Mercado Pago**: obtener confirmación de aceptación del contenido ofrecido, configurar la app vendedora y sus notificaciones. Los tokens reales se introducen **solo** en secretos de Cloudflare, no en comentarios, chats, frontend ni GitHub. Ajustar la URL pública, permisos y pruebas end-to-end antes de poner `PAYMENTS_ENABLED=true`. Nunca activar por el solo retorno al navegador.

## Qué sí hace ChatGPT usando GitHub
- Editar y revisar código y contenido de la rama.
- Añadir y auditar las rutas de servidor y la lógica de licencias.
- Preparar los paquetes de cartas por SKU y los tests automáticos.
- Revisar que solo se copian a `dist` los archivos de la lista del build.
- Escribir las instrucciones de los bindings y revisar errores que el propietario comparta.

## Qué requiere autorización del propietario
- Entrar una vez al dashboard de Cloudflare y autorizar GitHub.
- Crear/bind D1 y R2, contratar/aceptar costes si el panel lo pide, añadir secretos.
- Configurar pasarela de cobros y credenciales reales.
- Aceptar términos legales y decidir si se cambia la URL pública.

Referencias oficiales:
- Git integration: https://developers.cloudflare.com/pages/get-started/git-integration/
- Pages Functions: https://developers.cloudflare.com/pages/functions/get-started/
- Bindings D1/R2: https://developers.cloudflare.com/pages/functions/bindings/
- Build output: https://developers.cloudflare.com/pages/configuration/build-configuration/
