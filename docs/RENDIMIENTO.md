# Rendimiento (1.0.1)

Medido en Chromium de escritorio con CPU 4× más lenta, 5.000 movimientos, 3.000 ventas,
200 clientes y 150 productos (mediana de 3 ejecuciones). No es una medición en Android.

| Acción (ms) | 1.0.0 | 1.0.1 |
|---|---|---|
| Arranque | 1364 | 954 |
| Abrir historial de ventas | 762 | 57 |
| Abrir Fiados | 240 | 106 |
| Abrir Finanzas | 258 | 131 |
| Memoria JS (MB) | 20 | 12 |

Cambios: jsPDF y sus fuentes se evalúan solo al crear un PDF; saldos en una sola pasada;
listas largas pintadas por tramos; JavaScript minificado; audio suspendido en reposo;
WebView pausado en segundo plano.

Pendiente: cada cambio reescribe todos los datos en `localStorage`. Con historiales muy grandes
convendría pasar a SQLite/IndexedDB con migración.
