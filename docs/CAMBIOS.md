# Cambios de rendimiento

| Cambio | Archivos | Medición (Chromium, CPU ×4; no es un celular) |
|---|---|---|
| El generador PDF sale del HTML a `pdf.js` y se lee al generar un PDF | `scripts/build.ts`, `web/src/js/lib/039-pdf-loader.js` | HTML de 502 KB a menos de 1 KB |
| Los datos se guardan después de pintar (misma clave y formato) | `web/src/js/lib/007-lib-store_ts.js` | Sin medición aislada |
| Orden de movimientos más simple | `web/src/js/lib/007-lib-store_ts.js` | 17 a 6 ms con 20.000 movimientos (Node) |
| Modales y sombras en capas propias | `web/src/styles/30-app.css` | Peor cuadro al abrir Venta: 67 a 33 ms |
| Índice por fecha y "recientes" sin ordenar todo | `007-lib-store`, `035-screens-Home`, `036-screens-Movements`, `043-lib-report` | Con 8.000 movimientos, Inicio: unos 80 a 60 ms |
| Icono sin texto | `assets/icon`, `android/app/src/main/res/mipmap-*` | No aplica |
| Cada pantalla, hoja y diálogo se anima solo la primera vez desde que se abre la app | `ui/015-ui-kit`, `app/052-App` | A los 70 ms del segundo toque la vista ya está en su sitio |

## Riesgo conocido
Si Android cierra la app en la fracción de segundo posterior a un cambio, ese último cambio podría perderse.

## Por verificar en un teléfono
Splash, reporte PDF, y que una venta siga ahí al cerrar y abrir la app.
